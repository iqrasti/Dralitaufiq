/**
 * The ʿilm page (/ilm): the texts he has taught, science by science.
 *
 * Sources, all checked 2026-12-08:
 * - Telegram: the list the client forwarded (2026-11-29), eleven posts under seven headings. Ten are in
 *   «التراث المسجل لعلماء الصومال» (t.me/Turaasculimo), an archive of recorded lessons by Somali
 *   scholars: each post is a caption over the audio, giving the science, the book, "ويشرحه فضيلة
 *   الشيخ د.علي محمد صالح" and the number of tapes (عدد الأشرطة), which is `tapes` here. These are
 *   not his own channels, so the page says "Listen on Telegram", never "Join". The eleventh is in
 *   «أهم المحاضرات الصومالية» (t.me/Muxaadiromuhiima/768), a post Telegram will not show outside the
 *   app: its title is the client's, as sent, and its link only says "Open on Telegram".
 * - YouTube: the eight KALMAD KOOBAN playlists the client sent with it. `videos` is the count YouTube
 *   shows on the playlist, which takes in a promo or announcement where the series has one.
 * - The seven lesson series of the lectures page (lib/lectures.ts): each links to its own playlist,
 *   counted in lessons as the lectures page counts it.
 *
 * Each source keeps its own unit: recordings on Telegram, videos on a playlist, lessons in a series.
 * Arabic titles are as the sources write them; `en` is the title transliterated (or, where the
 * source gives none, said in English) and `m` a few words on what it means (mockup G, 2026-12-08).
 */
import { SERIES } from './lectures';

export const TG = {
  turaas: { name: 'التراث المسجل لعلماء الصومال', url: 'https://t.me/Turaasculimo' },
  muxaadiro: { name: 'أهم المحاضرات الصومالية', url: 'https://t.me/Muxaadiromuhiima' },
} as const;

export const YT = {
  kalmad: { name: 'KALMAD KOOBAN', url: 'https://www.youtube.com/@KALMADKOOBAN' },
  tawfiiq: { name: 'Tawfiiq Duruus', url: 'https://www.youtube.com/@TawfiiqDuruus' },
} as const;

export type Kind = 'telegram' | 'youtube';

export interface Way {
  kind: Kind;
  href: string;
  /* How much is there, in the source's own unit: "2 recordings", "28 videos", "330 lessons". */
  size?: string;
  /* What the link says, when not the usual words for its kind. */
  label?: string;
}

export interface Text {
  id: string;
  ar: string;
  en: string; /* the title, transliterated */
  m?: string; /* a few words on what it means */
  ways: Way[];
}

export interface Pic {
  file: string;
  fx: number;
  ox: number;
  zs: number;
}

export interface Science {
  id: string;
  en: string;
  ar: string;
  /* A picture of him teaching, one of the lectures page's portraits (public/lecture-portraits/<file>-
     {480,960,1600}.webp, 16:9), framed 4:3 as mockup G framed it on phones: `fx` is where the picture
     sits across (%), `ox` the point it zooms towards (%) and `zs` the zoom. The framing keeps the
     Tawfiiq centre's logo out of the picture; check it again if a file is replaced. */
  pic: Pic;
  texts: Text[];
}

const tg = (post: string, tapes: number, ch: keyof typeof TG = 'turaas'): Way => ({
  kind: 'telegram',
  href: `${TG[ch].url}/${post}`,
  size: tapes ? `${tapes} recording${tapes > 1 ? 's' : ''}` : undefined,
});

const yt = (pl: string, videos: number): Way => ({
  kind: 'youtube',
  href: `https://www.youtube.com/playlist?list=${pl}`,
  size: `${videos} video${videos > 1 ? 's' : ''}`,
});

/* A lesson series of the lectures page: its own playlist, counted in lessons. */
const series = (key: keyof typeof SERIES): Way => {
  const s = SERIES[key];
  return {
    kind: 'youtube',
    href: `https://www.youtube.com/playlist?list=${s.pl}`,
    size: `${s.count} lessons${s.live ? ' so far' : ''}`,
  };
};

