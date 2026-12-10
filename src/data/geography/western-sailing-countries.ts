import type { GeoPhotoId } from './saronic-photos';
import type { WorldGuideId } from './world-sailing';

const t = (ru: string, ua: string, en: string): [string, string, string] => [ru, ua, en];

export const sailingCountries = {
  italy: {
    name: t('Италия', 'Італія', 'Italy'),
    title: t('Яхтенные регионы Италии', 'Яхтові регіони Італії', 'Sailing regions of Italy'),
    lead: t(
      'Сравните архипелаги Сардинии и Сицилии, острова Тирренского моря и северную Адриатику. Где стартовать и чем будет отличаться неделя на яхте.',
      'Порівняйте архіпелаги Сардинії й Сицилії, острови Тірренського моря та північну Адріатику. Де стартувати й чим відрізнятиметься тиждень на яхті.',
      'Compare the islands of Sardinia and Sicily, the Tyrrhenian coast and the northern Adriatic. See where to start and how a week aboard would differ.',
    ),
    cover: 'maddalena-cala-gavetta',
    guides: ['liguria', 'tuscany', 'lazio', 'northern-sardinia', 'gulf-of-naples', 'amalfi-cilento', 'sicily'],
    areas: [
      [t('Лигурия и Тоскана', 'Лігурія й Тоскана', 'Liguria and Tuscany'), t(
        'Для городов Лигурии сравните Геную, Лаванью и Ла-Специю. Если цель — Эльба, смотрите базы на тосканском берегу напротив острова.',
        'Для міст Лігурії порівняйте Геную, Лаванью й Ла-Спецію. Якщо мета — Ельба, дивіться бази на тосканському березі навпроти острова.',
        'Compare Genoa, Lavagna and La Spezia for the Ligurian towns. If Elba is the main destination, look at Tuscan bases opposite the island.',
      )],
      [t('Кампания и Понцианские острова', 'Кампанія й Понціанські острови', 'Campania and the Pontine Islands'), t(
        'Прочида подходит как ориентир для недели в Неаполитанском заливе, Салерно — для побережья Амальфи. Понцу и Вентотене планируйте отдельно с учётом открытых переходов.',
        'Прочида — орієнтир для тижня в Неаполітанській затоці, Салерно — для узбережжя Амальфі. Понцу й Вентотене плануйте окремо з огляду на відкриті переходи.',
        'Look at Procida for a week in the Bay of Naples and Salerno for the Amalfi coast. Plan Ponza and Ventotene separately, allowing for open-water passages.',
      )],
      [t('Сицилия и северная Адриатика', 'Сицилія й північна Адріатика', 'Sicily and the northern Adriatic'), t(
        'На севере Сицилии стартуют в сторону Липари и Салины, с запада — к Эгадским островам. На севере Адриатики отдельно уточняйте, предназначена ли лодка для побережья или каналов лагуны.',
        'На півночі Сицилії стартують у напрямку Ліпарі й Саліни, із заходу — до Егадських островів. На півночі Адріатики окремо уточнюйте, чи призначений човен для узбережжя або каналів лагуни.',
        'Northern Sicily gives access to Lipari and Salina, while western bases serve the Egadi Islands. In the northern Adriatic, check whether the boat is intended for the coast or lagoon canals.',
      )],
    ],
  },
  france: {
    name: t('Франция', 'Франція', 'France'),
    title: t('Яхтенные регионы Франции', 'Яхтові регіони Франції', 'Sailing regions of France'),
    lead: t(
      'Корсика, Прованс и Лазурный Берег, Атлантика и Ла-Манш. Выберите район по типу переходов, погоде и тому, где хотите проводить время на берегу.',
      'Корсика, Прованс і Лазуровий Берег, Атлантика й Ла-Манш. Оберіть район за типом переходів, погодою й тим, де хочете проводити час на березі.',
      'Corsica, Provence and the Riviera, the Atlantic and the Channel. Choose a cruising area by its passages, weather and time you want to spend ashore.',
    ),
    cover: 'bonifacio-citadel-harbour',
    guides: ['southern-corsica', 'la-rochelle-charente-islands'],
    areas: [
      [t('Прованс и Лазурный Берег', 'Прованс і Лазуровий Берег', 'Provence and the French Riviera'), t(
        'Марсель и Ла-Сьота — ориентиры для Каланок, Йер — для Поркероля и Пор-Кро, Канны — для Леринских островов. У парков заранее уточняйте правила доступа и стоянки.',
        'Марсель і Ла-Сьота — орієнтири для Каланок, Єр — для Поркероля й Пор-Кро, Канни — для Лерінських островів. У парках заздалегідь уточнюйте правила доступу й стоянки.',
        'Look at Marseille and La Ciotat for the Calanques, Hyères for Porquerolles and Port-Cros, and Cannes for the Lérins Islands. Check access and mooring rules for protected areas in advance.',
      )],
      [t('Ла-Рошель и южная Бретань', 'Ла-Рошель і південна Бретань', 'La Rochelle and southern Brittany'), t(
        'Выход из Ла-Рошели позволяет собрать неделю вокруг Ре, Экс и Олерона. Для Бель-Иля, Груа и Морбиана сравните базы в районе Киберона и Лорьяна. Время заходов планируйте по приливам и условиям порта.',
        'З Ла-Рошелі можна спланувати тиждень навколо Ре, Екса й Олерона. Для Бель-Іля, Груа й Морбіана порівняйте бази в районі Кіберона й Лор’яна. Час заходів плануйте за припливами й умовами порту.',
        'La Rochelle is a starting point for Ré, Aix and Oléron. For Belle-Île, Groix and the Gulf of Morbihan, compare bases around Quiberon and Lorient. Time arrivals around tides and harbour access.',
      )],
      [t('Ируаз и Ла-Манш', 'Іруаз і Ла-Манш', 'The Iroise Sea and the Channel'), t(
        'У Бреста и Камаре условия выхода отличаются от переходов из Сен-Мало и Шербура. Сверяйте приливные течения, допустимое время входа в гавань и запасной порт для каждого участка.',
        'Біля Бреста й Камаре умови виходу відрізняються від переходів із Сен-Мало й Шербура. Для кожної ділянки звіряйте припливні течії, допустимий час входу в гавань і запасний порт.',
        'Departure conditions around Brest and Camaret differ from passages out of Saint-Malo or Cherbourg. Check tidal streams, harbour access windows and a fallback port for each leg.',
      )],
    ],
  },
} satisfies Record<string, {
  name: ReturnType<typeof t>;
  title: ReturnType<typeof t>;
  lead: ReturnType<typeof t>;
  cover: GeoPhotoId;
  guides: WorldGuideId[];
  areas: [ReturnType<typeof t>, ReturnType<typeof t>][];
}>;

export type SailingCountryId = keyof typeof sailingCountries;
