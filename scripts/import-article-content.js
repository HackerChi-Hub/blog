#!/usr/bin/env node

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const YAML = require('yaml');

const DEFAULT_CONTENT_DIR = path.resolve(__dirname, '..', '..', 'blog-content');
const DEFAULT_ASSET_ROOT = '/Volumes/BigDisk/通用素材/图片素材/blog-content';
const DEFAULT_BRAND_SLOGAN = '让AI成为你的超能力';
const DEFAULT_BRAND_SITE = 'https://hyphentech.top';
const DEFAULT_IDENTITY_PATH = path.resolve(
  __dirname,
  '..',
  '..',
  'ContentDistributor',
  'scripts',
  'hfkj_identity.json',
);
const VALID_STATUSES = new Set(['draft', 'scheduled', 'published', 'archived']);
const ARTICLE_COVER_SCHEMA = 'hfkj-direct-fusion-article-cover-v1';
const ARTICLE_COVER_PIPELINE = 'direct-person-fusion-v1';
const VIDEO_COVER_REUSE_PIPELINE = 'video-cover-reuse-v1';
const ALLOWED_COVER_PIPELINES = new Set([ARTICLE_COVER_PIPELINE, VIDEO_COVER_REUSE_PIPELINE]);
const FIXED_FOOTER_START = '<!-- HFKJ_FIXED_FOOTER_START：由脚本生成，请勿手改 -->';
const FIXED_FOOTER_END = '<!-- HFKJ_FIXED_FOOTER_END -->';

function loadBrandContract() {
  const identityPath = process.env.HFKJ_IDENTITY_PATH || DEFAULT_IDENTITY_PATH;
  try {
    const identity = JSON.parse(fs.readFileSync(identityPath, 'utf8'));
    const channel = identity.channel || {};
    const footer = identity.article_footer || {};
    const byId = new Map((identity.products || []).map((product) => [String(product.id || ''), product]));
    const order = identity.cta_rules?.fixed_product_order || [...byId.keys()];
    const products = order
      .map((id) => byId.get(String(id)))
      .filter((product) => product && product.public !== false)
      .map((product) => ({
        name: String(product.name || '').trim(),
        status: String(product.status_label || '').trim(),
        tagline: String(product.tagline || '').trim(),
        url: String(product.url || '').trim(),
      }));
    return {
      slogan: String(channel.slogan || DEFAULT_BRAND_SLOGAN).trim() || DEFAULT_BRAND_SLOGAN,
      site: String(channel.site || DEFAULT_BRAND_SITE).trim() || DEFAULT_BRAND_SITE,
      focus: String(footer.brand_focus || '本地部署 · 免费白嫖 · 安全与底层原理 · 自制软件').trim(),
      productsTitle: String(footer.products_title || '我做的工具').trim(),
      productsIntro: String(footer.products_intro || '这些工具都由我持续维护。').trim(),
      products,
    };
  } catch (_error) {
    return {
      slogan: DEFAULT_BRAND_SLOGAN,
      site: DEFAULT_BRAND_SITE,
      focus: '本地部署 · 免费白嫖 · 安全与底层原理 · 自制软件',
      productsTitle: '我做的工具',
      productsIntro: '这些工具都由我持续维护。',
      products: [],
    };
  }
}

function appendBrandSignature(body, brand) {
  const source = String(body || '').trim();
  const hasSignature = source.includes('> [!quote] 黑粉科技') && source.includes(brand.slogan);
  if (hasSignature) {
    return `${source}${source.includes(FIXED_FOOTER_START) && !source.includes(FIXED_FOOTER_END) ? `\n\n${FIXED_FOOTER_END}` : ''}\n`;
  }
  return `${source}\n\n---\n\n> [!quote] 黑粉科技\n> **${brand.slogan}**\n> ${brand.focus}\n> ${brand.site}\n\n${FIXED_FOOTER_END}\n`;
}

function withFixedProductFooter(content, brand) {
  if (!brand.products.length) throw new Error('统一身份名录中没有可公开展示的自制软件');
  const names = brand.products.map((product) => product.name).filter(Boolean);
  const blocks = (content || []).filter((block) => {
    if (String(block?.type || '') === 'product_footer') return false;
    if (String(block?.type || '') !== 'tip') return true;
    const text = String(block.text || '');
    const productHits = names.filter((name) => text.includes(name)).length;
    return !/我目前的\s*\d+\s*款自制软件/.test(text)
      && !text.includes('我自己做的东西')
      && productHits < 2;
  });
  blocks.push({
    type: 'product_footer',
    title: brand.productsTitle,
    intro: brand.productsIntro,
    products: brand.products,
  });
  return blocks;
}

