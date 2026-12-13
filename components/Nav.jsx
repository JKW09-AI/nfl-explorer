'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconHome, IconBook, IconShield, IconCalendar, IconTrophy } from './Icons';

const TABS = [
  { key: 'home', path: '', Icon: IconHome },
  { key: 'learn', path: 'apprendre/', Icon: IconBook },
  { key: 'teams', path: 'equipes/', Icon: IconShield },
  { key: 'season', path: 'saison/', Icon: IconCalendar },
  { key: 'play', path: 'jouer/', Icon: IconTrophy },
];

function isActive(pathname, lang, path) {
  const base = `/${lang}/`;
  if (!path) return pathname === base || pathname === `/${lang}`;
  return pathname.startsWith(base + path);
}

export function TopNav({ lang, labels }) {
  const pathname = usePathname() || '';
  return (
    <nav className="topnav" aria-label="Navigation principale">
      {TABS.map(({ key, path }) => (
        <Link key={key} href={`/${lang}/${path}`} aria-current={isActive(pathname, lang, path) ? 'page' : undefined}>
          {labels[key]}
        </Link>
      ))}
    </nav>
  );
}

export function TabBar({ lang, labels }) {
  const pathname = usePathname() || '';
  return (
    <nav className="tabbar" aria-label="Navigation">
      {TABS.map(({ key, path, Icon }) => (
        <Link key={key} href={`/${lang}/${path}`} aria-current={isActive(pathname, lang, path) ? 'page' : undefined}>
          <Icon />
          <span>{labels[key]}</span>
        </Link>
      ))}
    </nav>
  );
}

export function LangSwitch({ lang, other, label, short }) {
  const pathname = usePathname() || `/${lang}/`;
  const target = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`);
  return (
    <a className="lang-switch" href={target} hrefLang={other} lang={other} aria-label={label}>
      {short}
    </a>
  );
}
