// Page "/" : envoie vers /fr/ ou /en/ selon la langue du navigateur.
// Sur Netlify, la redirection est faite côté serveur (netlify.toml) ; ce script sert ailleurs.
const script = "var l=(navigator.language||'').toLowerCase().indexOf('fr')===0?'fr':'en';location.replace('/'+l+'/');";

export default function RootPage() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p><a href="/fr/" style={{ color: '#D4AF37' }}>Français</a> · <a href="/en/" style={{ color: '#D4AF37' }}>English</a></p>
    </main>
  );
}
