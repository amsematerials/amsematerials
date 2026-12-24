type LocalizedText = { title: string; qualifier?: string; desc: string };

export type ResearchArea = {
  image: string;
  ko: LocalizedText;
  en: LocalizedText;
};

// TODO: Replace the five placeholders in public/research or update these image paths.
export const researchAreas: ResearchArea[] = [
  {
    image: "/research/high-temperature-metals.png",
    ko: {
      title: "고온 금속재료",
      qualifier: "(원자력 재료 실증)",
      desc: "원자력 환경에 적용되는 금속재료의 고온 거동과 신뢰성을 평가합니다.",
    },
    en: {
      title: "High-Temperature Metals (Nuclear Materials Validation)",
      desc: "We evaluate the behavior and reliability of metals at high temperatures for nuclear applications.",
    },
  },
  {
    image: "/research/metal-tribology.png",
    ko: {
      title: "금속 트라이볼로지",
      desc: "고온·고하중 조건에서의 마찰과 마모를 정량화하고, 표면·코팅 설계로 내구성과 신뢰성을 향상합니다.",
    },
    en: {
      title: "Metal Tribology",
      desc: "We quantify friction and wear at high temperatures and loads, and improve durability and reliability through surface and coating design.",
    },
  },
  {
    image: "/research/composites.png",
    ko: {
      title: "섬유기지복합재료 및 금속기지복합재료",
      desc: "경량 구조 및 EMI 차폐를 위한 복합재 설계와 금속 코팅 기반 기능성 향상을 연구합니다.",
    },
    en: {
      title: "Fiber and Metal Matrix Composites",
      desc: "We study composite design for lightweight structures and EMI shielding, and use metal coatings to improve functionality.",
    },
  },
  {
    image: "/research/molecular-dynamics.png",
    ko: {
      title: "분자동역학 시뮬레이션",
      desc: "LAMMPS 기반 원자 스케일 해석으로 결정립·전위·상변태 메커니즘을 규명하고, 실험 결과와 연결합니다.",
    },
    en: {
      title: "Molecular Dynamics Simulation",
      desc: "We use LAMMPS to study grains, dislocations, and phase transformations at the atomic scale and connect the results to experiments.",
    },
  },
  {
    image: "/research/structural-analysis.png",
    ko: {
      title: "구조해석",
      desc: "하중에 따른 응력과 변형을 분석하여 구조물의 강도와 건전성을 평가합니다.",
    },
    en: {
      title: "Structural Analysis",
      desc: "We analyze stress and deformation under load to assess structural strength and integrity.",
    },
  },
];
