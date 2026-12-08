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
 *   app: its title is the client's, as sent. The list numbers ʿAqīdah and Ḥadīth from ٢; their ١ was
 *   not sent and is not guessed at.
 * - YouTube: the eight KALMAD KOOBAN playlists the client sent with it. `videos` is the count YouTube
 *   shows on the playlist, which takes in a promo or announcement where the series has one.
 * - The lesson series of the lectures page (lib/lectures.ts), which keep their own counts there.
 *
 * Arabic titles are as the sources write them. Authors are named only where the source names them.
 */
import { SERIES } from './lectures';

export const TG = {
  turaas: { name: 'التراث المسجل لعلماء الصومال', url: 'https://t.me/Turaasculimo' },
  muxaadiro: { name: 'أهم المحاضرات الصومالية', url: 'https://t.me/Muxaadiromuhiima' },
} as const;

export const YT = {
  kalmad: { name: 'KALMAD KOOBAN', url: 'https://www.youtube.com/@KALMADKOOBAN' },
  tawfiiq: { name: 'Tawfiiq Duruus', url: 'https://www.youtube.com/@TawfiiqDuruus', note: 'the Tawfiiq Islamic Centre, Oslo' },
} as const;

export type Kind = 'telegram' | 'youtube' | 'lectures';

export interface Way {
  kind: Kind;
  href: string;
  /* What the link says about the size: "2 recordings", "28 videos", "330 lessons". */
  size?: string;
  /* Where it is, under the link. */
  where?: string;
  /* What the link says, when not the usual words for its kind. */
  label?: string;
}

export interface Text {
  id: string;
  ar: string;
  en: string; /* the title, transliterated */
  gloss?: string; /* what the title means, or what the text is, in plain English */
  by?: string; /* the author, only where the source names him */
  ways: Way[];
}

export interface Science {
  id: string;
  en: string;
  ar: string;
  /* One line for someone new to it: what this science is about. */
  about: string;
  /* A picture of him teaching it, from the lectures page's checked portraits (public/lecture-portraits). */
  pic?: string;
  texts: Text[];
}

const tg = (post: string, tapes: number, ch: keyof typeof TG = 'turaas'): Way => ({
  kind: 'telegram',
  href: `https://t.me/${ch === 'turaas' ? 'Turaasculimo' : 'Muxaadiromuhiima'}/${post}`,
  size: tapes ? `${tapes} recording${tapes > 1 ? 's' : ''}` : undefined,
  where: TG[ch].name,
});

const yt = (pl: string, videos: number, ch: keyof typeof YT = 'kalmad'): Way => ({
  kind: 'youtube',
  href: `https://www.youtube.com/playlist?list=${pl}`,
  size: `${videos} video${videos > 1 ? 's' : ''}`,
  where: YT[ch].name,
});

/* A series of the lectures page: its own place there, where every lesson is listed. */
const room = (key: keyof typeof SERIES): Way => {
  const s = SERIES[key];
  return { kind: 'lectures', href: `/lectures#s-${key}`, size: s.live ? 'Still being taught' : `${s.count} lessons` };
};

