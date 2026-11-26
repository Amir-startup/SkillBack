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

export const mentors: Mentor[] = [];

export const sessions: GroupSession[] = [];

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

export function isMirrorMatch(
  mentor: Mentor,
  userTeaches: string[] = [],
  userLearns: string[] = []
) {
  if (userTeaches.length === 0 || userLearns.length === 0) return false;
  const teachesHit = mentor.learnTags.some((tag) =>
    userTeaches.some((item) => tag.toLowerCase().includes(item.toLowerCase())),
  );
  const learnsHit = mentor.teachTags.some((tag) =>
    userLearns.some((item) => tag.toLowerCase().includes(item.toLowerCase())),
  );
  return teachesHit && learnsHit;
}
