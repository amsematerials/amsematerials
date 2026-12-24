import type { Member, StudentGroup } from "./memberGroups";

export const professor: Member = {
  id: "prof-sungmin-yoon",
  nameEn: "Sungmin Yoon",
  nameKr: "윤성민",
  role: "Professor, Ph.D (Nagoya University, Japan)",
  photo: "/members/sungmin_yoon.jpg",
  info: [
    { label: "Birthplace", value: "창원특례시 진해구" },
    { label: "Favorite Pastime", value: "일렉기타" },
    { label: "High School", value: "부산해운대고" },
    {
      label: "Research field",
      value: "첨단소재 (고엔트로피 합금 및 복합재료) 및 재료 강도학",
    },
  ],
  // TODO: 검증된 소개, 학력, 경력을 항목별로 입력하세요.
  biography: {
    biography: [
      "2010 · 한국카본 방산사업부 연구원",
      "2013 · 풍산방산기술연구소 연구원",
      "2017 · 프랑스 국립과학연구센터 연구원",
      "2024 · 일본 나고야대학교 특임 조교수",
    ],
    education: [],
    career: [
       "2024 - 현재 · 국립창원대학교 기계공학부 조교수",
       "2025 - 현재 · 육군 정비창 재료수명예측/손상분야 전문연구원",
       "2025 - 현재 · 법원 전문심리위원",
       "2026 - 현재 · 한국기계가공학회 편집위원",
       "2026 - 현재 · 국가연구소 하이브리드실증센터 센터장",
    ],
  },
};

export const staff: Member[] = [
  {
    id: "staff-sungwoo",
    nameEn: "Sungwoo Shin",
    nameKr: "신성우",
    role:
      "Research Institute of DNA+, Ph.D",
    photo: "/members/sungwoo_shin.jpg",
    info: [
      { label: "Birthplace", value: "창원특례시" },
      { label: "High School", value: "창원시 경상고등학교" },
      { label: "Favorite Pastime", value: "-" },
      { label: "Research field", value: "공작기계" },
    ],
  },
  // TODO: 확인된 영문 이름, 소속·학위, 사진과 연구 분야를 입력하세요.
  {
    id: "staff-dongwoo",
    nameEn: "Dongwoo Lee",
    nameKr: "이동우",
    role: "",
    photo: "/members/default.jpg", // Suggested photo: /members/dongwoo.jpg
    info: [
      { label: "Birthplace", value: "-" },
      { label: "High School", value: "-" },
      { label: "Favorite Pastime", value: "-" },
      { label: "Research field", value: "-" },
    ],
  },
  {
    id: "staff-anbarasan",
    nameEn: "Radhakrishnan Anbarasan",
    nameKr: "라다크리슈난 안바라산",
    role: "선임연구원",
    photo: "/members/radhakrishnan_anbarasan.jpg", // Suggested photo: /members/staff-vacant.jpg
    info: [
      { label: "Birthplace", value: "인도" },
      { label: "High School", value: "인도" },
      { label: "Favorite Pastime", value: "-" },
      { label: "Research field", value: "분자동역학" },
    ],
  },
];