function parseArgs(argv) {
  if (!argv.length || argv[0].startsWith('--')) {
    throw new Error('用法：node scripts/import-article-content.js <article_content.json> --slug <slug> [--status draft]');
  }
  const args = {
    input: argv[0],
    contentDir: process.env.BLOG_CONTENT_DIR || DEFAULT_CONTENT_DIR,
    assetRoot: process.env.BLOG_ASSET_ROOT || DEFAULT_ASSET_ROOT,
    slug: '',
    status: 'draft',
    categories: [],
    tags: [],
    force: false,
  };
  for (let index = 1; index < argv.length; index += 1) {
    const option = argv[index];
    if (option === '--force') {
      args.force = true;
      continue;
    }
    const value = argv[index + 1];
    if (!value) throw new Error(`${option} 缺少值`);
    if (option === '--content-dir') args.contentDir = value;
    else if (option === '--asset-root') args.assetRoot = value;
    else if (option === '--slug') args.slug = value;
    else if (option === '--status') args.status = value;
    else if (option === '--category') args.categories.push(value);
    else if (option === '--tag') args.tags.push(value);
    else throw new Error(`未知参数：${option}`);
    index += 1;
  }
  return args;
}

function ensureInside(root, target, label) {
  const relative = path.relative(root, target);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`${label} 不在允许目录内：${target}`);
  }
}

