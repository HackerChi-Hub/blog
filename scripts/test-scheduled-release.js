#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const validator = path.join(root, 'scripts', 'validate-content.js');
const synchronizer = path.join(root, 'scripts', 'sync-obsidian-content.js');
const scheduler = path.join(root, 'scripts', 'blog-scheduled-release.js');

function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function run(script, args, expectedStatus = 0) {
  const result = spawnSync(process.execPath, [script, ...args], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, BLOG_SCHEDULE_NO_NOTIFY: '1' },
  });
  assert.strictEqual(
    result.status,
    expectedStatus,
    `退出码不符 (期望 ${expectedStatus}，实际 ${result.status}): node ${path.basename(script)} ${args.join(' ')}\nSTDOUT:\n${result.stdout}\nSTDERR:\n${result.stderr}`
  );
  return `${result.stdout || ''}${result.stderr || ''}`;
}

function makePackPost(status = 'draft', extraFm = '') {
  return `---
title: 测试配套资料包文章
slug: test-pack
status: ${status}
${extraFm ? `${extraFm}\n` : ''}date: 2026-12-27
updated: 2026-12-27
summary: 配套可复现脚本与论文原档。
categories:
  - 技术分享
tags:
  - 配套资料
cover: ../preview-assets/test-pack/cover.jpg
legacy_paths: []
---

　　这是配套资料包正文，包含 [直接下载资料包（ZIP）](../preview-assets/test-pack/demo-pack.zip)。
`;
}

