import { useState } from 'react';
import BlogNavigation from './BlogNavigation';
import SEO from './SEO';
import { makeT } from '../lib/blog-i18n.cjs';
import {
  BUSINESS_EMAIL,
  workWithMeHref,
  guidesHref,
  communityHref,
} from '../lib/community.cjs';

export default function WorkWithMePage({ lang = 'zh-CN' }) {
  const t = makeT(lang);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(BUSINESS_EMAIL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }).catch(() => {});
    }
  };

  const highlights = [
    t('中英双语全网分发矩阵'),
    t('4K60 精工可视化与真机实验室'),
    t('两款三平台自研桌面旗舰'),
    t('高意向技术买家与决策受众'),
  ];

  return (
    <>
      <SEO
        title={t('合作与服务｜商务评测与企业私有 AI 部署顾问')}
        description={t('黑粉科技（HyphenTech）官方商务合作与顾问入口：软硬件与 AI 产品中英多平台深度实测、企业与工作室本地私有 AI 部署及工作站硬件选型顾问。')}
        url={workWithMeHref(lang)}
        lang={lang}
      />
      <main className="labnote-page tea-page work-page">
        <div className="labnote-shell">
          <BlogNavigation
            lang={lang}
            alternates={{ 'zh-CN': workWithMeHref('zh-CN'), en: workWithMeHref('en') }}
          />

          <header className="tea-hero work-hero">
            <div className="tea-hero__copy">
              <div className="labnote-eyebrow">{t('真机数据说话 · 中英双语交付 · 企业数据零出域')}</div>
              <h1>{t('合作与服务')}<span aria-hidden="true"> /</span></h1>
              <p>{t('不做照念通稿的硬广，也不建低价水群。只接两类我能拿真机实测和自研工程能力兜底的合作。')}</p>
              <div className="work-cta-row">
                <a className="tea-button" href={`mailto:${BUSINESS_EMAIL}`}>
                  {t('发送合作邮件')}：{BUSINESS_EMAIL}
                </a>
                <button
                  type="button"
                  className="work-copy-btn"
                  onClick={handleCopyEmail}
                >
                  {copied ? `✓ ${t('邮箱已复制')}` : t('复制商务邮箱')}
                </button>
              </div>
            </div>

            <aside className="tea-notice">
              <span className="tea-kicker">{t('来信与沟通边界')}</span>
              <strong>{t('把需求、场景与时间窗口写清，通常 24–48 小时内回复。')}</strong>
              <ol>
                <li>{t('商单评测：产品名称、核心技术卖点、期望排期与多平台范围。')}</li>
                <li>{t('私有部署 / 选型顾问：团队规模、业务场景（文档/语音/代码/Agent）、预算区间。')}</li>
                <li>{t('免打扰说明：自制软件个人版永久免费，本邮箱不提供 1 对 1 免费远程排错。')}</li>
              </ol>
              <small>{t('日常安装与报错请先查免费问题手册或在黑粉茶馆公开留言。')}</small>
            </aside>
          </header>

          <div className="tea-topics">
            {highlights.map((label, index) => (
              <div key={label}>
                <span aria-hidden="true">0{index + 1}</span>
                <strong>{label}</strong>
              </div>
            ))}
          </div>

          <section className="guide-grid work-grid" aria-label={t('合作与服务')}>
            <article className="guide-group work-card">
              <span className="tea-kicker">{t('01 / 品牌与产品技术合作')}</span>
              <h2>{t('软硬件与 AI 产品深度实测商单')}</h2>
              <p>{t('适合迷你主机 / GPU 工作站 / 存储与外设硬件、大模型 API / 云算力平台、AI 开发工具与生产力软件。用真实跑分、功耗内存边界与 4K60 原创机制动画把产品讲透。')}</p>
              <ul className="work-points">
                <li>{t('全端一鱼多吃交付：支持 B站 + 抖音 + 微信视频号 + YouTube（繁中主号 & 英文频道 @HyphenTechEN）+ 微信公众号长文 + 双语官网永久 SEO 收录组合定制。')}</li>
                <li>{t('客观红线：所有上镜性能、价格与限制条件均基于本机实测与一手证据，不隐瞒客观硬件门槛，确保长尾口碑与高转化信任度。')}</li>
              </ul>
            </article>

            <article className="guide-group work-card">
              <span className="tea-kicker">{t('02 / 企业与高预算个人付费顾问')}</span>
              <h2>{t('企业 / 工作室私有 AI 部署与硬件选型顾问')}</h2>
              <p>{t('适合对数据保密有硬要求的研发团队、律所、财务/医疗/内容工作室，以及准备采购数万元工作站或 Mac Studio 集群、不想踩错显存与带宽大坑的买家。')}</p>
              <ul className="work-points">
                <li>{t('高确定性硬件配置与模型选型：按真实并发、上下文长度与量化精度匹配最优整机方案（Apple Silicon / 多卡 RTX / 大内存 UMA 迷你工作站），省下数万元无效溢价。')}</li>
                <li>{t('内网私有化工作流落地：基于 LocalBrain / HyphenBox 架构经验，协助搭建离线大模型推理、内网统一 API 路由、本地语音转写配音与 MCP 自动化工具链。')}</li>
              </ul>
            </article>
          </section>

          <section className="guide-reader work-stack">
            <span className="tea-kicker">LAB &amp; STACK</span>
            <h2>{t('主力实测环境与工程基建')}</h2>
            <ul className="work-stack__list">
              <li>{t('Apple Silicon 统一内存主力：MacBook Pro M5 Pro (64GB UMA) · MLX / llama.cpp 深度调优')}</li>
              <li>{t('x86 独显与跨平台环境：Intel i9-14900HX / 32GB / RTX 4070 + Linux 隔离沙箱与树莓派常驻节点')}</li>
              <li>{t('自研软件与可视化管线：HyphenBox & LocalBrain 三平台发行链 + 原生 4K60 Skia 代码动画引擎')}</li>
            </ul>
          </section>

          <aside className="community-entry work-contact-bar">
            <div>
              <span className="tea-kicker">{t('商务合作联系邮箱')}</span>
              <strong>{BUSINESS_EMAIL}</strong>
              <p>
                {t('免费排错求助请先前往：')}{' '}
                <a href={guidesHref(lang)}>{t('打开问题手册')}</a>
                {' · '}
                <a href={communityHref(lang)}>{t('黑粉茶馆')}</a>
              </p>
            </div>
            <div className="community-entry__actions">
              <a href={`mailto:${BUSINESS_EMAIL}`}>{t('发送合作邮件')} →</a>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
