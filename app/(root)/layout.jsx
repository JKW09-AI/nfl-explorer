import { SITE_NAME } from '@/config/site';

export const metadata = { title: SITE_NAME };

export default function RootRedirectLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ background: '#06091A', color: '#DCE4F2', fontFamily: 'system-ui, sans-serif' }}>{children}</body>
    </html>
  );
}
