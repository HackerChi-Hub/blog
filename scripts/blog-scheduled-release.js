#!/usr/bin/env node
/**
 * 黑粉科技官网（hyphentech.top）文章与配套资料包「定时生效」调度器（blog-scheduled-release.js）
 *
 * 设计要点：
 *   1. 未生效文章保持 `status: scheduled` 锁在私有 `blog-content` 仓，不进公开 `blog` 仓，零提前剧透；
 *   2. 入队当天即由 `validate-content.js` 做完与 `published` 同等级的封面、.zip/.py 附件与链接校验；
 *   3. 默认提前 `publish_lead_minutes: 25` 分钟触发 `blog-push`（吃掉 12–16 分钟静态构建与 GitHub Pages 部署耗时），
 *      确保视频开放那一分钟官网页面与 .zip 下载 100% HTTP 200 就绪；
 *   4. 强制 `title_approved: true` 人工标题确认硬闸 + 双仓脏文件隔离检查（绝不夹带未确认草稿）；
 *   5. 推送成功后自动回读文章页、-en 译文页及正文全部 .zip/.py/.sh 附件（HTTP 200 + SHA-256 核对），写回执并弹 macOS 通知。
 */

const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const https = require('https');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const matter = require('gray-matter');

const BLOG_REPO = path.resolve(__dirname, '..');
const DEFAULT_CONTENT_DIR = process.env.BLOG_CONTENT_DIR || path.resolve(BLOG_REPO, '..', 'blog-content');
const DEFAULT_ASSET_ROOT = process.env.BLOG_ASSET_ROOT || '/Volumes/BigDisk/通用素材/图片素材/blog-content';
const DEFAULT_LEAD_MINUTES = 25;
const DEFAULT_SITE_BASE = 'https://hyphentech.top';
const DEFAULT_NOTIFY_STATE_FILE = path.join(os.homedir(), '.local', 'state', 'mac-scheduler', 'blog-scheduled-notify.json');
const DEFAULT_NOTIFY_COOLDOWN_MS = 2 * 3600 * 1000;

