export interface ProjectLink {
  label: string;
  href: string;
}

/** 앵커 id 생성 — ProjectCard·스크롤에서 공통 사용 */
export function projectAnchor(
  projectId: string,
  section: "troubleshooting" | "devlog",
) {
  return `${projectId}-${section}`;
}

export type SolutionSentence =
  | string
  | {
      parts: Array<{
        text: string;
        bold?: boolean;
      }>;
    };

export interface Project {
  id: string;
  name: string;
  period?: string;
  teamAndRole: string;
  roleHighlight: string;

  problem: string;

  solution?: string;
  solutionSentences?: SolutionSentence[];

  /** 기술 선택 이유 */
  techWhyItems?: Array<{ tech: string; detail: string }>;
  devEnvironment?: string;
  /** 주요 업무 */
  mainWork?: string;

  /** 개발 중 겪은 이슈/해결  */
  troubleshootingItems: string[];

  /** 개발 기록 */
  devLogItems: string[];

  /** 배운 점 */
  learnedItems?: string[];
  learned?: string;

  links: ProjectLink[];
}

/** 프로필 자기소개 */
export type IntroParagraph =
  | { text: string }
  | { parts: Array<{ text: string; bold?: boolean }> };

export interface ProfileIntro {
  headline: string;
  taglineOneLine: string;
  paragraphs: IntroParagraph[];
}

export interface ProjectShowcaseItem {
  projectId: string;
  imageSrc: string;
  label: string;
}

export const projectShowcaseItems: ProjectShowcaseItem[] = [
  {
    projectId: "project-beta",
    imageSrc: "/images/project-showcase/beta.png",
    label: "BETA",
  },
  {
    projectId: "project-moau",
    imageSrc: "/images/project-showcase/moau.png",
    label: "MoaU",
  },
  {
    projectId: "project-pinlog",
    imageSrc: "/images/project-showcase/pinlog.png",
    label: "핀로그",
  },
  {
    projectId: "project-dojang",
    imageSrc: "/images/project-showcase/dojang.png",
    label: "도장찍어가유",
  },
];

export const profile = {
  heroTitle: "Profile",
  name: "고하늘",
  role: "Frontend Developer",
  phone: "010-9806-3719",
  email: "kosky1219@gmail.com",
  github: "https://github.com/Khaneul1",
  blog: "https://velog.io/@khaneul1/posts",
  photoUrl: "/images/profile.png",

  intro: {
    headline: "긍정킹 Go to The Sky",
    taglineOneLine:
      "밝은 에너지로 협업하는 프론트엔드 개발자 — 사용자의 ‘왜 불편할까?’를 끝까지 고민합니다.",
    paragraphs: [
      {
        parts: [
          { text: "항상 밝은 에너지로 팀에 잘 녹아들고, " },
          {
            text: "협업 속에서 더 좋은 결과를 만들어가는 프론트엔드 개발자입니다 🙂",
            bold: true,
          },
        ],
      },
      {
        text: '사용자의 불편을 발견하면 그냥 넘어가지 않고, "왜 불편할까?"를 끝까지 고민하는 편입니다. 프론트엔드 개발을 중심으로 하지만, 백엔드와 데이터 흐름까지 함께 이해하려고 노력하며 풀스택적인 시야를 넓혀가고 있습니다. 팀원들과의 소통을 중요하게 생각하고, 함께 고민하고 해결하는 과정에서 가장 큰 성장을 만든다고 믿고 일합니다!',
      },
    ],
  } satisfies ProfileIntro,
};

