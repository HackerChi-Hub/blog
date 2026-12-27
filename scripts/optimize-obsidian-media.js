#!/usr/bin/env node
'use strict';

/**
 * 将 Obsidian Blog 正文中的重型 .png (>=100KB) 与 .gif (>=200KB) 批量迁移为高画质 .webp，
 * 释放 GitHub Pages 1GB 静态导出空间，并完整保留原始文件归档与中英译文 source_sha256 一致性。
 *
 * 安全红线：
 *   1. 绝不触碰封面/字标/标识（cover / wordmark / favicon / sponsor / qr / logo / icon）；
 *   2. 绝不触碰任何下载附件（.zip / .py / .sh / .ps1 / .pdf / .mp4 / .json / .docx 等）；
 *   3. 仅当生成 .webp 经 sharp 解码校验通过、尺寸完全一致且体积至少缩小 20% 时才采用；
 *   4. 替换前将每一份原始文件按原相对路径备份至 <assetRoot>/_originals_archive_YYYYMMDD/；
 *   5. 仅改写正文 Markdown 中的图片路径（跳过围栏代码块），并同步刷新机翻译文的 source_sha256，
 *      确保 translate-posts.js 零误触发全量重翻。
 *
 * 用法：
 *   node scripts/optimize-obsidian-media.js --dry-run
 *   node scripts/optimize-obsidian-media.js [--min-png-kb 100] [--min-gif-kb 200] [--concurrency 8]
 */

const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const sharp = require('sharp');
const { START: FOOTER_START, END: FOOTER_END } = require('./sync-article-footer-template.js');

const execFileAsync = promisify(execFile);

const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_CONTENT_DIR = process.env.BLOG_CONTENT_DIR || path.resolve(REPO_ROOT, '..', 'blog-content');
const DEFAULT_ASSET_ROOT = process.env.BLOG_ASSET_ROOT || '/Volumes/BigDisk/通用素材/图片素材/blog-content';
const SKIP_NAME_RE = /(?:^|[-_/.])(?:cover|wordmark|favicon|sponsor|qr|logo|icon)(?:[-_.]|$)/i;

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    contentDir: DEFAULT_CONTENT_DIR,
    assetRoot: DEFAULT_ASSET_ROOT,
    minPngBytes: 100 * 1024,
    minGifBytes: 200 * 1024,
    minSavingsRatio: 0.20,
    pngQuality: 90,
    gifQuality: 82,
    concurrency: Math.min(8, Math.max(2, os.cpus().length)),
    archiveTag: new Date().toISOString().slice(0, 10).replace(/-/g, ''),
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--content-dir') opts.contentDir = path.resolve(argv[++i]);
    else if (arg === '--asset-root') opts.assetRoot = path.resolve(argv[++i]);
    else if (arg === '--min-png-kb') opts.minPngBytes = Number(argv[++i]) * 1024;
    else if (arg === '--min-gif-kb') opts.minGifBytes = Number(argv[++i]) * 1024;
    else if (arg === '--png-quality') opts.pngQuality = Number(argv[++i]);
    else if (arg === '--gif-quality') opts.gifQuality = Number(argv[++i]);
    else if (arg === '--concurrency') opts.concurrency = Math.max(1, Number(argv[++i]));
    else if (arg === '--archive-tag') opts.archiveTag = String(argv[++i]);
    else throw new Error(`未知参数：${arg}`);
  }
  return opts;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  return { fmText: m[1], body: m[2] };
}