// 배열 순서대로 화면에 표시됩니다. 새 구성원은 고유한 id를 사용하세요.
export const students: Record<StudentGroup, Member[]> = {
  doctoral: [
    {
      id: "stu-kihyun-yoon",
      nameEn: "Kihyun Yoon",
      nameKr: "윤기현",
      role: "석·박사 통합과정 2년차",
      photo: "/members/kihyun_yoon.jpg",
      info: [
        { label: "Birthplace", value: "창원특례시 마산회원구" },
        { label: "High School", value: "마산 중앙고등학교" },
        { label: "Favorite Pastime", value: "웨이트 트레이닝" },
        { label: "Research field", value: "섬유기지복합재료" },
      ],
    },
    {
      id: "stu-taemin-kim",
      nameEn: "Taemin Kim",
      nameKr: "김태민",
      role: "석·박사 통합과정 1년차",
      photo: "/members/taemin_kim.jpg",
      info: [
        { label: "Birthplace", value: "창원특례시 진해구" },
        { label: "High School", value: "진해고등학교" },
        { label: "Favorite Pastime", value: "음악청취" },
        { label: "Research field", value: "피로·파괴 역학" },
      ],
    },
    {
      id: "stu-chanui-park",
      nameEn: "Chanui Park",
      nameKr: "박찬의",
      role: "석·박사 통합과정 1년차",
      photo: "/members/chanui_park.jpg",
      info: [
        { label: "Birthplace", value: "창원특례시 진해구" },
        { label: "High School", value: "진해고등학교" },
        { label: "Favorite Pastime", value: "음악, 여행" },
        {
          label: "Research field",
          value: "분자동역학",
        },
      ],
    },
  ],
  masters: [
    {
      id: "stu-jeongwon-hur",
      nameEn: "Jeongwon Hur",
      nameKr: "허정원",
      role: "석사과정 2년차",
      photo: "/members/jeongwon_hur.jpg",
      info: [
        { label: "Birthplace", value: "창원특례시 마산회원구" },
        { label: "High School", value: "마산 용마고등학교" },
        { label: "Favorite Pastime", value: "수영" },
        { label: "Research field", value: "금속기지복합재" },
      ],
    },
    {
      id: "stu-minheon-chu",
      nameEn: "Minheon Chu",
      nameKr: "추민헌",
      role: "석사과정 1년차",
      photo: "/members/minheon_chu.jpg",
      info: [
        { label: "Birthplace", value: "창원특례시 의창구" },
        { label: "High School", value: "창원 대산고등학교" },
        { label: "Favorite Pastime", value: "어쿠스틱 기타" },
        { label: "Research field", value: "분자동역학" },
      ],
    },
  ],
  undergraduate: [
    // TODO: 영문 이름과 프로필 확인 후 사진 경로와 함께 입력하세요.
    {
      id: "jiseong-oh",
      nameEn: "Jiseong Oh",
      nameKr: "오지성",
      role: "학부 4학년",
      photo: "/members/jiseong_oh.jpg", // Suggested photo: /members/jisung-oh.jpg
      info: [
        { label: "Birthplace", value: "창원특례시 의창구" },
        { label: "High School", value: "창원 공업고등학교" },
        { label: "Favorite Pastime", value: "보컬, 야구" },
        { label: "Research field", value: "금속기지복합재" },

      ],
    },
    {
      id: "sangwon-park",
      nameEn: "Sangwon Park",
      nameKr: "박상원",
      role: "학부 3학년",
      photo: "/members/sangwon_park.jpg", // Suggested photo: /members/sangwon-park.jpg
      info: [
        { label: "Birthplace", value: "부산광역시 사하구" },
        { label: "High School", value: "부산 건국고등학교" },
        { label: "Favorite Pastime", value: "수영" },
        { label: "Research field", value: "섬유기지복합재료" },

      ],
    },
  ],
};

// 새 졸업생은 여기에 추가하고 members.en.ts에서 영문 직함과 상세 정보를 입력하세요.
export const alumni: Member[] = [
  {
    id: "stu-joohan-jo",
    nameEn: "Joohan Jo",
    nameKr: "조주한",
    role: "",
    photo: "/members/joohan_jo.jpg",
    info: [
      { label: "Birthplace", value: "창원특례시 성산구" },
      { label: "High School", value: "창원 남산고등학교" },
      {
        label: "Favorite Pastime",
        value:
          "산책, 문화유산 탐방, 여행, 자전거, 설계, 규정, F1, 피아노, 인디 뮤지션 발굴",
      },
      { label: "Research field", value: "복합재료 (탄소섬유, 현무암섬유)" },
    ],
  },
];