export const projects: Project[] = [
  {
    id: "project-beta",
    name: "BETA",
    period: "2026.02 ~ 진행 중",
    teamAndRole: "야구 팬을 위한 야구 커뮤니티 모바일 애플리케이션",
    roleHighlight: "Frontend Lead",
    problem:
      "2025년 KBO는 역대 최다인 1,200만 관중을 동원했고, 그 중 2030 MZ 여성 팬이 전체의 40%를 차지할 만큼 새로운 주요 소비층으로 부상했습니다. 이들은 직관 경험을 야구네컷 등 SNS를 통해 공유하고 과시하는 문화를 형성하고 있었지만, 이 욕구를 충족시키면서 동시에 팬 커뮤니티와 연결할 수 있는 IT 서비스는 사실상 존재하지 않았습니다.",
    solutionSentences: [
      "직관 경험의 SNS 공유 욕구와 팬 커뮤니티 문화를 하나의 앱으로 결합했습니다.",
      "Frontend Lead로서 서비스 구조 개선과 기능 개발 전반을 주도했고, React Query 기반으로 API 및 상태 관리 구조를 재설계해 유지보수성을 높였습니다.",
      "UI/UX 개선을 통한 사용자 경험 최적화와 주요 기능 및 화면 대부분을 직접 구현했습니다.",
    ],
    techWhyItems: [
      {
        tech: "React Native (Expo)",
        detail:
          "빠른 배포 사이클이 필요한 실서비스 환경에서 EAS를 활용한 OTA 업데이트와 TestFlight 배포로 사용자 반응 검증 속도를 높였습니다.",
      },
      {
        tech: "React Query",
        detail:
          "기존 구조의 API 상태 관리를 재설계하며, 캐싱·동기화·에러 핸들링을 일관된 패턴으로 통일했습니다.",
      },
      {
        tech: "TypeScript 도입 검토",
        detail:
          "실배포 프로젝트를 운영하며 타입 안정성과 코드 관리 측면에서 TS 전환의 필요성을 직접 체감했습니다.",
      },
    ],
    devEnvironment:
      "React Native (Expo), JavaScript, Xcode, Android Studio, Expo EAS, TestFlight",
    mainWork:
      "Frontend Lead로서 서비스 구조 개선 주도, 프론트엔드 구조 재정비 및 리팩토링, UI/UX 개선을 통한 사용자 경험 최적화, React Query 기반 API 및 상태 관리 구조 재설계, 주요 기능 및 화면 대부분 직접 구현.",
    troubleshootingItems: [
      "리렌더링 범위가 넓어 입력 지연이 느껴져, 폼 컨텍스트를 단계별로 분리했습니다.",
      "memoization과 필드 단위 구독으로 불필요한 리렌더를 줄였습니다.",
    ],
    devLogItems: [
      "React Hook Form·스키마 검증으로 다단계 폼을 구성했습니다.",
      "Context + reducer로 단계 전환과 에러 상태를 한곳에서 다뤘습니다.",
      "모바일에서 CTA·단계 인디케이터를 고정 영역에 두어 한 손 조작을 고려했습니다.",
      "조건부 필드가 많은 폼에서 스키마와 UI 상태를 동기화하는 패턴을 적용했습니다.",
    ],
    learnedItems: [
      "실제 배포를 고려한 프로젝트를 진행하며 유지보수성과 확장성을 고려한 구조 설계의 중요성을 깨달았습니다.",
      "TypeScript 도입의 필요성을 실무에서 직접 인지하고 학습 방향으로 설정했습니다.",
      "기획·디자인·백엔드와의 협업 과정에서 사용자 불편 요소를 줄이기 위한 의사결정과 적극적인 커뮤니케이션의 중요성을 체감했습니다.",
    ],
    links: [
      { label: "Github", href: "https://github.com/" },
      { label: "Figma", href: "https://www.figma.com/" },
      { label: "Velog", href: "https://velog.io/" },
    ],
  },
  {
    id: "project-moau",
    name: "MoaU",
    period: "2025.09 ~ 2025.12 (4개월)",
    teamAndRole: "그룹 일정·회계 관리 모바일 애플리케이션",
    roleHighlight: "Frontend Lead · 단독 개발",
    problem:
      "소모임·동아리에서 공동 지출을 카카오톡 단체방·메모장·엑셀로 수기 정산하는 방식이 일반적이었습니다. 이력이 분산되고 오류가 반복되었으며, 일정과 회계를 한 곳에서 관리할 통합 도구가 없었습니다. 팀원들과의 실생활 경험에서 이 불편함을 직접 발견하고 서비스 아이디어로 발전시켰습니다.",
    solutionSentences: [
      "일정 공유와 자동 정산 기능을 하나의 앱으로 통합했습니다.",
      "지출 입력 시 인원별 금액이 자동 계산되도록 화면 흐름을 설계했고, 디지털 도구에 익숙하지 않은 사용자도 진입할 수 있도록 온보딩을 3탭 이내로 압축했습니다.",
      "Figma로 전체 흐름을 먼저 설계한 뒤 개발에 착수해 중간 수정 비용을 최소화했습니다.",
    ],
    techWhyItems: [
      {
        tech: "React Native CLI",
        detail:
          "iOS/Android 동시 지원이 필요했고, Expo 대비 네이티브 모듈 접근이 자유로운 CLI를 선택했습니다.",
      },
      {
        tech: "Zustand",
        detail:
          "소규모 앱에 Redux는 과했기에 보일러플레이트 없이 전역 상태를 관리할 수 있는 Zustand를 채택했습니다.",
      },
    ],
    devEnvironment: "React Native CLI, JavaScript, Xcode, Android Studio",
    mainWork:
      "Figma를 활용한 UI/UX 설계 및 React Native 프론트엔드 개발 단독 수행 (화면 설계 → API 연동 → 배포).",
    troubleshootingItems: [
      "일정·정산 도메인에서 화면 전환 시 이전 입력값이 남는 이슈를 초기화 타이밍으로 해결했습니다.",
      "Android/iOS에서 날짜·입력 UI 동작 차이를 점검하고 플랫폼별 분기 처리를 최소화했습니다.",
    ],
    devLogItems: [
      "Figma로 설계한 화면 흐름에 맞춰 React Native로 화면을 구성하고 API를 연동했습니다.",
      "Zustand로 전역 상태를 관리하며 지출·일정 데이터의 흐름을 정리했습니다.",
      "온보딩을 3탭 이내로 구성해 진입 부담을 줄였습니다.",
      "자동 정산·일정 공유 흐름에서 사용자 입력 단계를 단순화했습니다.",
    ],
    learnedItems: [
      "사용자 흐름을 설계 단계부터 고민하면 개발 중 수정 비용이 크게 줄어든다는 것을 체감했습니다.",
      "기능 범위와 일정 기반으로 개발 가능 여부를 판단하고 팀과 명확히 공유하는 커뮤니케이션의 중요성을 인식했습니다.",
    ],
    links: [
      {
        label: "Github",
        href: "https://github.com/Khaneul1/2025_moau_final_repo",
      },
      { label: "Figma", href: "https://www.figma.com/" },
      { label: "개발일지", href: "https://velog.io/@khaneul1/posts" },
    ],
  },
  {
    id: "project-dojang",
    name: "도장찍어가유",
    teamAndRole:
      "충청남도 대학권 해커톤 · IT 기반 지역상권 리디자인을 충남 전통시장 살리기로 구체화한 스탬프 투어 앱",
    roleHighlight: "Frontend",
    problem:
      "해커톤 주제는 IT 기반 지역상권 리디자인이었고, 팀은 이를 충청남도 전통시장 활성화로 좁혀 과제를 정했습니다.\n\n문제는 지역상권(전통시장) 쪽에 있습니다. 방문객에게 코스·혜택·시장 정보가 오프라인 안내와 채널마다 흩어져 있고, ‘한 번 들렀다가 끝’이 되기 쉬운 구조입니다. 재방문과 체험을 이어 줄 가벼운 디지털 참여 장치와, 방문을 인증한 뒤 보상으로 이어지는 흐름이 부족했습니다.",
    solutionSentences: [
      "전통시장 스탬프 투어를 완료한 사용자에게 상품권을 제공해, 보상으로 전통시장 이용을 다시 끌어당기는 앱으로 설계했습니다.",
      "투어 맵에서 선정된 장소의 QR을 인식하면 스탬프 투어 이미지 속 디지털 스탬프를 저장할 수 있게 했습니다.",
      "시장 상세 정보를 조회할 수 있고, 포인트 교환소에서는 포인트 차감·추가 기입과 상품권 검색까지 한 흐름에서 다루도록 했습니다.",
    ],
    techWhyItems: [
      {
        tech: "Spring Boot",
        detail: "(작성 예정)",
      },
      {
        tech: "MySQL",
        detail: "(작성 예정)",
      },
    ],
    devEnvironment: "Java, Spring Boot, MySQL",
    mainWork:
      "충남 전통시장 데이터 전처리(시장명·위치·대표 상품·랜드마크·편의시설 등), 전통시장 검색·상세(시장 목록, 대표 상품·랜드마크/이벤트·편의시설 소개)",
    troubleshootingItems: ["(작성 예정)", "(작성 예정)"],
    devLogItems: [
      "시장명·위치·대표 상품·랜드마크·편의시설 보유 현황 등 데이터를 정리해 검색·상세에 반영했습니다.",
      "(작성 예정)",
    ],
    learnedItems: ["(작성 예정)"],
    links: [
      {
        label: "Github",
        href: "https://github.com/Khaneul1/2025_CHUNGNAM_TEAM_7_BE",
      },
    ],
  },
  {
    id: "project-pinlog",
    name: "핀로그",
    teamAndRole: "팀 단위 프로젝트",
    roleHighlight: "Frontend",
    problem: "(작성 예정)",
    solution: "(작성 예정)",
    troubleshootingItems: [],
    devLogItems: [],
    learned: "",
    links: [
      {
        label: "Github",
        href: "https://github.com/Khaneul1/2025_SEASONTON_TEAM_41_BE",
      },
    ],
  },
];

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Skills",
    items: [
      "JavaScript (ES6)",
      "React",
      "React Native (CLI/Expo)",
      "React Query",
      "Zustand",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Tools",
    items: ["GitHub", "Expo EAS", "Netlify", "Figma"],
  },
  {
    title: "Familiar With",
    items: ["TypeScript", "MySQL", "MongoDB"],
  },
];

export interface AwardEntry {
  year: string;
  detail: string;
  dateNote?: string;
}

export const awards: AwardEntry[] = [
  {
    year: "2024",
    dateNote: "06.13",
    detail: "교내 직무분석 경진대회 [프론트엔드] 장려상",
  },
  { year: "2024", detail: "백석지음 FE" },
  {
    year: "2024",
    dateNote: "12.19",
    detail: "교내 SmartIt 창작물 경진대회 입상 (백석지음)",
  },
  { year: "2025", dateNote: "06.09", detail: "SW 모델링 경진대회 우수상" },
  {
    year: "2025",
    detail: "Kakao × goorm 구름톤 유니브 충남톤 도장찍어가유 BE",
  },
  {
    year: "2025",
    detail: "Kakao × goorm 구름톤 유니브 시즌톤 핀로그 BE",
  },
  {
    year: "2025",
    detail: "Kakao × goorm 구름톤 유니브 교내 운영단 수료",
  },
  { year: "2025", detail: "MOAU FE" },
  {
    year: "2025",
    dateNote: "12.16",
    detail: "교내 SmartIt 창작물 경진대회 동상 (MOAU)",
  },
  { year: "2026", detail: "BETA FE" },
];
