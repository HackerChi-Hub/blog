#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const YAML = require('yaml');
const { normalizeReadableLinks } = require('../lib/article-links.cjs');

const VALID_STATUSES = new Set(['draft', 'scheduled', 'published', 'archived']);
const VALID_ARTICLE_TYPES = new Set(['article', 'skill', 'model']);
// 与 lib/markdown.js 的 POST_LANGS 一致：这里先拦，免得错误要到构建时才暴露。
const VALID_LANGS = new Set(['zh-CN', 'zh-TW', 'en']);
const SAFE_ROUTE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_DATETIME_TZ_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
const BACKUP_MARKDOWN_RE = /\.(?:bak|backup)\.md(?:own)?$/i;
const TEMPORARY_ASSET_RE =
  /(?:file:\/\/|\/Volumes\/|amazonaws\.com|expirationTimestamp=|X-Amz-(?:Signature|Credential|Expires)=)/i;
const LOCAL_PREVIEW_ASSET_RE = /^(?:\.\.\/)?preview-assets\//i;

function parseArgs(argv) {
  const args = {
    contentDir: process.env.BLOG_CONTENT_DIR || '',
    strictScheduledAssets: process.env.BLOG_STRICT_SCHEDULED_ASSETS === '1',
  };
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--strict-scheduled-assets') {
      args.strictScheduledAssets = true;
      continue;
    }
    if (argv[index] !== '--content-dir') throw new Error(`未知参数：${argv[index]}`);
    args.contentDir = argv[index + 1] || '';
    if (!args.contentDir) throw new Error('--content-dir 缺少值');
    index += 1;
  }
  return args;
}

function walkMarkdownFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || BACKUP_MARKDOWN_RE.test(entry.name)) continue;
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walkMarkdownFiles(absolutePath));
    if (entry.isFile() && /\.md(?:own)?$/i.test(entry.name)) files.push(absolutePath);
  }
  return files.sort((left, right) => left.localeCompare(right, 'zh-CN'));
}

function asString(value) {
  if (value === null || value === undefined) return '';
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value).trim();
}

function asStringArray(value) {
  if (Array.isArray(value)) return value.map(asString).filter(Boolean);
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeRoute(value) {
  return asString(value).replace(/^\/+|\/+$/g, '');
}

function validDate(value) {
  const text = asString(value);
  if (!DATE_RE.test(text)) return false;
  const parsed = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === text;
}

function validPublishAt(value) {
  if (value instanceof Date) return !Number.isNaN(value.valueOf());
  const text = String(value ?? '').trim();
  if (!ISO_DATETIME_TZ_RE.test(text)) return false;
  return !Number.isNaN(Date.parse(text));
}

function isStablePublishedAsset(value) {
  if (!value || TEMPORARY_ASSET_RE.test(value)) return false;
  return /^(?:https:\/\/hyphentech\.top)?\/obsidian-assets\//i.test(value)
    || LOCAL_PREVIEW_ASSET_RE.test(value);
}

/** 校验本地预览素材引用。
 *
 * 路径本身的问题（编码非法、含反斜杠、越界）永远是错误，与状态无关。
 * 但「文件不存在」要看这篇会不会上线：`missing` 由调用方决定投到
 * failures 还是 warnings。
 *
 * 原因是预览镜像 preview-assets/ 是本机生成物且不进 Git，而文章 Markdown
 * 进 Git。于是一篇在 A 机写的草稿同步到 B 机后，B 机不可能有它的预览图，
 * 整个内容库在 B 机就永远校验不过——连带把发布链堵死。这不是内容质量问题，
 * 是多机协作的结构问题。已发布文章仍然严格报错：草稿改成 published 的那一刻，
 * 这条检查照旧拦得住。 */
function validatePreviewAsset(contentDir, value, label, failures, missing = failures) {
  const raw = asString(value).replace(/[?#].*$/, '');
  if (!LOCAL_PREVIEW_ASSET_RE.test(raw)) return;
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch (error) {
    failures.push(`${label} 的本地预览路径编码无效：${raw}`);
    return;
  }
  if (decoded.includes('\\') || decoded.includes('\0')) {
    failures.push(`${label} 的本地预览路径无效：${raw}`);
    return;
  }
  const relative = decoded.replace(/^\.\.\//, '').replace(/^preview-assets\//, '');
  const normalized = path.posix.normalize(relative);
  if (!normalized || normalized === '.' || normalized === '..' || normalized.startsWith('../')) {
    failures.push(`${label} 的本地预览路径越界：${raw}`);
    return;
  }
  const previewRoot = path.resolve(contentDir, 'preview-assets');
  const target = path.resolve(previewRoot, ...normalized.split('/'));
  const targetRelative = path.relative(previewRoot, target);
  if (!targetRelative || targetRelative.startsWith('..') || path.isAbsolute(targetRelative)) {
    failures.push(`${label} 的本地预览路径越界：${raw}`);
  } else if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    missing.push(`${label} 的本地预览素材不存在：${raw}`);
  }
}

function validateRoute(route, label, failures) {
  if (!route) return;
  if (!SAFE_ROUTE_RE.test(route)) {
    failures.push(`${label} 必须是单层小写英文/数字/连字符路径：${route}`);
  }
}

function validateUrl(value, label, failures, { allowRelative = false } = {}) {
  const raw = asString(value);
  if (!raw) {
    failures.push(`${label} 为空`);
    return;
  }
  if (allowRelative && /^\/(?!\/)/.test(raw)) return;
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol)) failures.push(`${label} 协议无效：${raw}`);
  } catch (error) {
    failures.push(`${label} 不是有效网址：${raw}`);
  }
}