function formatCstIso(date = new Date()) {
  const ms = date.getTime() + 8 * 3600 * 1000;
  const shifted = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}` +
    `T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(shifted.getUTCSeconds())}+08:00`
  );
}

function parseUserDateTime(raw) {
  const s = String(raw || '').trim();
  if (!s) throw new Error('时间参数为空');
  // 支持 "YYYY-MM-DD HH:MM" / "YYYY-MM-DD HH:MM:SS" / "YYYY-MM-DDTHH:MM"（默认 +08:00）
  const localMatch = s.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})(?::(\d{2}))?$/);
  if (localMatch) {
    const iso = `${localMatch[1]}T${localMatch[2]}:${localMatch[3] || '00'}+08:00`;
    const ms = Date.parse(iso);
    if (Number.isNaN(ms)) throw new Error(`无效时间：${raw}`);
    return { iso, date: new Date(ms) };
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(s)) {
    const ms = Date.parse(s);
    if (Number.isNaN(ms)) throw new Error(`无效 ISO 时间：${raw}`);
    return { iso: s, date: new Date(ms) };
  }
  throw new Error(`时间格式不支持（请用 "YYYY-MM-DD HH:MM" 或带时区 ISO-8601）：${raw}`);
}

function normalizePublishAt(raw) {
  if (raw instanceof Date) {
    if (Number.isNaN(raw.valueOf())) return null;
    return { iso: formatCstIso(raw), date: raw };
  }
  const s = String(raw || '').trim();
  if (!s) return null;
  const ms = Date.parse(s);
  if (Number.isNaN(ms)) return null;
  return { iso: s, date: new Date(ms) };
}

function splitFrontmatter(raw) {
  const match = String(raw).match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)([\s\S]*)$/);
  if (!match) throw new Error('文章缺少合法 YAML frontmatter');
  return { open: match[1], fm: match[2], close: match[3], body: match[4] };
}

function upsertYamlKey(fmText, key, formattedValue) {
  const lines = fmText.split(/\r?\n/);
  const re = new RegExp(`^${key}\\s*:`);
  let replaced = false;
  const next = lines.map((line) => {
    if (!replaced && re.test(line)) {
      replaced = true;
      return `${key}: ${formattedValue}`;
    }
    return line;
  });
  if (!replaced) {
    // 插在 status 后面保持视觉整齐
    const statusIdx = next.findIndex((line) => /^status\s*:/.test(line));
    if (statusIdx >= 0) next.splice(statusIdx + 1, 0, `${key}: ${formattedValue}`);
    else next.push(`${key}: ${formattedValue}`);
  }
  return next.join('\n');
}

function removeYamlKey(fmText, key) {
  const re = new RegExp(`^${key}\\s*:`);
  return fmText
    .split(/\r?\n/)
    .filter((line) => !re.test(line))
    .join('\n');
}

function updateFrontmatter(raw, updates, removals = []) {
  const parts = splitFrontmatter(raw);
  let fm = parts.fm;
  for (const key of removals) fm = removeYamlKey(fm, key);
  for (const [key, val] of Object.entries(updates)) {
    fm = upsertYamlKey(fm, key, val);
  }
  return `${parts.open}${fm}${parts.close}${parts.body}`;
}

function parseScheduledPosts(contentDir) {
  const postsDir = path.join(contentDir, 'posts');
  if (!fs.existsSync(postsDir)) return [];
  const entries = [];
  for (const name of fs.readdirSync(postsDir).sort()) {
    if (!/\.md(?:own)?$/i.test(name) || /\.(?:bak|backup)\.md(?:own)?$/i.test(name)) continue;
    const filePath = path.join(postsDir, name);
    const raw = fs.readFileSync(filePath, 'utf8');
    let parsed;
    try {
      parsed = matter(raw);
    } catch {
      continue;
    }
    const data = parsed.data || {};
    if (String(data.status || '').trim().toLowerCase() !== 'scheduled') continue;
    const pub = normalizePublishAt(data.publish_at);
    const lead = Number.isInteger(Number(data.publish_lead_minutes))
      ? Number(data.publish_lead_minutes)
      : DEFAULT_LEAD_MINUTES;
    const triggerDate = pub ? new Date(pub.date.getTime() - lead * 60 * 1000) : null;
    entries.push({
      filePath,
      relPath: `posts/${name}`,
      slug: String(data.slug || name.replace(/\.md(?:own)?$/i, '')).trim(),
      title: String(data.title || '').trim(),
      publishAtIso: pub ? pub.iso : String(data.publish_at || ''),
      publishAtDate: pub ? pub.date : null,
      leadMinutes: lead,
      triggerDate,
      triggerIso: triggerDate ? formatCstIso(triggerDate) : '',
      titleApproved: data.title_approved === true,
      linkedVideoDir: String(data.linked_video_dir || '').trim(),
      raw,
      body: parsed.content || '',
    });
  }
  entries.sort((a, b) => (a.publishAtDate?.getTime() || Infinity) - (b.publishAtDate?.getTime() || Infinity));
  return entries;
}

function findDuePosts(scheduledPosts, now = new Date()) {
  const nowMs = now.getTime();
  return scheduledPosts.filter((item) => item.triggerDate && nowMs >= item.triggerDate.getTime());
}

function promoteScheduledMarkdown(raw, releasedAtIso) {
  return updateFrontmatter(
    raw,
    {
      status: 'published',
      released_from_schedule_at: `"${releasedAtIso}"`,
    },
    ['publish_lead_minutes']
  );
}

function isSafeFutureScheduledPost(contentDir, relFile) {
  if (!/^posts\/[^/]+\.md(?:own)?$/i.test(relFile)) return false;
  const fullPath = path.join(contentDir, relFile);
  if (!fs.existsSync(fullPath)) return false;
  let diskData;
  try {
    diskData = (matter(fs.readFileSync(fullPath, 'utf8')).data) || {};
  } catch {
    return false;
  }
  if (String(diskData.status || '').trim().toLowerCase() !== 'scheduled') return false;
  if (diskData.title_approved !== true) return false;

  const headRes = spawnSync('git', ['-C', contentDir, 'show', `HEAD:${relFile}`], { encoding: 'utf8' });
  if (headRes.status !== 0) {
    // HEAD 中尚无此文件（新增待排期文件），不会影响线上公开内容
    return true;
  }
  let headData;
  try {
    headData = (matter(headRes.stdout || '').data) || {};
  } catch {
    return false;
  }
  const headStatus = String(headData.status || '').trim().toLowerCase();
  // 只有原本在 HEAD 中就未公开（draft / scheduled）的排期文件才可安全放行，严禁放行已上线文章被回退
  return headStatus === 'draft' || headStatus === 'scheduled';
}

function tryCommitScheduleChange(contentDir, relPath, commitMsg, noCommit = false) {
  if (noCommit) return { committed: false, reason: 'no-commit' };
  const inside = spawnSync('git', ['-C', contentDir, 'rev-parse', '--is-inside-work-tree'], { encoding: 'utf8' });
  if (inside.status !== 0 || String(inside.stdout || '').trim() !== 'true') {
    return { committed: false, reason: 'not-git' };
  }
  const branch = spawnSync('git', ['-C', contentDir, 'branch', '--show-current'], { encoding: 'utf8' });
  if (branch.status !== 0 || String(branch.stdout || '').trim() !== 'main') {
    return { committed: false, reason: 'not-main' };
  }
  const cachedClean = spawnSync('git', ['-C', contentDir, 'diff', '--cached', '--quiet'], { encoding: 'utf8' });
  if (cachedClean.status !== 0) {
    return { committed: false, reason: 'index-dirty' };
  }
  const addRes = spawnSync('git', ['-C', contentDir, 'add', '--', relPath], { encoding: 'utf8' });
  if (addRes.status !== 0) return { committed: false, reason: 'add-failed' };
  const hasChange = spawnSync('git', ['-C', contentDir, 'diff', '--cached', '--quiet'], { encoding: 'utf8' });
  if (hasChange.status === 0) return { committed: false, reason: 'unchanged' };
  const commitRes = spawnSync('git', ['-C', contentDir, 'commit', '-m', commitMsg, '--', relPath], { encoding: 'utf8' });
  if (commitRes.status !== 0) return { committed: false, reason: 'commit-failed' };
  console.log(`💾 已自动提交排期状态至私有内容库：${relPath}`);
  return { committed: true, reason: 'ok' };
}

function checkGitIsolation(blogRepo, contentDir, allowedRelPaths) {
  const allowed = new Set(allowedRelPaths);
  const errors = [];

  const blogStatus = spawnSync('git', ['-C', blogRepo, 'status', '--porcelain=v1', '--untracked-files=all'], {
    encoding: 'utf8',
  });
  if (blogStatus.status === 0) {
    const dirtyBlog = (blogStatus.stdout || '')
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((line) => {
        const file = line.slice(3).trim();
        return !file.startsWith('content-export/') && !file.startsWith('public/obsidian-assets/');
      });
    if (dirtyBlog.length) {
      errors.push(`Blog 代码库存在未提交改动，拒绝自动发布：\n  ${dirtyBlog.join('\n  ')}`);
    }
  }

  const contentStatus = spawnSync(
    'git',
    ['-C', contentDir, 'status', '--porcelain=v1', '--untracked-files=all'],
    { encoding: 'utf8' }
  );
  if (contentStatus.status === 0) {
    const dirtyContent = (contentStatus.stdout || '')
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((line) => {
        const file = line.slice(3).trim().replace(/^"(.*)"$/, '$1');
        if (allowed.has(file) || file === '.scheduled-release-log.jsonl') return false;
        if (isSafeFutureScheduledPost(contentDir, file)) return false;
        return true;
      });
    if (dirtyContent.length) {
      errors.push(`Obsidian 私有内容库存在其他未提交改动，拒绝混合自动发布：\n  ${dirtyContent.join('\n  ')}`);
    }
  }
  return errors;
}

function runValidate(contentDir) {
  const res = spawnSync(
    process.execPath,
    [path.join(BLOG_REPO, 'scripts', 'validate-content.js'), '--content-dir', contentDir, '--strict-scheduled-assets'],
    { cwd: BLOG_REPO, encoding: 'utf8' }
  );
  return { ok: res.status === 0, output: `${res.stdout || ''}${res.stderr || ''}`.trim() };
}

function resolveNotifyStateFile(stateFile) {
  return stateFile || process.env.BLOG_SCHEDULE_NOTIFY_STATE_FILE || DEFAULT_NOTIFY_STATE_FILE;
}

function shouldSendThrottledNotification(
  dedupeKey,
  nowMs = Date.now(),
  stateFile = resolveNotifyStateFile(),
  cooldownMs = Number(process.env.BLOG_SCHEDULE_NOTIFY_COOLDOWN_MS || DEFAULT_NOTIFY_COOLDOWN_MS)
) {
  if (!dedupeKey) return true;
  try {
    if (fs.existsSync(stateFile)) {
      const prev = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
      if (prev && prev.key === dedupeKey && nowMs - Number(prev.ts || 0) < cooldownMs) {
        return false;
      }
    }
  } catch {
    // 状态文件损坏时重新写入并正常告警
  }
  try {
    fs.mkdirSync(path.dirname(stateFile), { recursive: true });
    fs.writeFileSync(stateFile, JSON.stringify({ key: dedupeKey, ts: nowMs }, null, 2) + '\n', 'utf8');
  } catch {
    // 写入失败不阻断告警
  }
  return true;
}

function clearNotificationState(stateFile = resolveNotifyStateFile()) {
  try {
    if (fs.existsSync(stateFile)) fs.unlinkSync(stateFile);
  } catch {
    // 忽略清理异常
  }
}

function notifyMac(title, message, options = {}) {
  const dedupeKey = options && options.dedupeKey ? String(options.dedupeKey) : '';
  if (dedupeKey) {
    if (!shouldSendThrottledNotification(dedupeKey)) return false;
  } else {
    clearNotificationState();
  }
  if (process.platform !== 'darwin' || process.env.BLOG_SCHEDULE_NO_NOTIFY === '1') return true;
  const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
  spawnSync(
    'osascript',
    ['-e', `display notification "${esc(message)}" with title "${esc(title)}"`],
    { stdio: 'ignore' }
  );
  return true;
}

function fetchUrl(url, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https://') ? https : http;
    const req = lib.get(
      url,
      { headers: { 'User-Agent': 'HyphenTech-ScheduledRelease/1.0' }, timeout: timeoutMs },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const next = new URL(res.headers.location, url).toString();
          res.resume();
          fetchUrl(next, timeoutMs).then(resolve, reject);
          return;
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks) }));
      }
    );
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy(new Error(`请求超时 (${timeoutMs}ms)`));
    });
  });
}

async function fetchWithRetry(url, retries = 3) {
  let lastErr;
  for (let i = 0; i < retries; i += 1) {
    try {
      const res = await fetchUrl(url);
      if (res.status === 200 && res.body.length > 0) return res;
      lastErr = new Error(`HTTP ${res.status} (${res.body.length}B)`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
  }
  throw lastErr;
}

function extractPackAttachments(rawBody) {
  const urls = new Set();
  const re = /(?:\.\.\/preview-assets\/|\/obsidian-assets\/)([^\s)"'<>\]]+\.(?:zip|py|sh|json|txt|csv))/gi;
  for (const m of String(rawBody || '').matchAll(re)) {
    urls.add(m[1]);
  }
  return [...urls];
}

async function verifyPublishedAssetsLive(promotedItems, contentDir, assetRoot = DEFAULT_ASSET_ROOT, siteBase = DEFAULT_SITE_BASE) {
  const report = [];
  for (const item of promotedItems) {
    const base = siteBase.replace(/\/+$/, '');
    const targets = [{ kind: 'page', url: `${base}/${item.slug}/`, localPath: null }];
    const enMd = path.join(contentDir, 'posts', `${item.slug}-en.md`);
    if (fs.existsSync(enMd)) {
      targets.push({ kind: 'page-en', url: `${base}/${item.slug}-en/`, localPath: null });
    }
    for (const rel of extractPackAttachments(item.body)) {
      const localSrc = path.join(assetRoot, ...rel.split('/'));
      const localPrev = path.join(contentDir, 'preview-assets', ...rel.split('/'));
      const localPath = fs.existsSync(localSrc) ? localSrc : fs.existsSync(localPrev) ? localPrev : null;
      targets.push({ kind: 'attachment', url: `${base}/obsidian-assets/${rel}`, localPath });
    }

    for (const t of targets) {
      const res = await fetchWithRetry(t.url, 3);
      let shaMatch = null;
      if (t.localPath) {
        const remoteSha = crypto.createHash('sha256').update(res.body).digest('hex');
        const localSha = crypto.createHash('sha256').update(fs.readFileSync(t.localPath)).digest('hex');
        if (remoteSha !== localSha) {
          throw new Error(`线上附件 SHA-256 不一致：${t.url} (${remoteSha} != ${localSha})`);
        }
        shaMatch = remoteSha;
      }
      report.push({
        slug: item.slug,
        kind: t.kind,
        url: t.url,
        status: res.status,
        bytes: res.body.length,
        sha256: shaMatch,
      });
    }
  }
  return report;
}

function cmdList(opts) {
  const now = opts.now ? parseUserDateTime(opts.now).date : new Date();
  const items = parseScheduledPosts(opts.contentDir);
  if (!items.length) {
    console.log('（当前无定时待生效的官网文章）');
    return 0;
  }
  console.log(
    `${'Slug'.padEnd(42)} | ${'目标生效(CST)'.padEnd(16)} | ${'提前触发(CST)'.padEnd(16)} | ${'批准'.padEnd(4)} | 状态`
  );
  console.log('-'.repeat(106));
  for (const it of items) {
    const due = it.triggerDate && now.getTime() >= it.triggerDate.getTime();
    const appr = it.titleApproved ? '✓' : '✗待批';
    const state = due ? (it.titleApproved ? '⏰ 已到触发点(待推)' : '⛔ 已到期但未批标题') : '⏳ 等待到点';
    console.log(
      `${it.slug.padEnd(42)} | ${(it.publishAtIso || '').slice(0, 16).replace('T', ' ').padEnd(16)} | ` +
        `${(it.triggerIso || '').slice(0, 16).replace('T', ' ').padEnd(16)} | ${appr.padEnd(4)} | ${state}`
    );
  }
  return 0;
}

function cmdSet(slug, opts) {
  if (!slug) throw new Error('请提供文章 slug');
  if (!opts.at) throw new Error('请通过 --at 指定生效时间（例如 "2026-12-28 17:30"）');
  const parsedAt = parseUserDateTime(opts.at);
  const lead = opts.lead !== undefined ? Number(opts.lead) : DEFAULT_LEAD_MINUTES;
  if (!Number.isInteger(lead) || lead < 0 || lead > 1440) {
    throw new Error(`--lead 必须是 0–1440 的整数：${opts.lead}`);
  }
  const filePath = path.join(opts.contentDir, 'posts', `${slug}.md`);
  if (!fs.existsSync(filePath)) throw new Error(`找不到文章原件：${filePath}`);

  const before = fs.readFileSync(filePath, 'utf8');
  const updates = {
    status: 'scheduled',
    publish_at: `"${parsedAt.iso}"`,
    publish_lead_minutes: String(lead),
    title_approved: opts.approved ? 'true' : 'false',
  };
  if (opts.videoDir) updates.linked_video_dir = `"${opts.videoDir}"`;
  const after = updateFrontmatter(before, updates, ['released_from_schedule_at']);
  fs.writeFileSync(filePath, after, 'utf8');

  const check = runValidate(opts.contentDir);
  if (!check.ok) {
    fs.writeFileSync(filePath, before, 'utf8');
    console.error('❌ 定时排期校验未通过，已自动回滚原件：');
    console.error(check.output);
    return 1;
  }
  const triggerIso = formatCstIso(new Date(parsedAt.date.getTime() - lead * 60 * 1000));
  tryCommitScheduleChange(
    opts.contentDir,
    `posts/${slug}.md`,
    `schedule: 排期 ${slug} 至 ${parsedAt.iso}`,
    opts.noCommit
  );
  console.log(`✅ 已排入官网定时生效队列：${slug}`);
  console.log(`   目标上线时间：${parsedAt.iso}`);
  console.log(`   提前自动触发：${triggerIso}（提前 ${lead} 分钟补偿云端构建部署耗时）`);
  console.log(`   标题批准状态：${opts.approved ? '已批准（到期自动发布）' : '⚠️ 未批准（到期将拦阻，需加 --approved）'}`);
  return 0;
}

function cmdCancel(slug, opts) {
  if (!slug) throw new Error('请提供文章 slug');
  const filePath = path.join(opts.contentDir, 'posts', `${slug}.md`);
  if (!fs.existsSync(filePath)) throw new Error(`找不到文章原件：${filePath}`);
  const before = fs.readFileSync(filePath, 'utf8');
  const after = updateFrontmatter(before, { status: 'draft' }, ['publish_at', 'publish_lead_minutes', 'title_approved']);
  fs.writeFileSync(filePath, after, 'utf8');
  tryCommitScheduleChange(
    opts.contentDir,
    `posts/${slug}.md`,
    `schedule: 取消排期退回草稿 ${slug}`,
    opts.noCommit
  );
  console.log(`✅ 已取消定时生效，退回草稿：${slug}`);
  return 0;
}

async function cmdRunDue(opts) {
  const now = opts.now ? parseUserDateTime(opts.now).date : new Date();
  const scheduled = parseScheduledPosts(opts.contentDir);
  const due = findDuePosts(scheduled, now);
  if (!due.length) {
    clearNotificationState();
    if (!opts.quiet) console.log(`[${formatCstIso(now)}] 当前无到点待生效的官网文章（共 ${scheduled.length} 篇排期中）。`);
    return 0;
  }

  const unapproved = due.filter((it) => !it.titleApproved);
  const approved = due.filter((it) => it.titleApproved);

  if (unapproved.length) {
    const names = unapproved.map((it) => `${it.slug} (${it.title})`).join('、');
    console.error(`⛔ 拦阻未批准标题的定时文章：${names}`);
    notifyMac(
      '黑粉科技官网定时发布已拦阻',
      `以下到期文章未确认标题：${unapproved.map((x) => x.slug).join(', ')}`,
      { dedupeKey: `unapproved:${unapproved.map((x) => x.slug).sort().join(',')}` }
    );
  }
  if (!approved.length) return 2;

  if (opts.dryRun) {
    console.log(`[DRY-RUN ${formatCstIso(now)}] 检测到 ${approved.length} 篇到期且已批准的定时文章：`);
    for (const it of approved) {
      console.log(`  - ${it.slug} | publish_at=${it.publishAtIso} | trigger=${it.triggerIso} | ${it.title}`);
    }
    const check = runValidate(opts.contentDir);
    if (!check.ok) {
      console.error(check.output);
      return 1;
    }
    console.log('✅ DRY-RUN 校验通过（未修改任何文件，未触发发布）。');
    return unapproved.length ? 2 : 0;
  }

  // 真执行前检查双仓隔离，避免夹带未完成草稿
  if (!opts.noPush) {
    const isolationErrors = checkGitIsolation(
      BLOG_REPO,
      opts.contentDir,
      approved.map((it) => it.relPath)
    );
    if (isolationErrors.length) {
      isolationErrors.forEach((e) => console.error(`❌ ${e}`));
      notifyMac(
        '黑粉科技官网定时发布暂停',
        '检测到仓库存在其他未提交改动，已安全暂停防夹带',
        { dedupeKey: `isolation:${isolationErrors.join('|')}` }
      );
      return 3;
    }
  }

  const backups = new Map();
  const releasedIso = formatCstIso(now);
  try {
    for (const it of approved) {
      backups.set(it.filePath, it.raw);
      const next = promoteScheduledMarkdown(it.raw, releasedIso);
      fs.writeFileSync(it.filePath, next, 'utf8');
    }

    const check = runValidate(opts.contentDir);
    if (!check.ok) {
      throw new Error(`翻转状态后内容校验失败：\n${check.output}`);
    }
    console.log(`🚀 已将 ${approved.length} 篇到期文章翻转为 published：${approved.map((x) => x.slug).join(', ')}`);

    if (!opts.noPush) {
      const msg = `scheduled: 定时上线 ${approved.map((x) => x.slug).join('、')}`;
      const env = { ...process.env, BLOG_CONTENT_DIR: opts.contentDir };
      const push = spawnSync(
        'bash',
        ['-lc', `source ~/.zshenv 2>/dev/null || true; bash "${path.join(BLOG_REPO, 'scripts', 'blog-push')}" "${msg.replace(/"/g, '\\"')}"`],
        { cwd: BLOG_REPO, env, stdio: 'inherit' }
      );
      if (push.status !== 0) {
        throw new Error(`blog-push 执行失败（exit=${push.status}），原件保持当前状态供人工复查，勿盲重推`);
      }

      const verifyReport = await verifyPublishedAssetsLive(approved, opts.contentDir, opts.assetRoot, opts.siteBase);
      const receipt = {
        released_at: releasedIso,
        slugs: approved.map((x) => x.slug),
        verified_urls: verifyReport,
      };
      fs.appendFileSync(
        path.join(opts.contentDir, '.scheduled-release-log.jsonl'),
        `${JSON.stringify(receipt)}\n`,
        'utf8'
      );
      console.log(`✅ 线上回读与附件 SHA-256 全部验通（共 ${verifyReport.length} 个 URL HTTP 200）`);
      notifyMac('黑粉科技官网资料包已准时上线', `已上线并验通 ${approved.map((x) => x.slug).join(', ')}`);
    }
  } catch (err) {
    if (opts.noPush || /内容校验失败/.test(String(err.message))) {
      for (const [fp, oldRaw] of backups.entries()) fs.writeFileSync(fp, oldRaw, 'utf8');
    }
    console.error(`❌ 定时发布失败：${err.message}`);
    notifyMac('黑粉科技官网定时发布失败', err.message.slice(0, 120), {
      dedupeKey: `error:${String(err.message || '').slice(0, 160)}`,
    });
    return 1;
  }
  return unapproved.length ? 2 : 0;
}

