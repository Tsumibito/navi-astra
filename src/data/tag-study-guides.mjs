import frenchOverlays from './i18n/tag-guides-fr.json' with { type: 'json' };
import germanOverlays from './i18n/tag-guides-de.json' with { type: 'json' };

/** @typedef {{ posts: string[], next: string, ru: [string, string, string], ua: [string, string, string], en: [string, string, string], fr: [string, string, string], de: [string, string, string] }} TagStudyGuide */

/** @type {Record<string, Omit<TagStudyGuide, 'fr' | 'de'>>} */
const baseTagStudyGuides = {
  'sailing-theory': {
    posts: [
      'kursy-otnositel-no-vetra-v-yahtinge-rukovodstvo-dlya-nachinayuschih',
      'istinnyy-i-vympel-nyy-veter-v-chem-razlichie-rukovodstvo-dlya-nachinayuschih-yahtsmenov',
      'kak-rabotaet-parus-na-yahte-klassicheskoe-i-sovremennoe-ob-yasnenie',
      'kompas-na-yahte-kak-polzovatsya-morskim-kompasom-i-dlya-chego-on-nuzhen-yahtsmenam',
      'kak-rabotaet-gps-i-rol-elektronnoy-navigatsii-v-mire-yahtinga',
      'yahting-i-pogoda-chto-nuzhno-znat-nachinayuschim',
    ],
    next: 'sailing-training',
    ru: ['Теория яхтинга: ветер, паруса и навигация', 'Начните с курсов относительно ветра, затем разберите работу паруса. Для планирования перехода пригодятся основы навигации по компасу и GPS и умение читать прогноз.', 'Как выбрать обучение яхтингу'],
    ua: ['Теорія яхтингу: вітер, вітрила й навігація', 'Почніть із курсів відносно вітру, а тоді розберіться, як працює вітрило. Для планування переходу знадобляться основи навігації за компасом і GPS та вміння читати прогноз.', 'Як обрати навчання яхтингу'],
    en: ['Sailing Theory: Wind, Sails and Navigation', 'Start with points of sail and apparent wind, then learn how a sail works. Use the compass, GPS and weather guides to prepare for your first passage.', 'How to learn to sail'],
  },
  'sailing-training': {
    posts: [
      'chto-takoe-yahting',
      'den-na-yahte-podrobnyy-gayd-dlya-novichkov',
      'osnovnye-parusnye-manevry-dlya-novichkov-overshtag-i-fordevind-prostymi-slovami',
      'shvartovka-dlya-nachinayuschih-poshagovoe-rukovodstvo',
      'vidy-yahtennyh-prav-i-shkiperskih-sertifikatov-kak-pravilno-vybrat-kurs-obucheniya',
      'kakie-yahtennye-prava-nuzhny-dlya-chartera',
    ],
    next: 'sailing-theory',
    ru: ['Обучение яхтингу: от первого выхода до прав шкипера', 'Посмотрите, как проходит первый день на яхте. Затем разберите повороты и швартовку, чтобы отработать их с инструктором. Если цель — самостоятельный чартер, начните с требований к документам и опыту.', 'Теория паруса и навигации'],
    ua: ['Навчання яхтингу: від першого виходу до прав шкіпера', 'Дізнайтеся, як проходить перший день на яхті. Далі розберіть повороти й швартування, щоб відпрацювати їх з інструктором. Для самостійного чартеру спершу перевірте вимоги до документів і досвіду.', 'Теорія вітрил і навігації'],
    en: ['Learn to Sail: First Days, Manoeuvres and Skipper Qualifications', 'See what to expect on your first day aboard and what to practise with an instructor. If your goal is bareboat charter, check which qualifications and experience operators ask for before choosing a course.', 'Sailing theory and navigation'],
  },
};

/** @type {Record<string, TagStudyGuide>} */
export const tagStudyGuides = Object.fromEntries(Object.entries(baseTagStudyGuides).map(([slug, guide]) => [
  slug,
  { ...guide, fr: frenchOverlays.tagStudyGuides[slug].fr, de: germanOverlays.tagStudyGuides[slug].de },
]));