function readScalar(fmText, key) {
  const m = fmText.match(new RegExp(`^${key}:[ \\t]*(.*)$`, 'm'));
  if (!m) return '';
  return m[1].trim().replace(/^["']|["']$/g, '');
}

function stripManagedFooter(body) {
  const s = body.indexOf(FOOTER_START);
  const e = s >= 0 ? body.indexOf(FOOTER_END, s) : -1;
  if (s < 0 || e < 0) return body;
  return (body.slice(0, s).trimEnd() + '\n' + body.slice(e + FOOTER_END.length).trimStart()).trimEnd();
}

function sourceHashOf(fmText, body) {
  return crypto
    .createHash('sha256')
    .update(`${readScalar(fmText, 'title')}\n${stripManagedFooter(body)}`)
    .digest('hex')
    .slice(0, 16);
}

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function collectReferencedRelAssets(postsDir) {
  const refs = new Set();
  const re = /(?:(?:\.\.\/preview-assets\/|(?:https?:\/\/(?:www\.)?hyphentech\.top)?\/obsidian-assets\/))([^)\s"'<>]+)/g;
  for (const name of fs.readdirSync(postsDir)) {
    if (!name.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(postsDir, name), 'utf8');
    let m;
    while ((m = re.exec(raw)) !== null) {
      let rel = m[1].split(/[?#]/)[0];
      try {
        rel = decodeURIComponent(rel);
      } catch {
        // keep as-is
      }
      if (rel.includes('/') && !rel.includes('..')) refs.add(rel);
    }
  }
  return refs;
}

function replaceAssetLinksOutsideFences(raw, replacements) {
  // 跳过 frontmatter（绝不动 cover 等 frontmatter 字段）与围栏代码块
  const m = raw.match(/^(---\n[\s\S]*?\n---\n?)([\s\S]*)$/);
  if (!m) return { changed: false, next: raw };
  const fmPart = m[1];
  const bodyPart = m[2];
  const lines = bodyPart.split('\n');
  let inFence = false;
  let changed = false;

  const rewriteLine = (line) =>
    line.replace(
      /((?:\.\.\/preview-assets\/|(?:https?:\/\/(?:www\.)?hyphentech\.top)?\/obsidian-assets\/))([^)\s"'<>]+)/g,
      (full, prefix, rawRel) => {
        const qIdx = rawRel.search(/[?#]/);
        const pathPart = qIdx >= 0 ? rawRel.slice(0, qIdx) : rawRel;
        const suffixPart = qIdx >= 0 ? rawRel.slice(qIdx) : '';
        let decoded = pathPart;
        let wasEncoded = false;
        try {
          const dec = decodeURIComponent(pathPart);
          if (dec !== pathPart) {
            decoded = dec;
            wasEncoded = true;
          }
        } catch {
          // ignore
        }
        const mapped = replacements.get(decoded);
        if (!mapped) return full;
        changed = true;
        const outPath = wasEncoded
          ? mapped.split('/').map((seg) => encodeURIComponent(seg)).join('/')
          : mapped;
        return `${prefix}${outPath}${suffixPart}`;
      }
    );

  const outLines = lines.map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    return rewriteLine(line);
  });

  if (!changed) return { changed: false, next: raw };
  return { changed: true, next: fmPart + outLines.join('\n') };
}

async function convertOne(candidate, opts, archiveRoot, previewRoot) {
  const { rel, truthPath, ext, origBytes } = candidate;
  const parsed = path.parse(rel);
  const newRel = path.posix.join(parsed.dir.split(path.sep).join('/'), `${parsed.name}.webp`);
  const newTruthPath = path.join(opts.assetRoot, newRel);
  const oldPreviewPath = path.join(previewRoot, rel);
  const newPreviewPath = path.join(previewRoot, newRel);

  if (fs.existsSync(newTruthPath)) {
    return { status: 'skipped', reason: 'target-webp-already-exists', rel, origBytes };
  }

  // 读取原图元信息
  const origMeta = await sharp(truthPath, { animated: ext === '.gif' }).metadata();
  const origW = origMeta.width;
  const origH = origMeta.height;
  const origPages = origMeta.pages || 1;

  const tmpWebp = path.join(os.tmpdir(), `hfkj-opt-${process.pid}-${crypto.randomUUID()}.webp`);
  try {
    if (ext === '.png') {
      try {
        await execFileAsync('cwebp', [
          '-quiet',
          '-q', String(opts.pngQuality),
          '-alpha_q', '95',
          '-m', '4',
          truthPath,
          '-o', tmpWebp,
        ], { timeout: 60000 });
      } catch {
        await sharp(truthPath).webp({ quality: opts.pngQuality, alphaQuality: 95, effort: 4 }).toFile(tmpWebp);
      }
    } else {
      await execFileAsync('gif2webp', [
        '-quiet',
        '-q', String(opts.gifQuality),
        '-m', '4',
        '-mixed',
        truthPath,
        '-o', tmpWebp,
      ], { timeout: 120000 });
    }

    const webpBytes = fs.statSync(tmpWebp).size;
    if (webpBytes >= origBytes * (1 - opts.minSavingsRatio)) {
      return {
        status: 'skipped',
        reason: `savings-below-${Math.round(opts.minSavingsRatio * 100)}pct`,
        rel,
        origBytes,
        webpBytes,
      };
    }

    // 校验输出 WebP 可解码且尺寸/动图帧数完整一致
    const newMeta = await sharp(tmpWebp, { animated: ext === '.gif' }).metadata();
    if (newMeta.format !== 'webp') throw new Error(`输出格式异常：${newMeta.format}`);
    if (newMeta.width !== origW || newMeta.height !== origH) {
      throw new Error(`尺寸不一致：${origW}x${origH} -> ${newMeta.width}x${newMeta.height}`);
    }
    if (ext === '.gif' && origPages > 1 && (newMeta.pages || 1) <= 1) {
      throw new Error(`动图帧丢失：${origPages} -> ${newMeta.pages || 1}`);
    }

    if (opts.dryRun) {
      return { status: 'converted', dryRun: true, rel, newRel, origBytes, webpBytes, ext };
    }

    // 1. 归档原始文件（零数据丢失）
    const archivePath = path.join(archiveRoot, rel);
    fs.mkdirSync(path.dirname(archivePath), { recursive: true });
    if (!fs.existsSync(archivePath)) {
      fs.copyFileSync(truthPath, archivePath);
    }

    // 2. 原子写入新 WebP 到素材真源与本地预览镜像
    fs.mkdirSync(path.dirname(newTruthPath), { recursive: true });
    fs.copyFileSync(tmpWebp, newTruthPath);
    fs.mkdirSync(path.dirname(newPreviewPath), { recursive: true });
    fs.copyFileSync(tmpWebp, newPreviewPath);

    return {
      status: 'converted',
      rel,
      newRel,
      origBytes,
      webpBytes,
      ext,
      origSha256: sha256File(archivePath),
      webpSha256: sha256File(newTruthPath),
      oldTruthPath: truthPath,
      oldPreviewPath,
    };
  } finally {
    if (fs.existsSync(tmpWebp)) {
      try { fs.unlinkSync(tmpWebp); } catch {}
    }
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  let done = 0;
  const runOne = async () => {
    for (;;) {
      const idx = cursor++;
      if (idx >= items.length) return;
      try {
        results[idx] = await worker(items[idx], idx);
      } catch (err) {
        results[idx] = { status: 'error', rel: items[idx].rel, error: err.message };
      }
      done += 1;
      if (done % 50 === 0 || done === items.length) {
        process.stdout.write(`  进度：${done}/${items.length}\n`);
      }
    }
  };
  await Promise.all(Array.from({ length: concurrency }, runOne));
  return results;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const postsDir = path.join(opts.contentDir, 'posts');
  const previewRoot = path.join(opts.contentDir, 'preview-assets');
  const archiveRoot = path.join(opts.assetRoot, `_originals_archive_${opts.archiveTag}`);

  const referenced = collectReferencedRelAssets(postsDir);
  const candidates = [];

  for (const rel of [...referenced].sort()) {
    const ext = path.extname(rel).toLowerCase();
    if (ext !== '.png' && ext !== '.gif') continue;
    if (SKIP_NAME_RE.test(path.basename(rel))) continue;

    // 确认该文件不是任何文章的 frontmatter cover
    const truthPath = path.join(opts.assetRoot, rel);
    if (!fs.existsSync(truthPath)) continue;
    const origBytes = fs.statSync(truthPath).size;
    if (ext === '.png' && origBytes < opts.minPngBytes) continue;
    if (ext === '.gif' && origBytes < opts.minGifBytes) continue;

    candidates.push({ rel, truthPath, ext, origBytes });
  }

  // 额外排除任何在 frontmatter cover: 里出现过的相对路径（双保险）
  const coverRels = new Set();
  for (const name of fs.readdirSync(postsDir)) {
    if (!name.endsWith('.md')) continue;
    const parsed = parseFrontmatter(fs.readFileSync(path.join(postsDir, name), 'utf8'));
    if (!parsed) continue;
    const cov = readScalar(parsed.fmText, 'cover');
    const m = cov.match(/(?:\.\.\/preview-assets\/|(?:https?:\/\/(?:www\.)?hyphentech\.top)?\/obsidian-assets\/)([^?\s]+)/);
    if (m) coverRels.add(decodeURIComponent(m[1]));
  }
  const filtered = candidates.filter((c) => !coverRels.has(c.rel));

  console.log(
    `🔎 扫描到待优化正文重图：${filtered.length} 个` +
    `（PNG>=${Math.round(opts.minPngBytes / 1024)}KB + GIF>=${Math.round(opts.minGifBytes / 1024)}KB，` +
    `原始合计 ${(filtered.reduce((s, c) => s + c.origBytes, 0) / 1e6).toFixed(2)} MB，` +
    `并发=${opts.concurrency}${opts.dryRun ? '，DRY-RUN' : ''}）`
  );

  const results = await runPool(filtered, opts.concurrency, (c) => convertOne(c, opts, archiveRoot, previewRoot));

  const converted = results.filter((r) => r.status === 'converted');
  const skipped = results.filter((r) => r.status === 'skipped');
  const errors = results.filter((r) => r.status === 'error');

  const origSum = converted.reduce((s, r) => s + r.origBytes, 0);
  const webpSum = converted.reduce((s, r) => s + r.webpBytes, 0);
  console.log(
    `\n📦 转换汇总：成功 ${converted.length} | 跳过 ${skipped.length} | 失败 ${errors.length}\n` +
    `   原体积：${(origSum / 1e6).toFixed(2)} MB -> WebP：${(webpSum / 1e6).toFixed(2)} MB` +
    `（净省 ${((origSum - webpSum) / 1e6).toFixed(2)} MB / ${origSum ? (100 * (1 - webpSum / origSum)).toFixed(1) : 0}%）`
  );
  if (errors.length) {
    console.error('❌ 失败列表（前 10 条）：');
    for (const e of errors.slice(0, 10)) console.error(`   ${e.rel}: ${e.error}`);
  }
  if (opts.dryRun || !converted.length) return;

  // 3. 记录改写前所有中文原稿的 source_sha256，以便同步更新机翻 -en.md 避免误重翻
  const postFiles = fs.readdirSync(postsDir).filter((n) => n.endsWith('.md')).sort();
  const preZhHash = new Map();
  for (const name of postFiles) {
    const raw = fs.readFileSync(path.join(postsDir, name), 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) continue;
    const lang = readScalar(parsed.fmText, 'lang') || 'zh-CN';
    const translationOf = readScalar(parsed.fmText, 'translation_of');
    const slug = readScalar(parsed.fmText, 'slug') || name.replace(/\.md$/, '');
    if (lang === 'zh-CN' && !translationOf) {
      preZhHash.set(slug, sourceHashOf(parsed.fmText, parsed.body));
    }
  }

  // 4. 改写全部 Markdown 正文中的图片链接（跳过 frontmatter 与围栏代码块）
  const replacements = new Map(converted.map((r) => [r.rel, r.newRel]));
  let updatedPosts = 0;
  for (const name of postFiles) {
    const full = path.join(postsDir, name);
    const raw = fs.readFileSync(full, 'utf8');
    const { changed, next } = replaceAssetLinksOutsideFences(raw, replacements);
    if (changed) {
      fs.writeFileSync(full, next, 'utf8');
      updatedPosts += 1;
    }
  }

  // 5. 计算改写后的中文原稿哈希，同步刷新所有原本就与原文一致的机翻译文 source_sha256
  const postZhHash = new Map();
  for (const name of postFiles) {
    const raw = fs.readFileSync(path.join(postsDir, name), 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) continue;
    const lang = readScalar(parsed.fmText, 'lang') || 'zh-CN';
    const translationOf = readScalar(parsed.fmText, 'translation_of');
    const slug = readScalar(parsed.fmText, 'slug') || name.replace(/\.md$/, '');
    if (lang === 'zh-CN' && !translationOf) {
      postZhHash.set(slug, sourceHashOf(parsed.fmText, parsed.body));
    }
  }

  let updatedHashes = 0;
  for (const name of postFiles) {
    const full = path.join(postsDir, name);
    const raw = fs.readFileSync(full, 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) continue;
    if (readScalar(parsed.fmText, 'translation_source') !== 'machine') continue;
    const originSlug = readScalar(parsed.fmText, 'translation_of');
    const curHash = readScalar(parsed.fmText, 'source_sha256');
    const oldZh = preZhHash.get(originSlug);
    const newZh = postZhHash.get(originSlug);
    if (originSlug && curHash && oldZh && newZh && curHash === oldZh && newZh !== oldZh) {
      const nextFm = parsed.fmText.replace(
        /^source_sha256:[ \t]*.*$/m,
        `source_sha256: ${newZh}`
      );
      fs.writeFileSync(full, raw.replace(parsed.fmText, nextFm), 'utf8');
      updatedHashes += 1;
    }
  }

  // 6. 确认无任何文章再引用旧文件后，再清理 preview-assets 与素材真源中的旧 PNG/GIF（原件已完整留存 _originals_archive）
  const stillReferenced = collectReferencedRelAssets(postsDir);
  let cleanedOld = 0;
  for (const item of converted) {
    if (stillReferenced.has(item.rel)) continue;
    if (fs.existsSync(item.oldPreviewPath)) fs.unlinkSync(item.oldPreviewPath);
    if (fs.existsSync(item.oldTruthPath)) fs.unlinkSync(item.oldTruthPath);
    cleanedOld += 1;
  }

  // 7. 写出归档审计清单
  fs.mkdirSync(archiveRoot, { recursive: true });
  const manifestPath = path.join(archiveRoot, 'migration-manifest.json');
  fs.writeFileSync(
    manifestPath,
    JSON.stringify(
      {
        created_at: new Date().toISOString(),
        converted_count: converted.length,
        skipped_count: skipped.length,
        error_count: errors.length,
        orig_bytes: origSum,
        webp_bytes: webpSum,
        saved_bytes: origSum - webpSum,
        updated_posts: updatedPosts,
        updated_translation_hashes: updatedHashes,
        cleaned_old_files: cleanedOld,
        items: converted.map(({ rel, newRel, origBytes, webpBytes, origSha256, webpSha256 }) => ({
          rel,
          newRel,
          origBytes,
          webpBytes,
          origSha256,
          webpSha256,
        })),
      },
      null,
      2
    ) + '\n',
    'utf8'
  );

  console.log(
    `✅ 迁移落盘完成：改写 ${updatedPosts} 篇 Markdown（同步 ${updatedHashes} 篇机翻 source_sha256，零误重翻），` +
    `清理 ${cleanedOld} 份已归档旧图。\n` +
    `   原图完整归档：${archiveRoot}\n` +
    `   审计清单：${manifestPath}`
  );
}

main().catch((err) => {
  console.error(`❌ 迁移失败：${err.message}`);
  process.exitCode = 1;
});
