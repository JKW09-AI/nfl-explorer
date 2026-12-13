import { getDict } from '@/lib/i18n';
import { quizPools } from '@/lib/quizgen';
import QuizByLevel from '@/components/QuizByLevel';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).play.title };
}

export default async function Play({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.play;
  const levels = ['beginner', 'intermediate', 'expert'].map(key => ({ key, label: t.learn.levels[key], text: p.levelText[key] }));
  const labels = Object.fromEntries(Object.entries(p).filter(([, v]) => typeof v !== 'function' && typeof v !== 'object' || Array.isArray(v)));
  return (
    <>
      <h1>{p.title}</h1>
      <p className="muted">{p.intro}</p>
      <QuizByLevel pools={quizPools(lang)} levels={levels} labels={labels} />
    </>
  );
}
