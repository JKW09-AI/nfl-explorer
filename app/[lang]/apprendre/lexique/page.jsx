import { getDict } from '@/lib/i18n';
import { glossary } from '@/lib/data';
import GlossaryList from '@/components/GlossaryList';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).glossary.title };
}

export default async function Glossary({ params }) {
  const { lang } = await params;
  const g = getDict(lang).glossary;
  const terms = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  const labels = { search: g.search, cats: g.cats, otherLang: g.otherLang };
  return (
    <>
      <h1>{g.title}</h1>
      <p className="muted">{g.count(terms.length)}</p>
      <GlossaryList terms={terms} lang={lang} labels={labels} />
    </>
  );
}