export const SCIENCES: Science[] = [
  {
    id: 'quran',
    en: "The Qur'an",
    ar: 'التفسير وعلوم القرآن',
    pic: { file: 'quran-12', fx: 50, ox: 45, zs: 1.3 },
    texts: [
      { id: 'tafsir', ar: 'تفسير القرآن الكريم', en: 'Tafsīr al-Qurʾān al-Karīm', m: "Explaining the Noble Qur'an", ways: [series('quran')] },
      { id: 'jalalayn', ar: 'تفسير الجلالين', en: 'Tafsīr al-Jalālayn', m: 'The tafsīr of the two Jalāls', ways: [series('brief')] },
      { id: 'tibyan', ar: 'التبيان في آداب حملة القرآن', en: 'At-Tibyān fī Ādāb Ḥamalat al-Qurʾān', m: "Clarifying the etiquette of the Qur'an's bearers", ways: [yt('PLpbPDEjELZxg8DcVFA8FHW-q9zmX4R6cw', 28)] },
    ],
  },
  {
    id: 'aqidah',
    en: 'ʿAqīdah',
    ar: 'علم العقيدة',
    pic: { file: 'opening', fx: 50, ox: 30, zs: 1.45 },
    texts: [
      { id: 'tahawiyyah', ar: 'العقيدة الطحاوية', en: 'Al-ʿAqīdah aṭ-Ṭaḥāwiyyah', m: 'The creed of aṭ-Ṭaḥāwī', ways: [tg('63306', 2)] },
      { id: 'haiyyah', ar: 'المنظومة الحائية', en: 'Al-Manẓūmah al-Ḥāʾiyyah', m: 'The poem rhyming in ḥāʾ, by Ibn Abī Dāwūd', ways: [yt('PLpbPDEjELZxj6_pfFXkJm9qmuA2CjrAm7', 7)] },
      { id: 'ubudiyyah', ar: 'العبودية', en: 'Al-ʿUbūdiyyah', m: 'Servanthood to God', ways: [yt('PLpbPDEjELZxgueJsvmKiTVZPlxzjF0hj5', 22)] },
      { id: 'firaq', ar: 'سلسلة محاضرات في الفرق والمذاهب والأديان المعاصرة', en: 'Sects, schools and religions of today', ways: [{ ...tg('768', 0, 'muxaadiro'), label: 'Open on Telegram' }] },
    ],
  },
  {
    id: 'hadith',
    en: 'Ḥadīth',
    ar: 'علم الحديث',
    pic: { file: 'companions', fx: 50, ox: 50, zs: 1.3 },
    texts: [
      { id: 'muharrar', ar: 'المحرر في الحديث', en: 'Al-Muḥarrar fī al-Ḥadīth', m: 'The refined collection of ḥadīth', ways: [tg('63218', 110)] },
      { id: 'riyad', ar: 'رياض الصالحين', en: 'Riyāḍ aṣ-Ṣāliḥīn', m: 'The gardens of the righteous', ways: [series('riyad')] },
      { id: 'bulugh', ar: 'بلوغ المرام', en: 'Bulūgh al-Marām', m: 'Reaching the goal', ways: [series('bulugh')] },
      { id: 'mia', ar: 'مئة حديث للحفظ', en: 'Miʾat Ḥadīth li-l-Ḥifẓ', m: 'A hundred ḥadīth to learn by heart', ways: [yt('PLpbPDEjELZxj_1rrKVOYpbSgqcsP9WIL0', 2)] },
    ],
  },
  {
    id: 'mustalah',
    en: 'The terms of ḥadīth',
    ar: 'علم مصطلح الحديث',
    pic: { file: 'quran-4', fx: 44, ox: 44, zs: 1.3 },
    texts: [
      { id: 'bayquniyyah', ar: 'البيقونية', en: 'Al-Bayqūniyyah', m: 'The poem of al-Bayqūnī', ways: [tg('63242', 1)] },
      { id: 'alfiyyah', ar: 'ألفية السيوطي', en: 'Alfiyyat as-Suyūṭī', m: 'The thousand-line poem of as-Suyūṭī', ways: [tg('63288', 44)] },
    ],
  },
  {
    id: 'jarh',
    en: 'Narrators, weighed',
    ar: 'علم الجرح والتعديل',
    pic: { file: 'brief', fx: 50, ox: 25, zs: 1.5 },
    texts: [
      { id: 'dawabit', ar: 'ضوابط الجرح والتعديل', en: 'Ḍawābiṭ al-Jarḥ wa at-Taʿdīl', m: 'The rules for judging narrators', ways: [tg('63239', 3)] },
    ],
  },
  {
    id: 'fiqh',
    en: 'Fiqh',
    ar: 'الفقه',
    pic: { file: 'quran-10', fx: 50, ox: 20, zs: 1.6 },
    texts: [
      { id: 'shafii', ar: 'الفقه الشافعي', en: 'Fiqh ash-Shāfiʿī', m: 'Fiqh of the Shāfiʿī school', ways: [yt('PLpbPDEjELZxh_rZj6hGOjaI6gDidj9w33', 6)] },
    ],
  },
  {
    id: 'usul',
    en: 'Uṣūl al-Fiqh',
    ar: 'علم أصول الفقه',
    pic: { file: 'quran-8', fx: 50, ox: 30, zs: 1.45 },
    texts: [
      { id: 'usul-min', ar: 'الأصول من علم الأصول', en: 'Al-Uṣūl min ʿIlm al-Uṣūl', m: 'The essentials of uṣūl al-fiqh', ways: [tg('63234', 9)] },
      { id: 'wadih', ar: 'الواضح في أصول الفقه', en: 'Al-Wāḍiḥ fī Uṣūl al-Fiqh', m: 'The clear book of uṣūl al-fiqh, by al-Ashqar', ways: [tg('63085', 9)] },
    ],
  },
  {
    id: 'qawaid',
    en: 'Legal maxims',
    ar: 'علم القواعد الفقهية',
    pic: { file: 'quran-5', fx: 50, ox: 30, zs: 1.45 },
    texts: [
      { id: 'sadi', ar: 'منظومة القواعد الفقهية', en: 'Manẓūmat al-Qawāʿid al-Fiqhiyyah', m: 'The legal maxims in verse, by as-Saʿdī', ways: [tg('63223', 3)] },
      { id: 'fadfariyyah', ar: 'المنظومة الفضفرية', en: 'Al-Manẓūmah al-Faḍfariyyah', ways: [tg('74874', 4)] },
    ],
  },
  {
    id: 'sirah',
    en: 'Sīrah',
    ar: 'السيرة النبوية',
    pic: { file: 'sira-wide', fx: 50, ox: 50, zs: 1.3 },
    texts: [
      { id: 'sira', ar: 'السيرة النبوية', en: 'As-Sīrah an-Nabawiyyah', m: 'The life of the Prophet ﷺ', ways: [series('sira')] },
      { id: 'companions', ar: 'صور من حياة الصحابة', en: 'Ṣuwar min Ḥayāt aṣ-Ṣaḥābah', m: 'Scenes from the lives of the Companions', ways: [series('companions')] },
    ],
  },
  {
    id: 'adab',
    en: 'Manners and remembrance',
    ar: 'الآداب والأذكار',
    pic: { file: 'hisn', fx: 50, ox: 45, zs: 1.3 },
    texts: [
      { id: 'hisn', ar: 'حصن المسلم', en: 'Ḥiṣn al-Muslim', m: 'The fortress of the Muslim', ways: [tg('63294', 3), series('hisn')] },
      { id: 'hilyah', ar: 'حلية طالب العلم', en: 'Ḥilyat Ṭālib al-ʿIlm', m: 'The adornment of the student of knowledge, by Bakr Abū Zayd', ways: [yt('PLpbPDEjELZxh8gJ-1TqbyIzoRjpZTkEhn', 13)] },
    ],
  },
  {
    id: 'arabic',
    en: 'Arabic poetry',
    ar: 'الأدب العربي',
    pic: { file: 'talk-JsRAJ7MiamA', fx: 62, ox: 62, zs: 1.3 },
    texts: [
      { id: 'rundi', ar: 'قصيدة أبي البقاء الرندي في رثاء الأندلس', en: 'Qaṣīdat Abī al-Baqāʾ ar-Rundī', m: 'Ar-Rundī’s lament for al-Andalus', ways: [yt('PLpbPDEjELZxgrt3dE4JytK7uUL5M41JiL', 1)] },
    ],
  },
];

/* After the sciences, under "Also": his answers to questions. */
export const QA: Text = { id: 'qa', ar: 'سؤال وجواب', en: 'Suʾāl wa Jawāb', m: 'Questions and answers, Ramadan 2021', ways: [yt('PLpbPDEjELZxgxs1WlqOCUMrDbimAtld6v', 7)] };

/** What a link says: "Listen on Telegram", "Watch on YouTube". */
export const wayLabel = (k: Kind) => (k === 'telegram' ? 'Listen on Telegram' : 'Watch on YouTube');
