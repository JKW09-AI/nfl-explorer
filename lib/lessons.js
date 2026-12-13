// Parcours « Je découvre » : le contenu est dans data/lessons.json (contrôlé par check-data).
import LESSONS from '@/data/lessons.json';

export { LESSONS };
export const lessonSlugs = LESSONS.fr.map(l => l.slug);
export const getLesson = (lang, slug) => LESSONS[lang].find(l => l.slug === slug);
