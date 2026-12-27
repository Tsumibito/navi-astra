import { editorialPayload as payloadContent } from './translated-editorial.mjs';

type Post = (typeof payloadContent.entries)[number];

const harbour = 'yahtennaya-marina-eto-i-chem-otlichaetsya-port-ot-mariny-dlya-yaht';
const weather = 'sayty-prognoza-pogody-vash-gid-po-samym-tochnym-meteo-saytam-dlya-morya-i-yahtinga';
const charter = 'kakie-yahtennye-prava-nuzhny-dlya-chartera';
const sailing = 'den-na-yahte-podrobnyy-gayd-dlya-novichkov';
const routes = {
  cruising: [weather, harbour, charter],
  crewed: [sailing, 'yahting-s-det-mi-kak-podgotovit-sya-k-semeynomu-otpusku-na-yahte', harbour],
  rental: [charter, sailing, 'yahting-s-det-mi-kak-podgotovit-sya-k-semeynomu-otpusku-na-yahte'],
  harbour: [harbour, 'shvartovka-lagom-eto-prosto', 'postanovka-yahty-na-yakor-rukovodstvo-dlya-novichkov'],
  basics: [sailing, 'yahtennaya-terminologiya-dlya-chaynikov-77-slov-kotorye-nuzhno-znat-pered-puteshestviem-na-yahte', 'kursy-otnositel-no-vetra-v-yahtinge-rukovodstvo-dlya-nachinayuschih'],
  navigation: ['kompas-na-yahte-kak-polzovatsya-morskim-kompasom-i-dlya-chego-on-nuzhen-yahtsmenam', 'kak-rabotaet-gps-i-rol-elektronnoy-navigatsii-v-mire-yahtinga', 'gps-ais-i-radar-tri-glaza-vashey-yahty-znaete-li-vy-v-chyom-raznitsa'],
  sailing: ['kursy-otnositel-no-vetra-v-yahtinge-rukovodstvo-dlya-nachinayuschih', 'osnovnye-parusnye-manevry-dlya-novichkov-overshtag-i-fordevind-prostymi-slovami', 'kak-rabotaet-parus-na-yahte-klassicheskoe-i-sovremennoe-ob-yasnenie'],
  boatbuilding: ['katamaran-ili-odnokorpusnaya-yahta-chto-vybrat-dlya-vashego-sleduyuschego-puteshestviya', 'vidy-kiley-parusnoy-yahty-kak-razobratsya', 'vidy-parusnyh-yaht---raznovidnosti-i-otlichiya'],
  safety: ['shvartovka-dlya-nachinayuschih-poshagovoe-rukovodstvo', 'postanovka-yahty-na-yakor-rukovodstvo-dlya-novichkov', 'kak-izbezhat-morskoy-bolezni-gayd-dlya-novichkov-v-yahtinge'],
  radio: ['gps-ais-i-radar-tri-glaza-vashey-yahty-znaete-li-vy-v-chyom-raznitsa', 'kak-rabotaet-gps-i-rol-elektronnoy-navigatsii-v-mire-yahtinga', weather],
  meteorology: [weather, 'yahting-i-pogoda-chto-nuzhno-znat-nachinayuschim', 'chto-takoe-katabaticheskiy-veter-i-chem-on-opasen-dlya-yahtsmenov'],
  rigging: ['rabota-s-verevkami-na-yahte-lebedki-i-bloki-dlya-chaynikov', 'kak-rabotaet-parus-na-yahte-klassicheskoe-i-sovremennoe-ob-yasnenie', 'shvartovka-lagom-eto-prosto'],
};

const posts = payloadContent.entries.filter(post => post.kind === 'post');
const byRoute = new Map(posts.map(post => [post.route, post]));
const bySource = new Map(posts.flatMap(post => 'sourceRoute' in post ? [[`${post.locale}:${post.sourceRoute}`, post] as const] : []));

export function recommendedBlogPosts(locale: string, topic: string, first: Post[] = [], extra: string[] = []) {
  const dataLocale = locale === 'ua' ? 'uk' : locale;
  const selected = new Map<string, Post>();
  const slugs = [...extra, ...(routes[topic as keyof typeof routes] ?? routes.basics), ...routes.basics];
  for (const post of [...first, ...slugs.map(slug => byRoute.get(`/${locale}/blog/${slug}/`) ?? bySource.get(`${locale}:/en/blog/${slug}/`)), ...posts]) {
    if (!post || post.locale !== dataLocale || selected.has(post.route)) continue;
    selected.set(post.route, post);
    if (selected.size === 3) break;
  }
  return [...selected.values()];
}
