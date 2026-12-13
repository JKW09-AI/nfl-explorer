import { Oswald, Barlow } from 'next/font/google';
import Link from 'next/link';
import '../globals.css';
import { getDict, otherLang, formatDate } from '@/lib/i18n';
import { searchIndex, meta } from '@/lib/data';
import { LANGS, SITE_URL } from '@/config/site';
import { TopNav, TabBar, LangSwitch } from '@/components/Nav';
import Search from '@/components/Search';
import SWRegister from '@/components/SWRegister';

const oswald = Oswald({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-oswald', display: 'swap' });
const barlow = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-barlow', display: 'swap' });

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map(lang => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${t.siteName} — ${t.tagline}`, template: `%s · ${t.siteName}` },
    description: t.tagline,
    manifest: '/manifest.webmanifest',
    icons: { icon: '/icon.svg', apple: '/icons/icon-192.png' },
    appleWebApp: { capable: true, title: t.siteName, statusBarStyle: 'black-translucent' },
    alternates: { languages: { fr: '/fr/', en: '/en/' } },
  };
}

export const viewport = {
  themeColor: '#06091A',
  width: 'device-width',
  initialScale: 1,
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const other = otherLang(lang);
  return (
    <html lang={lang} className={`${oswald.variable} ${barlow.variable}`}>
      <body>
        <header className="header">
          <div className="header-row">
            <Link href={`/${lang}/`} className="logo">{t.siteName}</Link>
            <Search items={searchIndex(lang)} labels={t.search} />
            <LangSwitch lang={lang} other={other} label={t.switchLang} short={t.switchLangShort} />
          </div>
          <TopNav lang={lang} labels={t.nav} />
        </header>
        <main className="container">
          {children}
          <footer className="footer">
            <p>{t.footer.independent} {t.live.updated} {formatDate(meta.updatedAt.slice(0, 10), lang)}. {t.live.source}</p>
          </footer>
        </main>
        <TabBar lang={lang} labels={t.nav} />
        <SWRegister />
      </body>
    </html>
  );
}
