import { getDict } from '@/lib/i18n';
import { quiz } from '@/lib/data';
import Quiz from '@/components/Quiz';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).play.title };
}

export default async function Play({ params }) {
  const { lang } = await params;
  const p = getDict(lang).play;
  return (
    <>
      <h1>{p.title}</h1>
      <Quiz questions={quiz[lang]} labels={p} />
    </>
  );
}
