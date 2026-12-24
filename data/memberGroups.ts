export type Biography = {
  biography: string[];
  education: string[];
  career: string[];
};

export type Member = {
  id: string;
  nameEn?: string;
  nameKr?: string;
  role?: string;
  photo?: string;
  info: { label: string; value: string }[];
  biography?: Biography;
};

export const studentGroups = [
  { key: "doctoral", title: { ko: "박사과정", en: "Ph.D. Students" } },
  { key: "masters", title: { ko: "석사과정", en: "Master’s Students" } },
  { key: "undergraduate", title: { ko: "학사과정", en: "Undergraduate Students" } },
] as const;

export type StudentGroup = (typeof studentGroups)[number]["key"];
