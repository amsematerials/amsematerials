import type { Member, StudentGroup } from "./memberGroups";
import * as profiles from "./members";

// IDs, names, photos and display order come from members.ts.
export const professor: Member = {
  ...profiles.professor,
  info: [
    { label: "Birthplace", value: "Jinhae-gu, Changwon-si" },
    { label: "Favorite Pastime", value: "Electric Guitar" },
    { label: "High School", value: "Haeundae High School, Busan" },
    {
      label: "Research field",
      value: "Advanced Materials (High-Entropy Alloys and Composites) and Mechanics and Strength of Materials",
    },
  ],
  biography: {
    biography: [
      "2010 · Researcher, Defense Business Division, Hankuk Carbon",
      "2013 · Researcher, Defense Technology Research Institute, Poongsan",
      "2017 · Researcher, French National Centre for Scientific Research (CNRS), France",
      "2024 · Designated Assistant Professor, Nagoya University, Japan",
    ],
    education: [],
    career: [
      "2024 - Present · Assistant Professor, Department of Mechanical Engineering, Changwon National University",
      "2025 - Present · Research Specialist in Material Life Prediction and Damage, Republic of Korea Army Maintenance Depot",
      "2025 - Present · Court-appointed Technical Advisor",
      "2026 - Present · Editorial Board Member, Korean Society of Manufacturing Process Engineers (KSMPE)",
      "2026 - Present · Director, Hybrid Demonstration Center, National Research Laboratory",
    ],
  },
};

const englishDetails: Partial<
  Record<string, Pick<Member, "role" | "info" | "nameKr">>
> = {
  "staff-sungwoo": {
    role: "Ph.D., Research Institute of DNA+",
    info: [
      { label: "Birthplace", value: "Changwon-si" },
      { label: "High School", value: "Gyeongsang High School, Changwon" },
      { label: "Favorite Pastime", value: "-" },
      { label: "Research field", value: "Machine Tools" },
    ],
  },

  "staff-dongwoo": {
    role: "",
    info: [
      { label: "Birthplace", value: "-" },
      { label: "High School", value: "-" },
      { label: "Favorite Pastime", value: "-" },
      { label: "Research field", value: "-" },
    ],
  },

  "staff-anbarasan": {
    nameKr: "ராதாகிருஷ்ணன் அன்பரசன்",
    role: "Senior Researcher",
    info: [
      { label: "Birthplace", value: "India" },
      { label: "High School", value: "India" },
      { label: "Favorite Pastime", value: "-" },
      { label: "Research field", value: "Molecular Dynamics (MD)" },
    ],
  },

  "stu-kihyun-yoon": {
    role: "Integrated M.S. - Ph.D. Student (2nd Year)",
    info: [
      { label: "Birthplace", value: "Masanhoewon-gu, Changwon-si" },
      { label: "High School", value: "Masan Jungang High School" },
      { label: "Favorite Pastime", value: "Weight Training" },
      { label: "Research field", value: "Fiber-Reinforced Composites" },
    ],
  },

  "stu-taemin-kim": {
    role: "Integrated M.S. - Ph.D. Student (1st Year)",
    info: [
      { label: "Birthplace", value: "Jinhae-gu, Changwon-si" },
      { label: "High School", value: "Jinhae High School" },
      { label: "Favorite Pastime", value: "Listening to Music" },
      { label: "Research field", value: "Fatigue and Fracture Mechanics" },
    ],
  },

  "stu-chanui-park": {
    role: "Integrated M.S. - Ph.D. Student (1st Year)",
    info: [
      { label: "Birthplace", value: "Jinhae-gu, Changwon-si" },
      { label: "High School", value: "Jinhae High School" },
      { label: "Favorite Pastime", value: "Music, Traveling" },
      { label: "Research field", value: "Molecular Dynamics (MD)" },
    ],
  },

  "stu-jeongwon-hur": {
    role: "M.S. Student (2nd Year)",
    info: [
      { label: "Birthplace", value: "Masanhoewon-gu, Changwon-si" },
      { label: "High School", value: "Masan Yongma High School" },
      { label: "Favorite Pastime", value: "Swimming" },
      { label: "Research field", value: "Metal Matrix Composites (MMCs)" },
    ],
  },

  "stu-minheon-chu": {
    role: "M.S. Student (1st Year)",
    info: [
      { label: "Birthplace", value: "Uichang-gu, Changwon-si" },
      { label: "High School", value: "Changwon Daesan High School" },
      { label: "Favorite Pastime", value: "Acoustic Guitar" },
      { label: "Research field", value: "Molecular Dynamics (MD)" },
    ],
  },

  "jiseong-oh": {
    role: "Senior Undergraduate Student",
    info: [
      { label: "Birthplace", value: "Uichang-gu, Changwon-si" },
      { label: "High School", value: "Changwon Technical High School" },
      { label: "Favorite Pastime", value: "Singing, Baseball" },
      { label: "Research field", value: "Metal Matrix Composites (MMCs)" },
    ],
  },

  "sangwon-park": {
    role: "Junior Undergraduate Student",
    info: [
      { label: "Birthplace", value: "Saha-gu, Busan" },
      { label: "High School", value: "Konkuk High School, Busan" },
      { label: "Favorite Pastime", value: "Swimming" },
      { label: "Research field", value: "Fiber-Reinforced Composites" },
    ],
  },

  "stu-joohan-jo": {
    role: "",
    info: [
      { label: "Birthplace", value: "Seongsan-gu, Changwon-si" },
      { label: "High School", value: "Changwon Namsan High School" },
      {
        label: "Favorite Pastime",
        value:
          "Walking, Cultural Heritage Exploration, Traveling, Cycling, Design, Regulations, Formula 1, Piano, and Discovering Indie Artists",
      },
      {
        label: "Research field",
        value: "Composite Materials (Carbon Fiber and Basalt Fiber)",
      },
    ],
  },
};

function localize(member: Member): Member {
  return { ...member, ...englishDetails[member.id] };
}

export const staff = profiles.staff.map(localize);

export const students: Record<StudentGroup, Member[]> = {
  doctoral: profiles.students.doctoral.map(localize),
  masters: profiles.students.masters.map(localize),
  undergraduate: profiles.students.undergraduate.map(localize),
};

export const alumni = profiles.alumni.map(localize);