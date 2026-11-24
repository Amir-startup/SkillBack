export type MentorSkill = {
  name: string;
  level: string;
  detail: string;
  format: string;
};

export type MentorReview = {
  author: string;
  initials: string;
  lesson: string;
  rating: string;
  good: string;
  improve: string;
};

export type Mentor = {
  slug: string;
  name: string;
  initials: string;
  role: string;
  city: string;
  tz: string;
  verified: boolean;
  rating: number;
  lessons: number;
  taken: number;
  punctual: number;
  match: number;
  tone: string;
  bio: string;
  teaches: MentorSkill[];
  teachTags: string[];
  learns: string[];
  learnTags: string[];
  slots: string[];
  reviews: MentorReview[];
};

export type GroupSession = {
  id: string;
  dateLabel: string;
  time: string;
  duration: number;
  title: string;
  host: string;
  hostSlug: string;
  seats: number;
  cost: number;
};

export const categories = [
  "Барлық дағдылар",
  "Дизайн",
  "Бағдарламалау",
  "Тілдер",
  "Музыка",
  "Аспаздық",
  "Спорт",
  "Бизнес",
  "Қолөнер",
];

export const mentors: Mentor[] = [
  {
    slug: "aliya",
    name: "Әлия Қ.",
    initials: "ӘҚ",
    role: "UI-дизайнер",
    city: "Алматы",
    tz: "UTC+5",
    verified: true,
    rating: 4.9,
    lessons: 38,
    taken: 22,
    punctual: 96,
    match: 94,
    tone: "#d9e7ff",
    bio: "Алты жыл интерфейстермен жұмыс істеймін. Тірі макеттер арқылы түсіндіргенді ұнатамын: сіз менің экранымды қарап отырмайсыз, өз экраныңызды бірден жинайсыз. Орнына кестелер мен аналитиканы түсіндіріп беретін адамды іздеймін.",
    teaches: [
      {
        name: "Figma",
        level: "Жоғары деңгей",
        detail: "Компоненттер, Auto Layout, дизайн-жүйелер.",
        format: "1:1 және топ",
      },
      {
        name: "UI-дизайн",
        level: "Жоғары деңгей",
        detail: "Тор, типографика, сіздің экрандарыңызды талдау.",
        format: "1:1",
      },
      {
        name: "Прототиптер",
        level: "Орта деңгей",
        detail: "Пайдаланушылармен сынақ жасауға арналған басуға болатын макеттер.",
        format: "топ",
      },
    ],
    teachTags: ["Figma", "UI-дизайн"],
    learns: ["Excel · нөлден", "Деректер аналитикасы · бастапқы деңгей"],
    learnTags: ["Excel", "Аналитика"],
    slots: ["Бс 19:00", "Жм 17:00", "Сб 11:00"],
    reviews: [
      {
        author: "Дәнияр С.",
        initials: "ДС",
        lesson: "Auto Layout сабағы",
        rating: "5 / 5",
        good: "Ұзақ теориясыз, тауар карточкасын бірден бірге жинадық.",
        improve: "Бекітуге үй тапсырмасы болса, дұрыс болар еді.",
      },
      {
        author: "Мария Ж.",
        initials: "МЖ",
        lesson: "UI-экрандарды талдау",
        rating: "5 / 5",
        good: "Макетім туралы ашық айтып, нақты түзетулер тізімін берді.",
        improve: "Сабақ бір сағатқа әрең сыйды, қосымша уақыт қалдырған жөн.",
      },
    ],
  },
  {
    slug: "daniyar",
    name: "Дәнияр С.",
    initials: "ДС",
    role: "Музыкант",
    city: "Астана",
    tz: "UTC+5",
    verified: true,
    rating: 4.8,
    lessons: 21,
    taken: 9,
    punctual: 94,
    match: 88,
    tone: "#fde7c7",
    bio: "Гитараны әнмен бірге үйретемін: алғашқы аккордтан бастап, ыңғайлы ырғаққа дейін. Сабақ қысқа, қолыңызда аспап болса жеткілікті. Орнына кесте мен Python негіздерін қосқым келеді.",
    teaches: [
      {
        name: "Гитара",
        level: "Орта деңгей",
        detail: "Аккордтар, ырғақ, алғашқы әндер.",
        format: "1:1",
      },
      {
        name: "Сольфеджио",
        level: "Бастапқы деңгей",
        detail: "Есту және қарапайым нота.",
        format: "топ",
      },
    ],
    teachTags: ["Гитара", "Сольфеджио"],
    learns: ["Python · бастапқы", "Excel · формулалар"],
    learnTags: ["Python", "Excel"],
    slots: ["Сс 20:00", "Жм 18:30", "Жс 12:00"],
    reviews: [
      {
        author: "Тимур Н.",
        initials: "ТН",
        lesson: "Алғашқы аккордтар",
        rating: "5 / 5",
        good: "Қорықпай бірден ойнауға қойды, сабақ жеңіл өтті.",
        improve: "Әннің мәтінін алдын ала жіберсе, тіпті жақсы.",
      },
    ],
  },
  {
    slug: "maria",
    name: "Мария Ж.",
    initials: "МЖ",
    role: "Ағылшын тілі мұғалімі",
    city: "Алматы",
    tz: "UTC+5",
    verified: true,
    rating: 5,
    lessons: 12,
    taken: 7,
    punctual: 100,
    match: 81,
    tone: "#e5f6d4",
    bio: "Сөйлесу клубын тірі әңгіме сияқты өткіземін: грамматика ережесін жаттамай, ойды қалай жеткізуге болатынын бірге іздейміз. Аналитика мен фотоға қызығамын.",
    teaches: [
      {
        name: "Ағылшын тілі",
        level: "Орта деңгей",
        detail: "Еркін сөйлесу, жұмыс хаттары, күнделікті тақырып.",
        format: "1:1 және топ",
      },
      {
        name: "IELTS",
        level: "Жоғары деңгей",
        detail: "Speaking бөліміне дайындық.",
        format: "1:1",
      },
    ],
    teachTags: ["Ағылшын тілі", "IELTS"],
    learns: ["Аналитика · бастапқы", "Фотография · негіздер"],
    learnTags: ["Аналитика", "Фотография"],
    slots: ["Дс 18:30", "Ср 19:00", "Жм 18:30"],
    reviews: [
      {
        author: "Әлия Қ.",
        initials: "ӘҚ",
        lesson: "Сөйлесу клубы",
        rating: "5 / 5",
        good: "Тоқтап қалмай сөйлей бастадым, қателерді жұмсақ түзеді.",
        improve: "Жаңа сөздерді бір бетке жинап жіберсе ыңғайлы.",
      },
    ],
  },
];