function validateConfig(contentDir, fileName, failures, warnings) {
  const filePath = path.join(contentDir, 'config', fileName);
  if (!fs.existsSync(filePath)) {
    failures.push(`缺少站点配置：config/${fileName}`);
    return;
  }
  try {
    const config = YAML.parse(fs.readFileSync(filePath, 'utf8'));
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
      failures.push(`${fileName} 不是有效对象`);
      return;
    }
    if (typeof config.enabled !== 'boolean') failures.push(`${fileName} 的 enabled 必须是布尔值`);
    if (!Array.isArray(config.items)) {
      failures.push(`${fileName} 的 items 必须是数组`);
      return;
    }
    const ids = new Set();
    config.items.forEach((item, index) => {
      const label = `${fileName} items[${index}]`;
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        failures.push(`${label} 不是对象`);
        return;
      }
      const id = asString(item.id);
      if (!id) failures.push(`${label} 缺少 id`);
      else if (ids.has(id)) failures.push(`${fileName} 的 id 重复：${id}`);
      else ids.add(id);
      if (!asString(item.title)) failures.push(`${label} 缺少 title`);
      if (fileName === 'notices.yml') {
        if (item.date && !validDate(item.date)) failures.push(`${label} 的 date 无效：${item.date}`);
        const image = asString(item.image);
        if (image && !isStablePublishedAsset(image)) {
          failures.push(`${label} 的 image 不是 Blog 稳定素材地址：${image}`);
        }
      }
      if (fileName === 'submenus.yml') {
        validateUrl(item.url, `${label} 的 url`, failures, { allowRelative: true });
      }
    });
    if (config.enabled && config.items.length === 0) warnings.push(`${fileName} 已启用但没有 items`);
  } catch (error) {
    failures.push(`${fileName} 无法解析：${error.message}`);
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const contentDir = path.resolve(args.contentDir || path.join(process.cwd(), '..', 'blog-content'));
  const postsDir = path.join(contentDir, 'posts');
  const files = walkMarkdownFiles(postsDir);
  const failures = [];
  const warnings = [];
  const routes = new Map();
  const postRecords = [];
  let publishedCount = 0;
  let scheduledCount = 0;
  let draftCount = 0;
  let archivedCount = 0;

  if (!fs.existsSync(contentDir)) failures.push(`内容库不存在：${contentDir}`);
  if (!fs.existsSync(postsDir)) failures.push(`文章目录不存在：${postsDir}`);

  for (const filePath of files) {
    const relativePath = path.relative(contentDir, filePath).split(path.sep).join('/');
    let parsed;
    try {
      parsed = matter(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
      failures.push(`${relativePath} 无法解析：${error.message}`);
      continue;
    }

    const data = parsed.data || {};
    const status = asString(data.status || 'draft').toLowerCase();
    const slug = normalizeRoute(data.slug);
    const legacyPaths = asStringArray(data.legacy_paths).map(normalizeRoute).filter(Boolean);
    const ownedRoutes = [slug, ...legacyPaths].filter(Boolean);
    const body = parsed.content.trim();
    if (normalizeReadableLinks(body, { lang: data.lang || 'zh-CN' }) !== body) {
      warnings.push(`${relativePath} 含裸网址或不明确的下载入口，请运行 scripts/audit-article-links.js 检查`);
    }
    const articleType = asString(data.article_type || 'article').toLowerCase();

    const coverValue = asString(data.cover || data.image);
    const discoveryCoverPending = status === 'published'
      && (articleType === 'skill' || articleType === 'model')
      && !coverValue
      && asString(data.cover_status) === 'pending_generation_and_approval';
    // 草稿不进公开快照，素材可能只在撰写它的那台机器上；已发布文章一律严格校验。
    // 定时待发（scheduled）文章的预览素材尚未随 public/obsidian-assets 入 Git：在主力机、
    // 本机已有该文 preview-assets/<slug> 目录或显式传 --strict-scheduled-assets 时严格报错，
    // 其余协作机降级为 warning 以免阻断无关已发布文章的跨机同步。
    const hasLocalScheduledAssets =
      args.strictScheduledAssets ||
      (process.platform === 'darwin' && fs.existsSync('/Volumes/BigDisk/通用素材/图片素材/blog-content')) ||
      Boolean(slug && fs.existsSync(path.resolve(contentDir, 'preview-assets', slug)));
    const previewMissing =
      status === 'published' || (status === 'scheduled' && hasLocalScheduledAssets)
        ? failures
        : warnings;
    if (!discoveryCoverPending) {
      validatePreviewAsset(contentDir, coverValue, `${relativePath} 的 cover`, failures, previewMissing);
    }
    const previewPattern = /(?:\.\.\/)?preview-assets\/([^\s)"'<>\]]+)/g;
    for (const match of body.matchAll(previewPattern)) {
      validatePreviewAsset(contentDir, match[0], `${relativePath} 的正文图片`, failures, previewMissing);
    }

    if (!VALID_STATUSES.has(status)) failures.push(`${relativePath} 的 status 无效：${status}`);
    if (!VALID_ARTICLE_TYPES.has(articleType)) {
      failures.push(`${relativePath} 的 article_type 无效：${articleType}（只认 article / skill / model）`);
    }
    validateRoute(slug, `${relativePath} 的 slug`, failures);
    legacyPaths.forEach((route) => validateRoute(route, `${relativePath} 的 legacy_paths`, failures));
    if (slug && path.basename(filePath).replace(/\.md(?:own)?$/i, '') !== slug) {
      failures.push(`${relativePath} 的文件名必须与 slug 一致：${slug}.md`);
    }
    if (data.legacy_paths !== undefined && !Array.isArray(data.legacy_paths)) {
      failures.push(`${relativePath} 的 legacy_paths 必须是 YAML 数组`);
    }
    if (data.categories !== undefined && !Array.isArray(data.categories)) {
      failures.push(`${relativePath} 的 categories 必须是 YAML 数组`);
    }
    if (data.tags !== undefined && !Array.isArray(data.tags)) {
      failures.push(`${relativePath} 的 tags 必须是 YAML 数组`);
    }

    if (status === 'published' || status === 'scheduled') {
      if (status === 'published') publishedCount += 1;
      else scheduledCount += 1;
      for (const field of ['title', 'slug', 'date', 'summary']) {
        if (!asString(data[field])) failures.push(`${relativePath} 缺少 ${field}`);
      }
      if (!body) failures.push(`${relativePath} 正文为空`);
      if (!validDate(data.date)) failures.push(`${relativePath} 的 date 不是有效 YYYY-MM-DD：${data.date}`);
      if (data.updated && !validDate(data.updated)) {
        failures.push(`${relativePath} 的 updated 不是有效 YYYY-MM-DD：${data.updated}`);
      }
      if (validDate(data.date) && validDate(data.updated) && asString(data.updated) < asString(data.date)) {
        failures.push(`${relativePath} 的 updated 早于 date`);
      }
      if (status === 'scheduled') {
        if (!validPublishAt(data.publish_at)) {
          failures.push(`${relativePath}（scheduled）缺少有效的带时区 ISO-8601 publish_at（例如 "2026-12-28T17:30:00+08:00"）：${data.publish_at || '空'}`);
        }
        if (data.publish_lead_minutes !== undefined) {
          const lead = Number(data.publish_lead_minutes);
          if (!Number.isInteger(lead) || lead < 0 || lead > 1440) {
            failures.push(`${relativePath} 的 publish_lead_minutes 必须是 0–1440 的整数：${data.publish_lead_minutes}`);
          }
        }
        if (data.title_approved !== undefined && typeof data.title_approved !== 'boolean') {
          failures.push(`${relativePath} 的 title_approved 必须是布尔值`);
        } else if (data.title_approved !== true) {
          warnings.push(`${relativePath}（scheduled）尚未标记 title_approved: true，到期时将被自动发布拦截`);
        }
      }
      if (asStringArray(data.categories).length === 0) failures.push(`${relativePath} 至少需要一个 category`);
      const cover = coverValue;
      if (!discoveryCoverPending && !isStablePublishedAsset(cover)) {
        failures.push(`${relativePath} 的 cover 必须是本地 preview-assets 或 /obsidian-assets/ 稳定地址：${cover || '空'}`);
      }
      const unsafeBody = body.match(TEMPORARY_ASSET_RE);
      if (unsafeBody) failures.push(`${relativePath} 正文含本机路径或临时素材地址：${unsafeBody[0]}`);
      if (/!\[\[[^\]]+\]\]/.test(body)) {
        failures.push(`${relativePath} 含 Obsidian 私有附件嵌入；发布前请改为 /obsidian-assets/ 地址`);
      }
      if (articleType === 'skill' || articleType === 'model') {
        const prefix = articleType;
        for (const field of [`${prefix}_name`, `${prefix}_category`, `${prefix}_stage`, `${prefix}_url`]) {
          if (!asString(data[field])) failures.push(`${relativePath} 缺少 ${field}`);
        }
        if (asString(data[`${prefix}_url`])) {
          validateUrl(data[`${prefix}_url`], `${relativePath} 的 ${prefix}_url`, failures);
        }
      }
    } else if (status === 'draft') draftCount += 1;
    else if (status === 'archived') archivedCount += 1;

    for (const route of ownedRoutes) {
      const previous = routes.get(route);
      if (previous) failures.push(`路由冲突：${route} 同时属于 ${previous} 和 ${relativePath}`);
      else routes.set(route, relativePath);
    }
    const lang = asString(data.lang) || 'zh-CN';
    if (!VALID_LANGS.has(lang)) failures.push(`${relativePath} 的 lang 无效：${lang}（只认 ${[...VALID_LANGS].join(' / ')}）`);
    const translationOf = normalizeRoute(data.translation_of);
    postRecords.push({ relativePath, slug, legacyPaths, body, status, lang, translationOf });
  }

  const knownRoutes = new Set(routes.keys());
  const publishedRoutes = new Set();
  const unpublishedRoutes = new Map();
  for (const post of postRecords) {
    for (const route of [post.slug, ...post.legacyPaths].filter(Boolean)) {
      if (post.status === 'published') publishedRoutes.add(route);
      else if (!publishedRoutes.has(route)) unpublishedRoutes.set(route, post.status);
    }
  }
  const staticSiteRoutes = new Set([
    '', 'en', 'teahouse', 'en/teahouse', 'guides', 'en/guides',
    'models', 'skills', 'radar', 'games', 'feed.xml', 'sitemap.xml', 'robots.txt', '404',
  ]);
  const publicDir = path.resolve(__dirname, '..', 'public');
  (function collectPublicRoutes(dir, prefix = '') {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        if (fs.existsSync(path.join(dir, entry.name, 'index.html'))) staticSiteRoutes.add(rel);
        collectPublicRoutes(path.join(dir, entry.name), rel);
      } else if (entry.isFile()) {
        staticSiteRoutes.add(rel);
        if (entry.name.endsWith('.html') && entry.name !== 'index.html') {
          staticSiteRoutes.add(rel.replace(/\.html$/, ''));
        }
      }
    }
  })(publicDir);

  for (const post of postRecords) {
    const proseBody = post.body.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]+`/g, '');
    const pattern = /(?<!!)\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g;
    for (const match of proseBody.matchAll(pattern)) {
      const target = normalizeRoute(match[1]);
      if (!target) continue;
      if (!knownRoutes.has(target)) {
        if (post.status === 'published') failures.push(`${post.relativePath} 的双链目标不存在：${target}`);
        else warnings.push(`${post.relativePath}（${post.status}）的双链目标暂不存在：${target}`);
      } else if (post.status === 'published' && !publishedRoutes.has(target) && unpublishedRoutes.has(target)) {
        warnings.push(`${post.relativePath} 指向未发布文章 [[${target}]]（${unpublishedRoutes.get(target)}），公开快照将自动降级为纯文本`);
      }
    }

    if (post.status === 'published') {
      const mdLinkRe = /(?<!!)\[([^\]]*)\]\(((?:https?:\/\/hyphentech\.top)?\/(?!\/)[^)\s]*)\)/gi;
      for (const match of proseBody.matchAll(mdLinkRe)) {
        const rawHref = match[2].replace(/^https?:\/\/hyphentech\.top/i, '');
        const cleanPath = rawHref.replace(/[?#].*$/, '');
        let decodedPath;
        try {
          decodedPath = decodeURIComponent(cleanPath);
        } catch {
          failures.push(`${post.relativePath} 的站内链接路径编码无效：${match[2]}`);
          continue;
        }
        const route = normalizeRoute(decodedPath);
        if (
          !route ||
          route.startsWith('obsidian-assets/') ||
          route.startsWith('preview-assets/') ||
          route.startsWith('api/') ||
          route === 'cdn-cgi/l/email-protection' ||
          /^(?:en\/)?page\/\d+$/.test(route)
        ) {
          continue;
        }
        if (publishedRoutes.has(route) || staticSiteRoutes.has(route)) continue;
        if (unpublishedRoutes.has(route)) {
          warnings.push(`${post.relativePath} 指向未发布文章 /${route}/（${unpublishedRoutes.get(route)}），公开快照将自动降级为纯文本`);
        } else {
          failures.push(`${post.relativePath} 的站内链接目标不存在：/${route}/`);
        }
      }
    }
  }

  // 译文：必须挂在一篇已发布的原文下，原文本身不能是译文，同一原文下每种语言只有一篇。
  const publishedBySlug = new Map(postRecords.filter((post) => post.status === 'published').map((post) => [post.slug, post]));
  const translationLangs = new Set();
  for (const post of postRecords) {
    if (!post.translationOf || post.status !== 'published') continue;
    const original = publishedBySlug.get(post.translationOf);
    if (!original) {
      failures.push(`${post.relativePath} 的 translation_of 不是一篇已发布的文章：${post.translationOf}`);
    } else if (original.translationOf) {
      failures.push(`${post.relativePath} 指向的 ${original.slug} 本身也是译文；译文只能挂在原文下`);
    } else if (post.lang === original.lang || translationLangs.has(`${original.slug}|${post.lang}`)) {
      failures.push(`${post.relativePath}：${original.slug} 已有 ${post.lang} 版本`);
    }
    translationLangs.add(`${post.translationOf}|${post.lang}`);
  }

  validateConfig(contentDir, 'notices.yml', failures, warnings);
  validateConfig(contentDir, 'submenus.yml', failures, warnings);

  if (failures.length) {
    console.error('❌ Obsidian 内容库校验失败：');
    failures.forEach((failure) => console.error(`  - ${failure}`));
    process.exit(1);
  }
  warnings.forEach((warning) => console.warn(`⚠️ ${warning}`));
  const scheduledLabel = scheduledCount > 0 ? `${scheduledCount} 篇定时待发，` : '';
  console.log(
    `✅ Obsidian 内容库校验通过：${publishedCount} 篇已发布，${scheduledLabel}${draftCount} 篇草稿，` +
      `${archivedCount} 篇归档，${routes.size} 条路由`
  );
}

try {
  main();
} catch (error) {
  console.error(`❌ Obsidian 内容库校验失败：${error.message}`);
  process.exit(1);
}