function hashFile(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function resolveFrom(baseDir, value) {
  const raw = String(value || '').trim();
  if (!raw) throw new Error('封面合同路径为空');
  return path.isAbsolute(raw) ? path.resolve(raw) : path.resolve(baseDir, raw);
}

function isValidBlogWideDimensions(width, height, { require16x9 = false } = {}) {
  if (width <= 0 || height <= 0) return false;
  const ratio = width / height;
  const is16x9 = width >= 1280 && Math.abs(ratio - (16 / 9)) <= 0.025;
  if (require16x9) return is16x9;
  const is235 = width >= 1400 && Math.abs(ratio - 2.35) <= 0.015;
  return is16x9 || is235;
}

function validateArticleCoverManifest(article, articleJsonPath) {
  if (!ALLOWED_COVER_PIPELINES.has(article.cover_pipeline)) {
    throw new Error(`Blog 只接受 ${[...ALLOWED_COVER_PIPELINES].join(' 或 ')} 封面流程`);
  }
  const articleDir = path.dirname(articleJsonPath);
  const manifestPath = resolveFrom(articleDir, article.cover_manifest);
  if (!fs.existsSync(manifestPath) || !fs.statSync(manifestPath).isFile()) {
    throw new Error(`文章封面 manifest 不存在：${manifestPath}`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.schema !== ARTICLE_COVER_SCHEMA || manifest.pipeline !== article.cover_pipeline) {
    throw new Error('文章封面 manifest 版本不受支持');
  }
  if (String(article.cover_article_id || '') !== String(manifest.article_id || '')) {
    throw new Error('article_content.json 绑定的文章身份与封面 manifest 不一致');
  }
  if (String(article.cover_batch_id || '') !== String(manifest.batch_id || '')) {
    throw new Error('article_content.json 绑定的封面批次与 manifest 不一致');
  }
  if (manifest.status !== 'approved' || manifest.publication_approved !== true) {
    throw new Error('这批封面尚未获得用户批准');
  }
  const review = manifest.review || {};
  if (review.approved_by !== 'user' || !String(review.note || '').trim()) {
    throw new Error('封面的用户批准记录不完整');
  }
  const checks = manifest.checks || {};
  if (!Object.keys(checks).length || Object.values(checks).some((value) => value !== true)) {
    throw new Error('文章封面合同的机器检查不完整');
  }
  const entry = manifest.covers?.blog_wide;
  if (!entry) throw new Error('manifest 缺少 blog_wide 正本');
  const coverPath = resolveFrom(path.dirname(manifestPath), entry.path);
  if (!fs.existsSync(coverPath) || !fs.statSync(coverPath).isFile()) {
    throw new Error(`Blog 横封面不存在：${coverPath}`);
  }
  if (hashFile(coverPath) !== String(entry.sha256 || '')) {
    throw new Error('Blog 横封面哈希已变化，必须重新验收');
  }

  let enCoverPath = '';
  if (manifest.pipeline === VIDEO_COVER_REUSE_PIPELINE) {
    const srcVideoCover = resolveFrom(path.dirname(manifestPath), entry.source_video_cover);
    if (!fs.existsSync(srcVideoCover) || hashFile(srcVideoCover) !== String(entry.source_video_cover_sha256 || '')) {
      throw new Error('复用的源视频封面缺失或哈希已变化');
    }
    const width = Number(entry.width || 0);
    const height = Number(entry.height || 0);
    if (!isValidBlogWideDimensions(width, height, { require16x9: true })) {
      throw new Error(`复用的视频封面必须是至少 1280px 宽的原生 16:9，当前记录 ${width}×${height}`);
    }
    const enEntry = manifest.covers?.blog_wide_en;
    if (enEntry) {
      const candidateEn = resolveFrom(path.dirname(manifestPath), enEntry.path);
      const srcEnVideo = resolveFrom(path.dirname(manifestPath), enEntry.source_video_cover);
      if (!fs.existsSync(candidateEn) || hashFile(candidateEn) !== String(enEntry.sha256 || '')) {
        throw new Error('英文视频封面正本缺失或哈希已变化');
      }
      if (!fs.existsSync(srcEnVideo) || hashFile(srcEnVideo) !== String(enEntry.source_video_cover_sha256 || '')) {
        throw new Error('复用的英文源视频封面缺失或哈希已变化');
      }
      if (!isValidBlogWideDimensions(Number(enEntry.width || 0), Number(enEntry.height || 0), { require16x9: true })) {
        throw new Error('英文视频封面必须是至少 1280px 宽的原生 16:9');
      }
      enCoverPath = candidateEn;
    }
  } else {
    const sourcePath = resolveFrom(path.dirname(manifestPath), entry.source_contract);
    if (hashFile(sourcePath) !== entry.source_contract_sha256) throw new Error('直接融合来源合同哈希变化');
    const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
    if (source.schema !== 'hfkj-direct-fusion-cover-v1' || source.generation?.method !== 'direct-person-fusion') {
      throw new Error('旧合成不得冒充直接融合原件');
    }
    if (source.publication?.article_id !== manifest.article_id || source.publication?.batch_id !== manifest.batch_id) {
      throw new Error('直接融合来源文章或批次不匹配');
    }
    if (!source.sources?.length || hashFile(source.input) !== source.input_sha256 || hashFile(source.final) !== source.final_sha256) {
      throw new Error('直接融合原件或输入回执不一致');
    }
    for (const item of source.sources) {
      if (hashFile(item.path) !== item.sha256) throw new Error('直接融合参考或原件已变化');
    }
    const width = Number(entry.width || 0);
    const height = Number(entry.height || 0);
    if (!isValidBlogWideDimensions(width, height)) {
      throw new Error(`Blog 正本必须是原生 16:9 (>=1280px) 或 2.35:1 (>=1400px)，当前记录 ${width}×${height}`);
    }
    const enEntry = manifest.covers?.blog_wide_en;
    if (enEntry) {
      const candidateEn = resolveFrom(path.dirname(manifestPath), enEntry.path);
      if (!fs.existsSync(candidateEn) || hashFile(candidateEn) !== String(enEntry.sha256 || '')) {
        throw new Error('英文横版封面正本缺失或哈希已变化');
      }
      const enSourcePath = resolveFrom(path.dirname(manifestPath), enEntry.source_contract);
      if (!fs.existsSync(enSourcePath) || hashFile(enSourcePath) !== enEntry.source_contract_sha256) {
        throw new Error('英文直接融合来源合同缺失或哈希变化');
      }
      const enSource = JSON.parse(fs.readFileSync(enSourcePath, 'utf8'));
      if (enSource.schema !== 'hfkj-direct-fusion-cover-v1' || enSource.generation?.method !== 'direct-person-fusion') {
        throw new Error('英文封面旧合成不得冒充直接融合原件');
      }
      if (!isValidBlogWideDimensions(Number(enEntry.width || 0), Number(enEntry.height || 0))) {
        throw new Error('英文 Blog 正本必须是原生 16:9 (>=1280px) 或 2.35:1 (>=1400px)');
      }
      enCoverPath = candidateEn;
    }
  }

  const articleCover = resolveFrom(articleDir, article.cover_wide);
  if (articleCover !== coverPath) {
    throw new Error('cover_wide 与同批次 manifest 不一致');
  }
  return { manifestPath, coverPath, enCoverPath, pipeline: manifest.pipeline, batchId: String(manifest.batch_id || '') };
}

function cleanName(value) {
  const cleaned = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'image';
}

function detectedExtension(filePath) {
  const header = fs.readFileSync(filePath).subarray(0, 12);
  if (header.length >= 8 && header.subarray(0, 8).equals(
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  )) return '.png';
  if (header.length >= 3 && header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff) {
    return '.jpg';
  }
  if (header.length >= 6 && ['GIF87a', 'GIF89a'].includes(header.subarray(0, 6).toString('ascii'))) {
    return '.gif';
  }
  if (
    header.length >= 12
    && header.subarray(0, 4).toString('ascii') === 'RIFF'
    && header.subarray(8, 12).toString('ascii') === 'WEBP'
  ) return '.webp';
  return path.extname(filePath).toLowerCase() || '.bin';
}

function copyAsset(sourcePath, slug, key, assetRoot, previewRoot) {
  const source = path.resolve(sourcePath);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
    throw new Error(`素材不存在：${source}`);
  }
  const extension = detectedExtension(source);
  const hash = hashFile(source).slice(0, 10);
  const fileName = `${cleanName(key)}-${hash}${extension}`;
  const articleAssetRoot = path.join(assetRoot, slug);
  const target = path.join(articleAssetRoot, fileName);
  ensureInside(assetRoot, target, '文章素材目标');
  fs.mkdirSync(articleAssetRoot, { recursive: true });
  if (!fs.existsSync(target) || hashFile(target) !== hashFile(source)) fs.copyFileSync(source, target);

  const articlePreviewRoot = path.join(previewRoot, slug);
  const previewTarget = path.join(articlePreviewRoot, fileName);
  ensureInside(previewRoot, previewTarget, 'Obsidian 预览素材目标');
  fs.mkdirSync(articlePreviewRoot, { recursive: true });
  if (!fs.existsSync(previewTarget) || hashFile(previewTarget) !== hashFile(source)) {
    fs.copyFileSync(source, previewTarget);
  }
  return {
    publicUrl: `https://hyphentech.top/obsidian-assets/${encodeURIComponent(slug)}/${encodeURIComponent(fileName)}`,
    previewUrl: `../preview-assets/${encodeURIComponent(slug)}/${encodeURIComponent(fileName)}`,
  };
}

function copyAttachment(sourcePath, slug, filename, assetRoot, previewRoot) {
  const source = path.resolve(sourcePath);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
    throw new Error(`配套附件不存在：${source}`);
  }
  const safeName = path.basename(String(filename || path.basename(source)).trim());
  if (!safeName || safeName === '.' || safeName === '..') {
    throw new Error(`配套附件文件名无效：${filename}`);
  }
  const articleAssetRoot = path.join(assetRoot, slug);
  const target = path.join(articleAssetRoot, safeName);
  ensureInside(assetRoot, target, '文章附件目标');
  fs.mkdirSync(articleAssetRoot, { recursive: true });
  if (!fs.existsSync(target) || hashFile(target) !== hashFile(source)) fs.copyFileSync(source, target);

  const articlePreviewRoot = path.join(previewRoot, slug);
  const previewTarget = path.join(articlePreviewRoot, safeName);
  ensureInside(previewRoot, previewTarget, 'Obsidian 预览附件目标');
  fs.mkdirSync(articlePreviewRoot, { recursive: true });
  if (!fs.existsSync(previewTarget) || hashFile(previewTarget) !== hashFile(source)) {
    fs.copyFileSync(source, previewTarget);
  }
  return {
    fileName: safeName,
    previewUrl: `../preview-assets/${encodeURIComponent(slug)}/${encodeURIComponent(safeName)}`,
  };
}

