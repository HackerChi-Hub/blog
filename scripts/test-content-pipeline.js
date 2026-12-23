#!/usr/bin/env node

const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const validator = path.join(root, 'scripts', 'validate-content.js');
const synchronizer = path.join(root, 'scripts', 'sync-obsidian-content.js');
const importer = path.join(root, 'scripts', 'import-article-content.js');

function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function run(script, args, expectedStatus = 0) {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: root,
    encoding: 'utf8',
  });
  assert.strictEqual(
    result.status,
    expectedStatus,
    `命令状态不符：node ${path.basename(script)} ${args.join(' ')}\n${result.stdout}\n${result.stderr}`
  );
  return `${result.stdout || ''}${result.stderr || ''}`;
}

function walkFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walkFiles(target) : [target];
  }).sort();
}

function treeHash(directory) {
  const hash = crypto.createHash('sha256');
  for (const filePath of walkFiles(directory)) {
    hash.update(path.relative(directory, filePath));
    hash.update(fs.readFileSync(filePath));
  }
  return hash.digest('hex');
}

function publishedPost(status = 'published', body = '') {
  return `---
title: 测试文章
slug: live-post
status: ${status}
date: 2026-08-31
updated: 2026-08-31
summary: 这是测试摘要
categories:
  - 技术分享
tags:
  - AI
cover: ../preview-assets/live-post/cover.png
legacy_paths:
  - old-live-post
---

${body || '正文。\n\n![配图](../preview-assets/live-post/body.png)\n\n<!-- HFKJ_FIXED_FOOTER_START：由脚本生成，请勿手改 -->\n\n## 🧰 我做的工具\n\n工具内容。\n\n<!-- HFKJ_FIXED_FOOTER_END -->'}
`;
}

