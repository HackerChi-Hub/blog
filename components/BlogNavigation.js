import Link from 'next/link';
import LangToggle from './LangToggle';
import { makeT } from '../lib/blog-i18n.cjs';
import { homeHref } from '../lib/site-lang.cjs';
import { communityHref, workWithMeHref } from '../lib/community.cjs';

/** 列表和文章沿用首页导航语言；跨页入口指回首页对应区块。 */
export default function BlogNavigation({ lang = 'zh-CN', alternates }) {
  const t = makeT(lang);
  const home = homeHref(lang);
  const links = [
    ['#lab', t('AI 实验台::nav')],
    ['#products', t('自制软件::nav')],
    ['#resources', t('资源雷达::nav')],
    ['#all-content', t('实测文章::nav')],
    ['#media', t('我的频道::nav')],
  ];
  return (
    <nav className="home-nav blog-nav" aria-label={t('主导航')}>
      <Link className="home-brand" href={home}>
        <img src="/png/logo-icon-traced.png?v=2" alt="" width="34" height="34" />
        <span>{t('黑粉科技')}</span>
      </Link>
      <div className="home-nav__links">
        {links.map(([anchor, label]) => <Link key={anchor} href={`${home}${anchor}`}>{label}</Link>)}
        <a className="home-nav__community" href={communityHref(lang)}>{t('黑粉茶馆::nav')}</a>
        <a className="home-nav__work" href={workWithMeHref(lang)}>{t('合作与服务::nav')}</a>
      </div>
      <details className="home-mobile-menu">
        <summary>{t('目录')}</summary>
        <div onClick={(event) => {
          if (event.target.closest('a')) event.currentTarget.parentElement.open = false;
        }}>
          {links.map(([anchor, label]) => <Link key={anchor} href={`${home}${anchor}`}>{label}</Link>)}
          <a href={communityHref(lang)}>{t('黑粉茶馆::nav')}</a>
          <a href={workWithMeHref(lang)}>{t('合作与服务::nav')}</a>
        </div>
      </details>
      {alternates && <div className="home-nav__meta"><LangToggle lang={lang} alternates={alternates} /></div>}
    </nav>
  );
}