export const SCIENCES: Science[] = [
  {
    id: 'quran',
    en: "The Qur'an",
    ar: 'التفسير وعلوم القرآن',
    about: "The meaning of the Qur'an, verse by verse, and the manners of those who carry it.",
    pic: 'quran',
    texts: [
      { id: 'tafsir', ar: 'تفسير القرآن الكريم', en: "The whole Qur'an, explained", gloss: 'From al-Fātiḥah to an-Nās, sūrah by sūrah', ways: [room('quran')] },
      { id: 'jalalayn', ar: 'تفسير الجلالين', en: 'Tafsīr al-Jalālayn', gloss: "The whole Qur'an in brief", ways: [room('brief')] },
      {
        id: 'tibyan',
        ar: 'التبيان في آداب حملة القرآن',
        en: 'At-Tibyān fī Ādāb Ḥamalat al-Qurʾān',
        gloss: "The manners of those who carry the Qur'an",
        ways: [yt('PLpbPDEjELZxg8DcVFA8FHW-q9zmX4R6cw', 28)],
      },
    ],
  },
  {
    id: 'aqidah',
    en: 'ʿAqīdah',
    ar: 'علم العقيدة',
    about: 'What a Muslim believes: about God, His messengers, the unseen and the Last Day.',
    texts: [
      { id: 'tahawiyyah', ar: 'العقيدة الطحاوية', en: 'Al-ʿAqīdah aṭ-Ṭaḥāwiyyah', gloss: 'The creed of aṭ-Ṭaḥāwī', ways: [tg('63306', 2)] },
      {
        id: 'haiyyah',
        ar: 'المنظومة الحائية',
        en: 'Al-Manẓūmah al-Ḥāʾiyyah',
        gloss: 'A poem of the creed, rhyming in ḥāʾ',
        by: 'Ibn Abī Dāwūd',
        ways: [yt('PLpbPDEjELZxj6_pfFXkJm9qmuA2CjrAm7', 7)],
      },
      { id: 'ubudiyyah', ar: 'العبودية', en: 'Al-ʿUbūdiyyah', gloss: 'On worship, and being a servant of God', ways: [yt('PLpbPDEjELZxgueJsvmKiTVZPlxzjF0hj5', 22)] },
      {
        id: 'firaq',
        ar: 'سلسلة محاضرات في الفرق والمذاهب والأديان المعاصرة',
        en: 'Sects, schools and religions of today',
        gloss: 'A series of lectures',
        /* What the post holds cannot be seen outside the app, so the link only opens it. */
        ways: [{ ...tg('768', 0, 'muxaadiro'), label: 'Open on Telegram' }],
      },
    ],
  },
  {
    id: 'hadith',
    en: 'Ḥadīth',
    ar: 'علم الحديث',
    about: 'The sayings and practice of the Prophet ﷺ, and what they teach.',
    pic: 'riyad',
    texts: [
      { id: 'muharrar', ar: 'المحرر في الحديث', en: 'Al-Muḥarrar fī al-Ḥadīth', gloss: 'The ḥadīth of the rulings, edited and checked', ways: [tg('63218', 110)] },
      { id: 'riyad', ar: 'رياض الصالحين', en: 'Riyāḍ aṣ-Ṣāliḥīn', gloss: 'The gardens of the righteous', ways: [room('riyad')] },
      { id: 'bulugh', ar: 'بلوغ المرام', en: 'Bulūgh al-Marām', gloss: 'Attaining the goal: the ḥadīth behind the rulings of fiqh', ways: [room('bulugh')] },
      { id: 'mia', ar: 'مئة حديث للحفظ', en: 'A hundred ḥadīth', gloss: 'To learn by heart', ways: [yt('PLpbPDEjELZxj_1rrKVOYpbSgqcsP9WIL0', 2)] },
    ],
  },
  {
    id: 'mustalah',
    en: 'The terms of ḥadīth',
    ar: 'علم مصطلح الحديث',
    about: 'How scholars judge a ḥadīth: its chain, its wording, and the names for each kind.',
    texts: [
      { id: 'bayquniyyah', ar: 'البيقونية', en: 'Al-Bayqūniyyah', gloss: 'A short poem of the terms', ways: [tg('63242', 1)] },
      { id: 'alfiyyah', ar: 'ألفية السيوطي', en: 'Alfiyyat as-Suyūṭī', gloss: 'A thousand lines on the science', by: 'as-Suyūṭī', ways: [tg('63288', 44)] },
    ],
  },
  {
    id: 'jarh',
    en: 'Narrators, weighed',
    ar: 'علم الجرح والتعديل',
    about: 'Al-jarḥ wa at-taʿdīl: how the men and women who passed on a ḥadīth are found reliable or not.',
    texts: [{ id: 'dawabit', ar: 'ضوابط الجرح والتعديل', en: 'Ḍawābiṭ al-Jarḥ wa at-Taʿdīl', gloss: 'The rules of the science', ways: [tg('63239', 3)] }],
  },
  {
    id: 'fiqh',
    en: 'Fiqh',
    ar: 'الفقه',
    about: 'The rulings of daily worship and life: prayer, fasting, trade, the family.',
    texts: [{ id: 'shafii', ar: 'الفقه الشافعي', en: 'Fiqh ash-Shāfiʿī', gloss: 'The law as the Shāfiʿī school teaches it', ways: [yt('PLpbPDEjELZxh_rZj6hGOjaI6gDidj9w33', 6)] }],
  },
  {
    id: 'usul',
    en: 'Uṣūl al-Fiqh',
    ar: 'علم أصول الفقه',
    about: "The method behind the law: how rulings are drawn from the Qur'an and the Sunnah.",
    texts: [
      { id: 'usul-min', ar: 'الأصول من علم الأصول', en: 'Al-Uṣūl min ʿIlm al-Uṣūl', gloss: 'The essentials of the science', ways: [tg('63234', 9)] },
      { id: 'wadih', ar: 'الواضح في أصول الفقه', en: 'Al-Wāḍiḥ fī Uṣūl al-Fiqh', gloss: 'The science made plain', by: 'al-Ashqar', ways: [tg('63085', 9)] },
    ],
  },
  {
    id: 'qawaid',
    en: 'Legal maxims',
    ar: 'علم القواعد الفقهية',
    about: 'Al-qawāʿid al-fiqhiyyah: the short principles that hold many rulings together.',
    texts: [
      { id: 'sadi', ar: 'منظومة القواعد الفقهية', en: 'Manẓūmat al-Qawāʿid al-Fiqhiyyah', gloss: 'The maxims in verse', by: 'as-Saʿdī', ways: [tg('63223', 3)] },
      { id: 'fadfariyyah', ar: 'المنظومة الفضفرية', en: 'Al-Manẓūmah al-Faḍfariyyah', gloss: 'A poem of the maxims', ways: [tg('74874', 4)] },
    ],
  },
  {
    id: 'sirah',
    en: 'Sīrah',
    ar: 'السيرة النبوية',
    about: 'The life of the Prophet ﷺ, and of the Companions who stood with him.',
    pic: 'sira',
    texts: [
      { id: 'sira', ar: 'السيرة النبوية', en: "The Prophet's life", ways: [room('sira')] },
      { id: 'companions', ar: 'صور من حياة الصحابة', en: 'Lives of the Companions', gloss: 'One Companion at a time', ways: [room('companions')] },
    ],
  },
  {
    id: 'adab',
    en: 'Manners and remembrance',
    ar: 'الآداب والأذكار',
    about: 'The words of remembrance for each moment of the day, and the manners of a student of knowledge.',
    pic: 'hisn',
    texts: [
      { id: 'hisn', ar: 'حصن المسلم', en: 'Ḥiṣn al-Muslim', gloss: 'The fortress of the Muslim: the daily words of remembrance', ways: [tg('63294', 3), room('hisn')] },
      {
        id: 'hilyah',
        ar: 'حلية طالب العلم',
        en: 'Ḥilyat Ṭālib al-ʿIlm',
        gloss: 'The adornment of the student of knowledge',
        by: 'Bakr Abū Zayd',
        ways: [yt('PLpbPDEjELZxh8gJ-1TqbyIzoRjpZTkEhn', 13)],
      },
    ],
  },
  {
    id: 'arabic',
    en: 'Arabic poetry',
    ar: 'الأدب العربي',
    about: 'The great poems of the language, read and explained.',
    texts: [
      {
        id: 'rundi',
        ar: 'قصيدة أبي البقاء الرندي في رثاء الأندلس',
        en: 'The lament for al-Andalus',
        gloss: 'The poem of Abū al-Baqāʾ ar-Rundī',
        ways: [yt('PLpbPDEjELZxgrt3dE4JytK7uUL5M41JiL', 1)],
      },
    ],
  },
];

/* After the sciences: his answers to questions. */
export const QA: Text = {
  id: 'qa',
  ar: 'سؤال وجواب',
  en: 'Questions and answers',
  gloss: 'Ramadan 2021',
  ways: [yt('PLpbPDEjELZxgxs1WlqOCUMrDbimAtld6v', 7)],
};

export const textCount = SCIENCES.reduce((n, s) => n + s.texts.length, 0);

/** What a link says: "Listen on Telegram", "Watch on YouTube", "Every lesson". */
export const wayLabel = (k: Kind) => (k === 'telegram' ? 'Listen on Telegram' : k === 'youtube' ? 'Watch on YouTube' : 'Every lesson');