function escapeTableCell(value) {
  return String(value ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, '<br>');
}

function tableMarkdown(headers, rows, note) {
  const safeHeaders = (headers || []).map(escapeTableCell);
  if (!safeHeaders.length) return '';
  const lines = [
    `| ${safeHeaders.join(' | ')} |`,
    `| ${safeHeaders.map(() => '---').join(' | ')} |`,
    ...(rows || []).map((row) => `| ${(row || []).map(escapeTableCell).join(' | ')} |`),
  ];
  if (note) lines.push('', `> ${note}`);
  return lines.join('\n');
}

function callout(type, text, title = '') {
  const body = String(text || '')
    .split(/\r?\n/)
    .map((line) => `> ${line}`)
    .join('\n');
  return `> [!${type}]${title ? ` ${title}` : ''}\n${body}`;
}

function resolveImage(block, specs, assetUrls) {
  const key = String(block.key || '');
  if (assetUrls[key]) return assetUrls[key];
  const spec = specs[key] || {};
  const source = String(spec.src || spec.url || block.url || '').trim();
  if (/^https?:\/\//i.test(source)) return source;
  return '';
}

function renderContent(content, specs, assetUrls, options = {}) {
  const isVideoDeep = String(options.contentProfile || '') === 'video-deep';
  const output = [];
  for (const block of content || []) {
    const type = String(block.type || '');
    if (type === 'hero') {
      const details = [block.subtitle, block.byline].filter(Boolean).join('\n');
      if (details) output.push(callout('abstract', details));
    } else if (type === 'img') {
      const url = resolveImage(block, specs, assetUrls);
      if (!url) throw new Error(`图片块缺少可发布素材：${block.key || '未命名'}`);
      const spec = specs[String(block.key || '')] || {};
      const caption = String(block.caption || spec.caption || block.title || spec.title || block.key || '文章配图').replace(/^#\s*/, '').trim();
      if (isVideoDeep && (/^[a-z0-9_-]+$/i.test(caption) || caption.length < 4)) {
        throw new Error(`video-deep 图片块图注不合格（禁止裸变量名或过短）：${block.key} -> ${caption}`);
      }
      output.push(`![${caption}](${url})`);
    } else if (type === 'h2') output.push(`## ${block.text || ''}`);
    else if (type === 'h3') output.push(`### ${block.text || ''}`);
    else if (type === 'p') output.push(String(block.text || ''));
    else if (type === 'project_card') {
      const fields = (block.fields || []).map(([key, value]) => `- **${key}**：${value}`).join('\n');
      const links = (block.links || []).map(([label, url]) => `- [${label}](${url})`).join('\n');
      output.push(`### ${block.name || '项目'}\n\n${block.desc || ''}\n\n${[fields, links].filter(Boolean).join('\n')}`);
    } else if (type === 'tip') output.push(callout('tip', block.text, block.title));
    else if (type === 'warn') output.push(callout('warning', block.text, block.title));
    else if (type === 'bullets') output.push((block.items || []).map((item) => `- ${item}`).join('\n'));
    else if (type === 'table') output.push(tableMarkdown(block.headers, block.rows, block.note));
    else if (type === 'card') output.push(callout('info', block.body, block.title));
    else if (type === 'divider') output.push('---');
    else if (type === 'quote') output.push(String(block.text || '').split(/\r?\n/).map((line) => `> ${line}`).join('\n'));
    else if (type === 'name_reveal') output.push(`## ${block.name || ''}\n\n${block.subtitle || ''}`);
    else if (type === 'number_highlight') {
      output.push(callout('important', `${block.number || ''} — ${block.label || ''}\n${block.sublabel || ''}`));
    } else if (type === 'highlight_box') output.push(callout('important', block.text));
    else if (type === 'dark_quote') {
      const quote = String(block.text || '').split(/\r?\n/).map((line) => `> ${line}`).join('\n');
      output.push(`${quote}${block.attribution ? `\n>\n> ${block.attribution}` : ''}`);
    } else if (type === 'tau_symbol') output.push('τ — 时间，将是最终的裁判。');
    else if (type === 'verdict') output.push(callout('quote', block.text, block.title || '我的判断'));
    else if (type === 'sources') {
      const items = (block.items || [])
        .filter((item) => item && item.url)
        .map((item) => `- [${item.label || item.title || item.url}](${item.url})`)
        .join('\n');
      if (items) output.push(`## ${block.title || '主要查证来源'}\n\n${items}`);
    } else if (type === 'product_footer') {
      const products = (block.products || []).map((product) => {
        const status = product.status ? `**状态：** ${product.status}\n>\n` : '';
        return `> [!info] ${product.name}\n> ${status}> ${product.tagline}\n>\n> [下载与更新](${product.url})`;
      }).join('\n\n');
      output.push(`${FIXED_FOOTER_START}\n\n---\n\n## 🧰 ${block.title || '我做的工具'}\n\n${block.intro || ''}\n\n${products}`);
    }
    else if (type === 'summary') output.push(callout('summary', block.text, block.title || '总结'));
    else if (type === 'code') {
      output.push(`\`\`\`${block.lang || ''}\n${block.text || ''}\n\`\`\`${block.caption ? `\n\n${block.caption}` : ''}`);
    } else {
      throw new Error(`暂不支持的 CONTENT block：${type || '空类型'}`);
    }
  }
  return `${output.filter((item) => String(item || '').trim()).join('\n\n')}\n`;
}

function shanghaiDate(value = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(value);
}

// gray-matter 按 YAML 规范把无引号的 `2026-09-23` 解析成 Date 对象，
// 而 String(Date) 是 "Wed Sep 23 2026 08:00:00 GMT+0800"，切前 10 位得到 "Wed Sep 23"，
// 写回 frontmatter 会让内容库校验直接拒绝发布。这里按上海时区取日期分量还原，
// 不用 toISOString()（UTC 折算会把当天 08:00 之前的日期退回前一天）。
function toISODate(value, fallback) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return shanghaiDate(value);
  const text = String(value ?? '').slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : fallback;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const input = path.resolve(args.input);
  const contentDir = path.resolve(args.contentDir);
  const assetRoot = path.resolve(args.assetRoot);
  const previewRoot = path.join(contentDir, 'preview-assets');
  const article = JSON.parse(fs.readFileSync(input, 'utf8'));
  const brand = loadBrandContract();
  const sourceSlogan = String(article.brand_slogan || '').trim();
  if (sourceSlogan && sourceSlogan !== brand.slogan) {
    console.warn(`⚠️ article_content.json 含旧宣传语，将统一替换为：${brand.slogan}`);
  }
  const slug = String(args.slug || article.slug || '').trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`slug 无效：${slug || '空'}`);
  if (!VALID_STATUSES.has(args.status)) throw new Error(`status 无效：${args.status}`);
  if (!article.title || !article.digest || !Array.isArray(article.content)) {
    throw new Error('article_content.json 必须包含 title、digest、content[]');
  }
  const coverContract = validateArticleCoverManifest(article, input);

  const postPath = path.join(contentDir, 'posts', `${slug}.md`);
  ensureInside(contentDir, postPath, '文章目标');
  const exists = fs.existsSync(postPath);
  if (exists && !args.force) throw new Error(`文章已存在，拒绝覆盖：${postPath}；确认更新时加 --force`);
  const existing = exists ? matter(fs.readFileSync(postPath, 'utf8')).data || {} : {};

  const specs = article.specs || {};
  const assetUrls = {};
  const copiedNames = new Set();
  for (const [key, spec] of Object.entries(specs)) {
    const source = String(spec?.src || spec?.path || '').trim();
    if (source && !/^https?:\/\//i.test(source)) {
      const copied = copyAsset(source, slug, `image-${key}`, assetRoot, previewRoot);
      assetUrls[key] = copied.previewUrl;
      copiedNames.add(path.basename(decodeURIComponent(copied.previewUrl)));
    }
  }
  const coverCopied = copyAsset(
    coverContract.coverPath,
    slug,
    'cover',
    assetRoot,
    previewRoot,
  );
  const cover = coverCopied.previewUrl;
  copiedNames.add(path.basename(decodeURIComponent(cover)));

  for (const att of article.attachments || []) {
    if (!att || !att.src) continue;
    const attSource = resolveFrom(path.dirname(input), att.src);
    const copiedAtt = copyAttachment(attSource, slug, att.filename || path.basename(attSource), assetRoot, previewRoot);
    copiedNames.add(copiedAtt.fileName);
  }

  const today = shanghaiDate();
  const date = toISODate(article.date, toISODate(existing.date, today));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`拒绝写入非法 date：${JSON.stringify(date)}（来源 article=${JSON.stringify(article.date)} existing=${JSON.stringify(existing.date)}）`);
  }
  const articleType = String(article.article_type || existing.article_type || 'article').trim().toLowerCase();
  if (!['article', 'skill', 'model'].includes(articleType)) {
    throw new Error(`article_type 无效：${articleType}（只认 article / skill / model）`);
  }
  const discoveryFields = {};
  if (articleType === 'skill' || articleType === 'model') {
    const prefix = articleType;
    for (const suffix of ['name', 'category', 'stage', 'url']) {
      const key = `${prefix}_${suffix}`;
      const value = String(article[key] || existing[key] || '').trim();
      if (!value) throw new Error(`${articleType} 文章缺少 ${key}`);
      discoveryFields[key] = value;
    }
  }
  const frontmatter = {
    ...existing,
    title: String(article.title).trim(),
    slug,
    status: args.status,
    article_type: articleType,
    ...discoveryFields,
    date,
    updated: today,
    summary: String(article.digest).trim(),
    categories: args.categories.length ? args.categories : existing.categories || ['学习思考'],
    tags: args.tags.length ? args.tags : existing.tags || ['AI'],
    cover,
    brand_slogan: brand.slogan,
    legacy_paths: Array.isArray(existing.legacy_paths) ? existing.legacy_paths : [],
  };
  const contentWithFooter = withFixedProductFooter(article.content, brand);
  const videoBlocks = (article.videos || []).map((video, index) => {
    const source = resolveFrom(path.dirname(input), video.src);
    if (!/\.(mp4|webm)$/i.test(source)) throw new Error('文章视频必须为 MP4 或 WebM');
    const asset = copyAsset(source, slug, `video-${index + 1}`, assetRoot, previewRoot);
    copiedNames.add(path.basename(decodeURIComponent(asset.previewUrl)));
    const caption = String(video.caption || '完整视频').replace(/[\[\]\r\n]/g, '');
    return `![${caption}](${asset.previewUrl})\n\n[打开或下载完整视频](${asset.previewUrl})`;
  });
  const body = appendBrandSignature([videoBlocks.length ? '## 完整动态样片' : '', ...videoBlocks, renderContent(contentWithFooter, specs, assetUrls, { contentProfile: article.content_profile })].filter(Boolean).join('\n\n'), brand);
  const raw = `---\n${YAML.stringify(frontmatter, { lineWidth: 0 })}---\n\n${body}`;
  fs.mkdirSync(path.dirname(postPath), { recursive: true });
  const temporary = `${postPath}.tmp-${process.pid}`;
  fs.writeFileSync(temporary, raw, 'utf8');
  fs.renameSync(temporary, postPath);
  if (args.force) {
    const referencedNames = new Set(copiedNames);
    const refRe = new RegExp(`\\.\\./preview-assets/${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/([^\\s\\)"'>]+)`, 'g');
    let m;
    while ((m = refRe.exec(raw)) !== null) {
      referencedNames.add(decodeURIComponent(m[1]));
    }
    for (const dir of [path.join(assetRoot, slug), path.join(previewRoot, slug)]) {
      if (!fs.existsSync(dir)) continue;
      for (const name of fs.readdirSync(dir)) {
        if (!referencedNames.has(name) && /\.(?:png|jpe?g|webp|gif)$/i.test(name)) {
          fs.unlinkSync(path.join(dir, name));
        }
      }
    }
  }
  if (coverContract.enCoverPath) {
    const enSlug = `${slug}-en`;
    const enCover = copyAsset(coverContract.enCoverPath, enSlug, 'cover-en', assetRoot, previewRoot).previewUrl;
    const enPostPath = path.join(contentDir, 'posts', `${enSlug}.md`);
    if (fs.existsSync(enPostPath)) {
      const enRaw = fs.readFileSync(enPostPath, 'utf8');
      const updatedEn = enRaw.replace(/^cover:[^\r\n]*$/m, `cover: ${enCover}`);
      if (updatedEn !== enRaw) fs.writeFileSync(enPostPath, updatedEn, 'utf8');
    }
  }
  console.log(`✅ 已写入 Obsidian Blog ${args.status}：${postPath}`);
  console.log(`   最新封面合同：pipeline=${coverContract.pipeline} | batch=${coverContract.batchId}`);
  console.log(`   素材目录：${path.join(assetRoot, slug)}（${Object.keys(assetUrls).length + (cover ? 1 : 0)} 个引用）`);
  console.log(`   Obsidian 本地预览：${path.join(previewRoot, slug)}`);
}

try {
  main();
} catch (error) {
  console.error(`❌ 导入 article_content.json 失败：${error.message}`);
  process.exit(1);
}