export const sessions: GroupSession[] = [
  {
    id: "figma-auto",
    dateLabel: "Бс, 19 қараша",
    time: "19:00",
    duration: 60,
    title: "Figma-дағы Auto Layout негіздері",
    host: "Әлия Қ.",
    hostSlug: "aliya",
    seats: 6,
    cost: 1,
  },
  {
    id: "english-club",
    dateLabel: "Жм, 20 қараша",
    time: "18:30",
    duration: 45,
    title: "Ағылшынша еркін сөйлесу клубы",
    host: "Мария Ж.",
    hostSlug: "maria",
    seats: 3,
    cost: 1,
  },
  {
    id: "first-chords",
    dateLabel: "Сб, 21 қараша",
    time: "12:00",
    duration: 60,
    title: "60 минутта алғашқы аккордтар",
    host: "Дәнияр С.",
    hostSlug: "daniyar",
    seats: 8,
    cost: 1,
  },
];

export const lessonPoints = [
  {
    title: "Ыңғайлы уақытты өзің таңдайсың",
    text: "Уақыт белдеуің автоматты түрде ескеріледі.",
  },
  {
    title: "Экранды бөлісу және жазба",
    text: "Сабақты кейін қайта көріп, қайталауға болады.",
  },
  {
    title: "Сабақтан кейін кері байланыс",
    text: "Екі жақ та: не жақсы болды, нені жақсартуға болады.",
  },
];

export const steps = [
  {
    n: "1",
    title: "Екі тізім құр",
    text: "Нені үйрете алатыныңды және нені меңгергің келетінін жаз. Деңгейіңді және ыңғайлы уақытты көрсет.",
  },
  {
    n: "2",
    title: "Жұбыңды тап",
    text: "Skillback тізімдері айна сияқты сәйкес келетін адамдарды таңдап, кездесу уақытын ұсынады.",
  },
  {
    n: "3",
    title: "Үйреніп, пікір бөлісіңдер",
    text: "Сабақтан кейін екеуі де кері байланыс қалдырады: не жақсы болды, нені жақсартуға болады. Атауы осыдан шыққан.",
  },
];

export function mentorBySlug(slug: string) {
  return mentors.find((mentor) => mentor.slug === slug);
}

export function isMirrorMatch(mentor: Mentor) {
  const userTeaches = ["excel", "аналитика"];
  const userLearns = ["figma", "ui", "дизайн"];
  const teachesHit = mentor.learnTags.some((tag) =>
    userTeaches.some((item) => tag.toLowerCase().includes(item)),
  );
  const learnsHit = mentor.teachTags.some((tag) =>
    userLearns.some((item) => tag.toLowerCase().includes(item)),
  );
  return teachesHit && learnsHit;
}