function main() {
  const holder = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-scheduled-test-'));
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
    write(path.join(content, 'config', 'notices.yml'), 'enabled: false\nitems: []\n');
    write(path.join(content, 'config', 'submenus.yml'), 'enabled: false\nitems: []\n');
    write(
      path.join(content, 'posts', 'live-ref.md'),
      `---\ntitle: 已发文章\nslug: live-ref\nstatus: published\ndate: 2026-12-26\nupdated: 2026-12-26\nsummary: 已有文章。\ncategories:\n  - 技术分享\ncover: ../preview-assets/live-ref/cover.jpg\nlegacy_paths: []\n---\n\n指向未上线定时文 [[test-pack|配套包]]。\n`
    );
    write(path.join(assets, 'live-ref', 'cover.jpg'), 'live-cover');
    write(path.join(content, 'preview-assets', 'live-ref', 'cover.jpg'), 'live-cover');

    // 1. 缺附件时 set scheduled 必须立刻报错并回滚
    write(path.join(content, 'posts', 'test-pack.md'), makePackPost('draft'));
    write(path.join(assets, 'test-pack', 'cover.jpg'), 'pack-cover');
    write(path.join(content, 'preview-assets', 'test-pack', 'cover.jpg'), 'pack-cover');
    // 故意不放 demo-pack.zip
    const failSet = run(
      scheduler,
      ['set', 'test-pack', '--at', '2026-12-28 17:30', '--lead', '25', '--approved', '--content-dir', content],
      1
    );
    assert.match(failSet, /demo-pack\.zip/);
    assert.match(fs.readFileSync(path.join(content, 'posts', 'test-pack.md'), 'utf8'), /status: draft/);

    // 2. 补齐 ZIP 后排期成功，validate 显示 1 篇定时待发，且 sync 严格不泄漏到公开快照
    write(path.join(assets, 'test-pack', 'demo-pack.zip'), 'PK\x03\x04dummyzip');
    write(path.join(content, 'preview-assets', 'test-pack', 'demo-pack.zip'), 'PK\x03\x04dummyzip');
    const okSet = run(
      scheduler,
      ['set', 'test-pack', '--at', '2026-12-28 17:30', '--lead', '25', '--content-dir', content],
      0
    );
    assert.match(okSet, /2026-12-28T17:05:00\+08:00/);
    const valOut = run(validator, ['--content-dir', content], 0);
    assert.match(valOut, /1 篇定时待发/);
    assert.match(valOut, /title_approved: true/);

    run(synchronizer, syncArgs, 0);
    assert(!fs.existsSync(path.join(exportDir, 'posts', 'test-pack.md')), 'scheduled 文章不得进入公开快照');
    assert(!fs.existsSync(path.join(publicAssets, 'test-pack', 'demo-pack.zip')), 'scheduled 附件不得提前公开');
    const liveExported = fs.readFileSync(path.join(exportDir, 'posts', 'live-ref.md'), 'utf8');
    assert(!liveExported.includes('[[test-pack'), '指向 scheduled 文章的双链在上线前须降级为纯文本');

    // 2b. 协作机多机同步回归：远端主力机的 scheduled 文章未在本机建立 preview-assets/<slug> 时不阻断非严格校验，但 --strict-scheduled-assets 仍严格拦阻
    const remoteScheduledPath = path.join(content, 'posts', 'mac-only-scheduled.md');
    write(
      remoteScheduledPath,
      `---\ntitle: 远端主力机排期文章\nslug: mac-only-scheduled\nstatus: scheduled\npublish_at: "2027-01-05T17:30:00+08:00"\npublish_lead_minutes: 25\ntitle_approved: true\ndate: 2026-12-30\nupdated: 2026-12-30\nsummary: 仅主力机有预览素材的排期文章。\ncategories:\n  - 技术分享\ntags:\n  - 测试\ncover: ../preview-assets/mac-only-scheduled/cover.jpg\nlegacy_paths: []\n---\n\n正文引用 ![配图](../preview-assets/mac-only-scheduled/fig.jpg)。\n`
    );
    const strictFail = run(validator, ['--content-dir', content, '--strict-scheduled-assets'], 1);
    assert.match(strictFail, /mac-only-scheduled\/cover\.jpg/);
    if (!(process.platform === 'darwin' && fs.existsSync('/Volumes/BigDisk/通用素材/图片素材/blog-content'))) {
      const multiMachineOut = run(validator, ['--content-dir', content], 0);
      assert.match(multiMachineOut, /mac-only-scheduled\/cover\.jpg/);
      run(synchronizer, syncArgs, 0);
      assert(!fs.existsSync(path.join(exportDir, 'posts', 'mac-only-scheduled.md')), '远端 scheduled 文章不得进入公开快照');
    }
    fs.unlinkSync(remoteScheduledPath);

    // 3. 提前窗之前（17:04）不触发
    const earlyOut = run(scheduler, ['run-due', '--now', '2026-12-28 17:04', '--no-push', '--content-dir', content], 0);
    assert.match(earlyOut, /无到点待生效/);
    assert.match(fs.readFileSync(path.join(content, 'posts', 'test-pack.md'), 'utf8'), /status: scheduled/);

    // 4. 到了提前窗（17:05）但未批准标题 -> 必须拦阻退出码 2，不改状态
    const blockedOut = run(scheduler, ['run-due', '--now', '2026-12-28 17:05', '--no-push', '--content-dir', content], 2);
    assert.match(blockedOut, /拦阻未批准标题/);
    assert.match(fs.readFileSync(path.join(content, 'posts', 'test-pack.md'), 'utf8'), /status: scheduled/);

    // 5. 标记 --approved 后，dry-run 通过且不改盘
    run(
      scheduler,
      ['set', 'test-pack', '--at', '2026-12-28 17:30', '--lead', '25', '--approved', '--content-dir', content],
      0
    );
    const dryOut = run(scheduler, ['run-due', '--now', '2026-12-28 17:05', '--dry-run', '--content-dir', content], 0);
    assert.match(dryOut, /DRY-RUN 校验通过/);
    assert.match(fs.readFileSync(path.join(content, 'posts', 'test-pack.md'), 'utf8'), /status: scheduled/);

    // 6. 到点真翻转（--no-push 模拟）-> 状态变为 published，sync 立即导出文章 + ZIP
    const releaseOut = run(scheduler, ['run-due', '--now', '2026-12-28 17:05', '--no-push', '--content-dir', content], 0);
    assert.match(releaseOut, /翻转为 published：test-pack/);
    const promoted = fs.readFileSync(path.join(content, 'posts', 'test-pack.md'), 'utf8');
    assert.match(promoted, /status: published/);
    assert.match(promoted, /released_from_schedule_at:/);

    run(synchronizer, syncArgs, 0);
    assert(fs.existsSync(path.join(exportDir, 'posts', 'test-pack.md')), '发布后文章必须进入公开快照');
    assert(fs.existsSync(path.join(publicAssets, 'test-pack', 'demo-pack.zip')), '发布后 ZIP 必须进入公开镜像');

    // 7. 2 小时相同告警冷却去重（防每 5 分钟弹窗轰炸）
    const schedMod = require('./blog-scheduled-release.js');
    const notifyStateFile = path.join(holder, 'notify-state.json');
    const t0 = 1_700_000_000_000;
    assert.strictEqual(schedMod.shouldSendThrottledNotification('isolation:a', t0, notifyStateFile, 7200_000), true, '首次告警应弹出');
    assert.strictEqual(schedMod.shouldSendThrottledNotification('isolation:a', t0 + 300_000, notifyStateFile, 7200_000), false, '5 分钟后相同告警须被抑制');
    assert.strictEqual(schedMod.shouldSendThrottledNotification('isolation:b', t0 + 300_000, notifyStateFile, 7200_000), true, '不同告警签名应立即弹出');
    assert.strictEqual(schedMod.shouldSendThrottledNotification('isolation:b', t0 + 7500_001, notifyStateFile, 7200_000), true, '超过 2 小时冷却后应再次弹出');
    schedMod.clearNotificationState(notifyStateFile);
    assert.strictEqual(schedMod.shouldSendThrottledNotification('isolation:b', t0 + 7500_002, notifyStateFile, 7200_000), true, '清空状态后应立即复位弹出');

    // 8. Git 私有库下 set 自动提交排期，且未来未提交的已批准排期文件不会误拦前序到期文章
    const gitBlog = path.join(holder, 'git-blog');
    const gitContent = path.join(holder, 'git-content');
    fs.mkdirSync(gitBlog, { recursive: true });
    fs.mkdirSync(gitContent, { recursive: true });
    const gitExec = (cwd, args) => {
      const r = spawnSync('git', ['-C', cwd, ...args], { encoding: 'utf8' });
      assert.strictEqual(r.status, 0, `git ${args.join(' ')} failed: ${r.stderr}`);
      return r.stdout;
    };
    for (const repo of [gitBlog, gitContent]) {
      gitExec(repo, ['init', '-b', 'main']);
      gitExec(repo, ['config', 'user.email', 'test@hyphentech.top']);
      gitExec(repo, ['config', 'user.name', 'Test']);
    }
    write(path.join(gitBlog, 'README.md'), 'blog');
    gitExec(gitBlog, ['add', '.']);
    gitExec(gitBlog, ['commit', '-m', 'init']);

    write(path.join(gitContent, 'config', 'notices.yml'), 'enabled: false\nitems: []\n');
    write(path.join(gitContent, 'config', 'submenus.yml'), 'enabled: false\nitems: []\n');
    write(path.join(gitContent, 'posts', 'due-post.md'), makePackPost('draft').replace(/slug: test-pack/g, 'slug: due-post').replace(/test-pack/g, 'due-post'));
    write(path.join(gitContent, 'posts', 'future-post.md'), makePackPost('draft').replace(/slug: test-pack/g, 'slug: future-post').replace(/test-pack/g, 'future-post'));
    for (const sl of ['due-post', 'future-post']) {
      write(path.join(gitContent, 'preview-assets', sl, 'cover.jpg'), 'c');
      write(path.join(gitContent, 'preview-assets', sl, 'demo-pack.zip'), 'PK\x03\x04z');
    }
    write(path.join(gitContent, '.gitignore'), 'preview-assets/\n');
    gitExec(gitContent, ['add', '.']);
    gitExec(gitContent, ['commit', '-m', 'init']);

    // set 应自动提交 due-post.md 保持工作区干净
    run(
      scheduler,
      ['set', 'due-post', '--at', '2026-12-28 17:30', '--lead', '25', '--approved', '--content-dir', gitContent],
      0
    );
    assert.strictEqual(gitExec(gitContent, ['status', '--porcelain']).trim(), '', 'set 排期后私有库应自动提交保持干净');

    // 再用 --no-commit 模拟 future-post 处于未提交的已批准排期态 -> checkGitIsolation 仍放行 due-post
    run(
      scheduler,
      ['set', 'future-post', '--at', '2026-12-30 17:30', '--lead', '25', '--approved', '--no-commit', '--content-dir', gitContent],
      0
    );
    assert.match(gitExec(gitContent, ['status', '--porcelain']), /posts\/future-post\.md/);
    const isoOk = schedMod.checkGitIsolation(gitBlog, gitContent, ['posts/due-post.md']);
    assert.strictEqual(isoOk.length, 0, `未来已批准排期文件不应误拦前序到期文章：${isoOk.join('; ')}`);

    // 但若有未提交的普通草稿改动或已发布文章被修改，checkGitIsolation 仍必须拦截
    write(path.join(gitContent, 'posts', 'unrelated.md'), '---\ntitle: 脏草稿\nslug: unrelated\nstatus: draft\n---\n未完');
    const isoBlocked = schedMod.checkGitIsolation(gitBlog, gitContent, ['posts/due-post.md']);
    assert.strictEqual(isoBlocked.length, 1, '无关未提交草稿仍应被安全隔离拦截');

    console.log('✅ 官网定时生效（scheduled -> published）全套 8 项回归测试全部通过');
  } finally {
    fs.rmSync(holder, { recursive: true, force: true });
  }
}

main();