function main() {
  const holder = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-content-pipeline-'));
  const project = path.join(holder, 'project');
  const content = path.join(holder, 'content');
  const assets = path.join(holder, 'assets');
  const exportDir = path.join(project, 'content-export');
  const publicAssets = path.join(project, 'public', 'obsidian-assets');
  const syncArgs = [
    '--project-root', project,
    '--content-dir', content,
    '--asset-root', assets,
    '--export-dir', exportDir,
    '--public-asset-dir', publicAssets,
  ];

  try {
    write(path.join(content, 'config', 'notices.yml'), `enabled: true\nitems:\n  - id: notice-1\n    title: 公告\n    date: 2026-08-31\n    image: /obsidian-assets/notices/banner.png\n`);
    write(path.join(content, 'config', 'submenus.yml'), `enabled: true\nitems:\n  - id: menu-1\n    title: B站\n    url: https://space.bilibili.com/1\n`);
    write(path.join(content, 'posts', 'live-post.md'), publishedPost() + '\n![完整样片](../preview-assets/live-post/full.mp4)\n');
    write(path.join(content, 'posts', 'draft-post.md'), `---\ntitle: 草稿\nslug: draft-post\nstatus: draft\nlegacy_paths: []\n---\n\n草稿正文。\n`);
    write(path.join(content, 'posts', 'live-post.before-edit.bak.md'), publishedPost());
    write(path.join(assets, 'live-post', 'cover.png'), 'cover');
    write(path.join(assets, 'live-post', 'body.png'), 'body');
    write(path.join(assets, 'live-post', 'full.mp4'), 'video fixture');
    write(path.join(assets, 'live-post', 'unused.png'), 'unused');
    write(path.join(assets, 'notices', 'banner.png'), 'notice');
    write(path.join(content, 'preview-assets', 'live-post', 'cover.png'), 'cover');
    write(path.join(content, 'preview-assets', 'live-post', 'body.png'), 'body');
    write(path.join(content, 'preview-assets', 'live-post', 'full.mp4'), 'video fixture');
    write(path.join(publicAssets, 'stale', 'old.png'), 'stale');

    run(validator, ['--content-dir', content]);
    const firstOutput = run(synchronizer, syncArgs);
    assert.match(firstOutput, /1 篇文章/);
    assert(fs.existsSync(path.join(exportDir, 'posts', 'live-post.md')));
    const exported = fs.readFileSync(path.join(exportDir, 'posts', 'live-post.md'), 'utf8');
    assert(!exported.includes('preview-assets/'));
    assert.match(exported, /\/obsidian-assets\/live-post\/cover\.png/);
    assert.match(exported, /\/obsidian-assets\/live-post\/body\.png/);
    assert.match(exported, /\/obsidian-assets\/live-post\/full\.mp4/);
    assert(fs.existsSync(path.join(publicAssets, 'live-post', 'full.mp4')));
    assert.match(exported, /## 🧰 我做的工具/);
    assert(!exported.includes('HFKJ_FIXED_FOOTER_START'));
    assert(!exported.includes('HFKJ_FIXED_FOOTER_END'));
    assert(!exported.endsWith('\n\n'));
    const privateSource = fs.readFileSync(path.join(content, 'posts', 'live-post.md'), 'utf8');
    assert(privateSource.includes('HFKJ_FIXED_FOOTER_START'));
    assert(privateSource.includes('HFKJ_FIXED_FOOTER_END'));
    assert(!fs.existsSync(path.join(exportDir, 'posts', 'draft-post.md')));
    assert(fs.existsSync(path.join(publicAssets, 'live-post', 'cover.png')));
    assert(fs.existsSync(path.join(publicAssets, 'live-post', 'body.png')));
    assert(!fs.existsSync(path.join(publicAssets, 'live-post', 'unused.png')));
    assert(!fs.existsSync(path.join(publicAssets, 'stale', 'old.png')));

    const exportHash = treeHash(exportDir);
    const assetHash = treeHash(publicAssets);
    const exportMtime = fs.statSync(exportDir).mtimeMs;
    const assetMtime = fs.statSync(publicAssets).mtimeMs;
    const secondOutput = run(synchronizer, syncArgs);
    assert.match(secondOutput, /内容无变化/);
    assert.strictEqual(treeHash(exportDir), exportHash);
    assert.strictEqual(treeHash(publicAssets), assetHash);
    assert.strictEqual(fs.statSync(exportDir).mtimeMs, exportMtime);
    assert.strictEqual(fs.statSync(publicAssets).mtimeMs, assetMtime);

    fs.unlinkSync(path.join(assets, 'live-post', 'body.png'));
    const failed = run(synchronizer, syncArgs, 1);
    assert.match(failed, /公开素材缺失/);
    assert.strictEqual(treeHash(exportDir), exportHash, '失败同步不应修改文章快照');
    assert.strictEqual(treeHash(publicAssets), assetHash, '失败同步不应修改公开素材');
    write(path.join(assets, 'live-post', 'body.png'), 'body');

    write(
      path.join(content, 'posts', 'live-post.md'),
      publishedPost('published', '正文。\n\n![越界](/obsidian-assets/%2E%2E/secret.png)')
    );
    assert.match(run(synchronizer, syncArgs, 1), /素材路径越界/);
    assert.strictEqual(treeHash(exportDir), exportHash, '越界引用不应污染快照');
    assert.strictEqual(treeHash(publicAssets), assetHash, '越界引用不应污染素材镜像');

    // 已发布文章若指向不存在的站内路由，应在内容校验阶段秒级报错拦截
    write(
      path.join(content, 'posts', 'live-post.md'),
      publishedPost('published', '正文，详见[写错的路由](/totally-missing-slug/)。')
    );
    assert.match(run(validator, ['--content-dir', content], 1), /站内链接目标不存在：\/totally-missing-slug\//);

    // 已发布文章指向同库未发布草稿（如系列连载下一期预告）：原稿保留链接，导出快照自动降级为纯文本
    write(
      path.join(content, 'posts', 'live-post.md'),
      publishedPost('published', '正文，下一期（[第09期](/draft-post/)）继续拆解。\n\n![配图](../preview-assets/live-post/body.png)')
    );
    assert.match(run(validator, ['--content-dir', content]), /指向未发布文章 \/draft-post\/（draft）/);
    run(synchronizer, syncArgs);
    const exportedWithDraftLink = fs.readFileSync(path.join(exportDir, 'posts', 'live-post.md'), 'utf8');
    assert(!exportedWithDraftLink.includes('(/draft-post/)'), '公开快照不应包含指向未发布草稿的死链');
    assert(exportedWithDraftLink.includes('下一期（第09期）继续拆解'), '降级后应保留锚文本');
    assert(fs.readFileSync(path.join(content, 'posts', 'live-post.md'), 'utf8').includes('[第09期](/draft-post/)'), '私有原稿必须保留原链接以便草稿转正后自动恢复');

    write(path.join(content, 'posts', 'live-post.md'), publishedPost('archived'));
    run(synchronizer, syncArgs);
    assert(!fs.existsSync(path.join(exportDir, 'posts', 'live-post.md')));
    assert(!fs.existsSync(path.join(publicAssets, 'live-post')));
    assert(fs.existsSync(path.join(publicAssets, 'notices', 'banner.png')));

    const importImage = path.join(holder, 'incoming.png');
    const importCover = path.join(holder, 'cover.jpg');
    const wrongCover = path.join(holder, 'wrong-cover.jpg');
    fs.writeFileSync(importImage, Buffer.from([0xff, 0xd8, 0xff, 0xd9]));
    write(importCover, 'cover-jpg');
    write(wrongCover, 'wrong-cover-jpg');
    const coverManifest = path.join(holder, 'article-cover-manifest.json');
    const fusionInput = path.join(holder, 'fusion-input.json');
    write(fusionInput, '{}');
    const fixtureSha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
    const fusionPath = path.join(holder, 'fusion-contract.json');
    write(fusionPath, JSON.stringify({
      schema: 'hfkj-direct-fusion-cover-v1', generation: { method: 'direct-person-fusion' },
      publication: { article_id: 'article-imported-post', batch_id: 'test-batch' },
      input: fusionInput, input_sha256: fixtureSha(fusionInput),
      final: importCover, final_sha256: fixtureSha(importCover),
      sources: [{ path: importCover, sha256: fixtureSha(importCover) }],
    }));
    const manifest = {
      schema: 'hfkj-direct-fusion-article-cover-v1',
      pipeline: 'direct-person-fusion-v1',
      article_id: 'article-imported-post',
      batch_id: 'test-batch',
      status: 'pending-user-review',
      publication_approved: false,
      review: { approved_by: '', note: '' },
      checks: {
        same_article: true,
        same_batch: true,
        same_identity: true,
        same_subject: true,
        same_route: true,
        native_square: true,
        native_blog_wide: true,
        wechat_center_crop_safe: true,
        source_geometry_passed: true,
        source_files_hash_matched: true,
      },
      covers: {
        blog_wide: {
          path: importCover,
          source_contract: fusionPath,
          source_contract_sha256: fixtureSha(fusionPath),
          sha256: crypto.createHash('sha256').update(fs.readFileSync(importCover)).digest('hex'),
          width: 2350,
          height: 1000,
        },
      },
    };
    write(coverManifest, JSON.stringify(manifest, null, 2));
    const articleJson = path.join(holder, 'article_content.json');
    const article = {
        title: '导入测试',
        digest: '导入摘要',
        date: '2026-08-31',
        brand_slogan: '旧版宣传语',
        cover_pipeline: 'direct-person-fusion-v1',
        cover_article_id: 'article-imported-post',
        cover_batch_id: 'test-batch',
        cover_manifest: coverManifest,
        cover_wide: importCover,
        specs: { hero: { kind: 'local', src: importImage } },
        content: [
          { type: 'h2', text: '第一节' },
          { type: 'p', text: '正文。' },
          { type: 'img', key: 'hero', caption: '证据图' },
        ],
      };
    write(articleJson, JSON.stringify(article, null, 2));
    assert.match(run(importer, [
      articleJson,
      '--content-dir', content,
      '--asset-root', assets,
      '--slug', 'imported-post',
      '--status', 'draft',
    ], 1), /尚未获得用户批准/);

    manifest.status = 'approved';
    manifest.publication_approved = true;
    manifest.review = { approved_by: 'user', note: '用户已确认双比例预览' };
    write(coverManifest, JSON.stringify(manifest, null, 2));
    article.cover_wide = wrongCover;
    write(articleJson, JSON.stringify(article, null, 2));
    assert.match(run(importer, [
      articleJson,
      '--content-dir', content,
      '--asset-root', assets,
      '--slug', 'imported-post',
      '--status', 'draft',
    ], 1), /cover_wide 与同批次 manifest 不一致/);

    article.cover_wide = importCover;
    const importVideo = path.join(holder, 'full.mp4');
    write(importVideo, 'video fixture');
    article.videos = [{ src: importVideo, caption: '完整动态样片' }];
    write(articleJson, JSON.stringify(article, null, 2));
    run(importer, [
      articleJson,
      '--content-dir', content,
      '--asset-root', assets,
      '--slug', 'imported-post',
      '--status', 'draft',
      '--category', '技术分享',
      '--tag', 'AI',
    ]);
    const imported = fs.readFileSync(path.join(content, 'posts', 'imported-post.md'), 'utf8');
    assert.match(imported, /完整动态样片.*preview-assets.*\.mp4/);
    assert.match(imported, /status: draft/);
    assert.match(imported, /brand_slogan: 让AI成为你的超能力/);
    const importedBody = imported.replace(/^---[\s\S]*?---\s*/, '');
    assert.strictEqual((importedBody.match(/让AI成为你的超能力/g) || []).length, 1);
    assert(!imported.includes('旧版宣传语'));
    assert.match(imported, /\.\.\/preview-assets\/imported-post\/image-hero-[a-f0-9]+\.jpg/);
    assert.match(imported, /## 第一节/);
    const previewFiles = walkFiles(path.join(content, 'preview-assets', 'imported-post'));
    assert.strictEqual(previewFiles.length, 3);
    assert(previewFiles.some(file => file.endsWith('.mp4')));

    // 验证 2026-12-23 固化的 video-cover-reuse-v1（16:9 正式视频封面直转文章封面 + 英文视频封面自动同步）
    const videoCover = path.join(holder, 'video-16x9.jpg');
    const videoCoverEn = path.join(holder, 'video-16x9-en.jpg');
    fs.writeFileSync(videoCover, Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x01, 0xff, 0xd9]));
    fs.writeFileSync(videoCoverEn, Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x02, 0xff, 0xd9]));
    write(path.join(content, 'posts', 'video-reused-post-en.md'), [
      '---',
      'title: Reused Video Cover Test',
      'slug: video-reused-post-en',
      'lang: en',
      'translation_of: video-reused-post',
      'status: draft',
      'cover: ../preview-assets/video-reused-post/old.jpg',
      '---',
      '',
      'English body.',
      '',
    ].join('\n'));
    const reuseManifestPath = path.join(holder, 'video-reuse-manifest.json');
    const reuseManifest = {
      schema: 'hfkj-direct-fusion-article-cover-v1',
      pipeline: 'video-cover-reuse-v1',
      article_id: 'video-reused-post',
      batch_id: 'video-reuse-batch-1',
      status: 'approved',
      publication_approved: true,
      review: { approved_by: 'user', note: '复用已批准 16:9 正式视频封面' },
      checks: {
        same_article: true,
        same_batch: true,
        native_16x9_video_cover_reused: true,
        wechat_center_crop_safe: true,
        source_files_hash_matched: true,
      },
      covers: {
        blog_wide: {
          path: videoCover,
          sha256: fixtureSha(videoCover),
          source_video_cover: videoCover,
          source_video_cover_sha256: fixtureSha(videoCover),
          width: 1920,
          height: 1080,
        },
        blog_wide_en: {
          path: videoCoverEn,
          sha256: fixtureSha(videoCoverEn),
          source_video_cover: videoCoverEn,
          source_video_cover_sha256: fixtureSha(videoCoverEn),
          width: 1920,
          height: 1080,
        },
      },
    };
    write(reuseManifestPath, JSON.stringify(reuseManifest, null, 2));
    const reuseArticleJson = path.join(holder, 'video_reuse_article.json');
    write(reuseArticleJson, JSON.stringify({
      title: '视频封面复用测试',
      digest: '零重复生图直接复用 16:9 正式视频封面',
      date: '2026-12-23',
      cover_pipeline: 'video-cover-reuse-v1',
      cover_article_id: 'video-reused-post',
      cover_batch_id: 'video-reuse-batch-1',
      cover_manifest: reuseManifestPath,
      cover_wide: videoCover,
      specs: {},
      content: [{ type: 'h2', text: '视频转文章' }, { type: 'p', text: '测试正文。' }],
    }, null, 2));
    run(importer, [
      reuseArticleJson,
      '--content-dir', content,
      '--asset-root', assets,
      '--slug', 'video-reused-post',
      '--status', 'draft',
    ]);
    const reusedMd = fs.readFileSync(path.join(content, 'posts', 'video-reused-post.md'), 'utf8');
    assert.match(reusedMd, /cover: \.\.\/preview-assets\/video-reused-post\/cover-[a-f0-9]+\.jpg/);
    const reusedEnMd = fs.readFileSync(path.join(content, 'posts', 'video-reused-post-en.md'), 'utf8');
    assert.match(reusedEnMd, /cover: \.\.\/preview-assets\/video-reused-post-en\/cover-en-[a-f0-9]+\.jpg/);

    console.log('✅ 内容管道回归测试通过：校验、草稿隔离、素材裁剪、幂等、失败回滚、删除、直接融合与视频封面复用导入');
  } finally {
    fs.rmSync(holder, { recursive: true, force: true });
  }
}

main();