function parseCli(argv) {
  const cmd = argv[0];
  const opts = {
    contentDir: DEFAULT_CONTENT_DIR,
    assetRoot: DEFAULT_ASSET_ROOT,
    siteBase: DEFAULT_SITE_BASE,
    dryRun: false,
    noPush: false,
    noCommit: false,
    approved: false,
    quiet: false,
  };
  const positional = [];
  for (let i = 1; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--content-dir') opts.contentDir = path.resolve(argv[++i]);
    else if (a === '--asset-root') opts.assetRoot = path.resolve(argv[++i]);
    else if (a === '--site-base') opts.siteBase = argv[++i];
    else if (a === '--at') opts.at = argv[++i];
    else if (a === '--lead') opts.lead = argv[++i];
    else if (a === '--now') opts.now = argv[++i];
    else if (a === '--video-dir') opts.videoDir = argv[++i];
    else if (a === '--approved') opts.approved = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--no-push') opts.noPush = true;
    else if (a === '--no-commit') opts.noCommit = true;
    else if (a === '--quiet') opts.quiet = true;
    else if (a.startsWith('-')) throw new Error(`未知参数：${a}`);
    else positional.push(a);
  }
  return { cmd, positional, opts };
}

async function main() {
  const argv = process.argv.slice(2);
  if (!argv.length || argv[0] === '-h' || argv[0] === '--help') {
    console.log(
      [
        '用法：blog-schedule <list|set|cancel|run-due> [选项]',
        '  list                                    查看所有定时待生效的官网文章',
        '  set <slug> --at "YYYY-MM-DD HH:MM" [--lead 25] [--approved] [--video-dir <dir>]',
        '                                          将文章设为定时生效并立即校验封面与附件',
        '  cancel <slug>                           取消定时，退回 draft',
        '  run-due [--dry-run] [--no-push] [--now "YYYY-MM-DD HH:MM"]',
        '                                          触发已到提前窗的定时文章自动上线并验通 HTTP 200',
      ].join('\n')
    );
    return 0;
  }
  const { cmd, positional, opts } = parseCli(argv);
  if (cmd === 'list') return cmdList(opts);
  if (cmd === 'set') return cmdSet(positional[0], opts);
  if (cmd === 'cancel') return cmdCancel(positional[0], opts);
  if (cmd === 'run-due') return cmdRunDue(opts);
  throw new Error(`未知子命令：${cmd}`);
}

if (require.main === module) {
  main()
    .then((code) => process.exit(code))
    .catch((err) => {
      console.error(`❌ ${err.message}`);
      process.exit(1);
    });
}

module.exports = {
  DEFAULT_LEAD_MINUTES,
  formatCstIso,
  parseUserDateTime,
  parseScheduledPosts,
  findDuePosts,
  promoteScheduledMarkdown,
  extractPackAttachments,
  checkGitIsolation,
  shouldSendThrottledNotification,
  clearNotificationState,
  tryCommitScheduleChange,
};
