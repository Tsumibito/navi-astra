// Public author 11. Keep Studio's routes, portrait and article relationships.
const bios = {
  ru: ['Алексей Бурлаков','Яхтенный инструктор','С начала 2010-х Алексей ходит под парусом. С конца того же десятилетия обучал шкиперов на воде. Особенно хорошо знает атлантическое и средиземноморское побережья Франции.',
    'Кандидат экономических наук, доцент. Около 20 лет преподавал в вузах, разрабатывал учебные программы и исследовал качество высшего образования. Автор научных статей и соавтор нескольких монографий.',
    'В материалах Navi.training Алексей разбирает манёвры в порту, выбор стоянки и работу экипажа. Сейчас он пишет книгу «Теория швартовки».',
    'морских миль','яхтенных походов','лет преподавания в вузах','языка работы с экипажами','Языки работы — русский, украинский и английский.'],
  ua: ['Олексій Бурлаков','Яхтовий інструктор','Олексій ходить під вітрилами з початку 2010-х років. Наприкінці того ж десятиліття почав навчати шкіперів на воді. Особливо добре знає атлантичне й середземноморське узбережжя Франції.',
    'Кандидат економічних наук, доцент. Близько 20 років викладав у закладах вищої освіти, розробляв навчальні програми й досліджував якість вищої освіти. Автор наукових статей і співавтор кількох монографій.',
    'У матеріалах Navi.training Олексій розбирає маневри в порту, вибір стоянки та роботу екіпажу. Зараз пише книжку «Теорія швартування».',
    'морських миль','яхтових походів','років викладання у вишах','мови роботи з екіпажами','Працює з екіпажами українською, англійською та російською.'],
  fr: ['Oleksii Burlakov','Instructeur de voile','Oleksii navigue depuis le début des années 2010. Il a commencé à former des skippers à bord à la fin de cette décennie. Il connaît particulièrement bien les côtes françaises de l’Atlantique et de la Méditerranée.',
    'Titulaire du diplôme ukrainien de candidat en sciences économiques et du titre universitaire de dotsent, il a enseigné pendant près de vingt ans dans le supérieur. Il a conçu des programmes de formation et étudié la qualité de l’enseignement supérieur. Il a publié des articles scientifiques et coécrit plusieurs monographies.',
    'Pour Navi.training, il explique les manœuvres au port, le choix des escales et la répartition des tâches à bord. Il prépare un livre sur la théorie de l’amarrage.',
    'milles nautiques','croisières','ans d’enseignement supérieur','langues à bord','Il travaille avec les équipages en anglais, en ukrainien et en russe.'],
  de: ['Alex Burlakov','Segellehrer','Alex segelt seit Anfang der 2010er-Jahre. Ende des Jahrzehnts begann er, Skipper an Bord auszubilden. Besonders gut kennt er die französische Atlantik- und Mittelmeerküste.',
    'Alex trägt den ukrainischen Grad eines Kandidaten der Wirtschaftswissenschaften und den akademischen Titel Dozent. Rund 20 Jahre lehrte er an Hochschulen, entwickelte Lehrprogramme und forschte zur Qualität der Hochschullehre. Er schrieb Fachartikel und wirkte an mehreren Monografien mit.',
    'Für Navi.training erklärt er Hafenmanöver, die Wahl eines Liegeplatzes und die Aufgabenverteilung an Bord. Derzeit schreibt er ein Buch über die Theorie des Anlegens.',
    'Seemeilen','Segeltörns','Jahre Hochschullehre','Sprachen an Bord','Mit seinen Crews arbeitet er auf Englisch, Ukrainisch und Russisch.'],
  en: ['Alex Burlakov','Sailing instructor','Alex started sailing in the early 2010s and began training skippers on board towards the end of that decade. He knows the Atlantic and Mediterranean coasts of France particularly well.',
    'Alex holds a Ukrainian Candidate of Sciences degree in economics and the academic title of associate professor. He spent about 20 years teaching at university, designing courses and researching quality in higher education. He has written research papers and co-authored several monographs.',
    'For Navi.training he writes about harbour manoeuvres, choosing a berth and coordinating a crew. He is working on a book about the theory of mooring.',
    'nautical miles','sailing trips','years in higher education teaching','languages on board','He works with crews in English, Ukrainian and Russian.'],
};
export const personId = 'https://navi.training/#oleksii-burlakov';
export function skipperProfile(author) {
  if (String(author.id) !== '11') return author;
  const [name,position,summary,education,book,miles,trips,years,languages,crew] = bios[author.route.split('/')[1]];
  return {...author,name,position,summary,paragraphs:[education,book,crew],
    stats:[['≈30 000',miles],['≈180',trips],['≈20',years],['3',languages]],
    links:[{service:'linkedin',url:'https://www.linkedin.com/in/oleksii-burlakov-france/'},
      {service:'facebook',url:'https://www.facebook.com/alex.tsumibito'},
      {service:'website',url:'https://seaventure.club/'+({ru:'ru/authors/aleksey-burlakov',ua:'authors/oleksii-burlakov'}[author.route.split('/')[1]] || author.route.split('/')[1]+'/authors/oleksii-burlakov')+'/'}]};
}
