import { getDict } from '@/lib/i18n';
import { LESSONS } from '@/lib/lessons';
import LessonPath from '@/components/LessonPath';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const d = getDict(lang).discover;
  return { title: d.title, description: d.intro };
}

export default async function Discover({ params }) {
  const { lang } = await params;
  const d = getDict(lang).discover;
  const lessons = LESSONS[lang].map(l => ({ slug: l.slug, title: l.title }));
  const labels = { progress: d.progress, start: d.start, resume: d.resume, minutes: d.minutes, done: d.done };
  return (
    <>
      <h1>{d.title}</h1>
      <p className="muted">{d.intro}</p>
      <LessonPath lang={lang} lessons={lessons} labels={labels} />
    </>
  );
}
