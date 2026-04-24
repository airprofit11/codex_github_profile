import type {
  ExperienceItem,
  NavigationItem,
  Profile,
  Project,
  SkillGroup,
} from '../types/portfolio';

// TODO: 아래 값들을 실제 이력과 프로젝트 내용으로 교체하세요.
export const profile: Profile = {
  name: '양훈',
  role: 'Frontend Developer',
  tagline: '제품 감각과 실행력을 함께 가져가는 프론트엔드 개발자',
  summary:
    '문제 정의부터 인터페이스 설계, 운영 자동화까지 연결되는 경험을 만듭니다. 빠른 실험이 필요한 초기 제품과 안정성이 중요한 운영 화면 모두에 강합니다.',
  location: 'Seoul, Korea',
  email: 'your-name@example.com',
  availability:
    '현재 새로운 제품 팀, 협업 중심의 프로젝트, 사용자 경험을 중요하게 보는 조직과의 기회를 열어두고 있습니다.',
  resumeFile: 'resume.pdf',
  focus: ['React', 'TypeScript', 'Design Systems', 'Frontend Architecture'],
  introduction: [
    '제품 팀이 더 빠르게 가설을 검증할 수 있도록, 구조가 단단하면서도 수정이 쉬운 프론트엔드 기반을 만드는 일을 좋아합니다.',
    '단순히 화면을 구현하는 데서 끝나지 않고, 사용자 흐름과 팀의 운영 효율까지 함께 고려해 인터페이스를 설계합니다.',
  ],
  metrics: [
    {
      label: '중심 역량',
      value: 'UI 구조화',
      detail: '복잡한 화면을 유지보수 가능한 컴포넌트 구조로 정리합니다.',
    },
    {
      label: '협업 방식',
      value: '문제 정의',
      detail: '기획, 디자인, 운영 관점의 요구를 같은 화면 흐름 안에서 정리합니다.',
    },
    {
      label: '선호 환경',
      value: '작은 팀의 빠른 실행',
      detail: '제품 방향이 빠르게 바뀌는 환경에서도 설계와 속도의 균형을 맞춥니다.',
    },
  ],
  strengths: [
    {
      title: '프로젝트를 이야기로 풀어내는 구조',
      description:
        '기술 나열보다 문제, 접근, 기여, 결과가 선명하게 보이도록 콘텐츠를 구성합니다.',
    },
    {
      title: '실무형 UI 퀄리티',
      description:
        '과한 장식 대신 정보 밀도, 위계, 상호작용의 정교함으로 신뢰감을 만듭니다.',
    },
    {
      title: '운영까지 이어지는 개발',
      description:
        '배포, 문서화, 재사용 가능한 패턴까지 고려해 팀이 다음 작업을 쉽게 이어갈 수 있게 합니다.',
    },
  ],
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/your-github-id',
      note: '코드와 실험 기록',
      external: true,
    },
    {
      label: 'Blog',
      href: 'https://velog.io/@your-id',
      note: '문제 해결과 설계 기록',
      external: true,
    },
    {
      label: 'Email',
      href: 'mailto:your-name@example.com',
      note: '협업 및 채용 문의',
    },
  ],
};

export const navItems: NavigationItem[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const projects: Project[] = [
  {
    title: 'Collab Dashboard',
    period: '2025',
    summary:
      '여러 팀이 같은 운영 지표를 보고 빠르게 의사결정할 수 있도록 만든 협업형 대시보드입니다.',
    challenge:
      '산발적으로 흩어진 데이터와 운영 지표 때문에 팀별로 다른 판단을 내리는 문제가 있었습니다.',
    contributions: [
      '핵심 화면을 모듈 단위 카드 구조로 재설계해 새로운 지표 추가 시간을 줄였습니다.',
      '필터와 상태 요약 영역을 재정리해 사용자가 현재 보고 있는 조건을 즉시 파악할 수 있게 했습니다.',
      '재사용 가능한 차트/배지/상태 패턴을 정리해 후속 기능 개발 속도를 높였습니다.',
    ],
    stack: ['React', 'TypeScript', 'TanStack Query', 'Recharts'],
    outcomes: ['지표 확인 시간 단축', '운영 커뮤니케이션 비용 감소', '새 화면 추가 속도 개선'],
    links: [
      {
        label: 'Live',
        href: 'https://github.com/your-github-id',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/your-github-id',
        external: true,
      },
    ],
    thumbnail: 'projects/collab-dashboard.svg',
    featured: true,
  },
  {
    title: 'Design System Starter',
    period: '2024',
    summary:
      '반복되는 UI 구현 비용을 줄이기 위해 토큰, 버튼, 폼, 카드 패턴을 정리한 사내 프론트엔드 스타터입니다.',
    challenge:
      '프로젝트마다 스타일과 상호작용 품질이 달라 디자인 일관성과 개발 속도가 동시에 떨어지고 있었습니다.',
    contributions: [
      '컬러, 간격, 반경, 그림자 토큰을 정의해 새 화면 제작 시 기준점을 만들었습니다.',
      '상태별 버튼과 입력 패턴을 정리해 접근성과 피드백 일관성을 확보했습니다.',
      '문서 예시와 실제 사용 코드를 함께 제공해 팀 온보딩 시간을 줄였습니다.',
    ],
    stack: ['React', 'TypeScript', 'Storybook', 'CSS Modules'],
    outcomes: ['반복 UI 구현 시간 감소', '디자인 일관성 향상', '온보딩 속도 개선'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/your-github-id',
        external: true,
      },
    ],
    thumbnail: 'projects/design-system.svg',
    featured: true,
  },
  {
    title: 'Ops Console Refresh',
    period: '2024',
    summary:
      '복잡한 운영 업무를 더 빠르게 처리할 수 있도록 정보 위계와 작업 흐름을 재설계한 운영 콘솔 개편 프로젝트입니다.',
    challenge:
      '기존 화면은 주요 상태 변화와 액션 포인트가 분산되어 있어 실수 가능성이 높고 학습 비용도 컸습니다.',
    contributions: [
      '업무 흐름 기준으로 화면을 재배열하고 우선순위가 높은 액션에 시각적 집중도를 부여했습니다.',
      '위험한 액션에는 명확한 확인 단계를 추가하고 성공/실패 피드백을 세밀하게 조정했습니다.',
      '모바일 대응 범위를 정의해 긴급 확인이 필요한 핵심 화면은 휴대기기에서도 확인 가능하게 했습니다.',
    ],
    stack: ['React', 'TypeScript', 'Zustand', 'Figma'],
    outcomes: ['운영 실수 예방', '핵심 작업 플로우 단축', '새 담당자 적응 시간 감소'],
    links: [
      {
        label: 'Case Study',
        href: 'https://github.com/your-github-id',
        external: true,
      },
    ],
    thumbnail: 'projects/ops-console.svg',
    featured: true,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    summary: '구조와 유지보수성을 우선하는 구현',
    skills: ['React', 'TypeScript', 'Vite', 'Next.js', 'CSS Modules', 'Accessibility'],
  },
  {
    category: 'Product & UX',
    summary: '사용 흐름과 정보 위계를 함께 설계',
    skills: ['Information Architecture', 'Design QA', 'Interaction Design', 'Prototyping'],
  },
  {
    category: 'Delivery',
    summary: '빠르게 만들고 안정적으로 운영하는 흐름',
    skills: ['GitHub Actions', 'Storybook', 'Testing Library', 'Documentation', 'Code Review'],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: 'Product Team A',
    role: 'Frontend Developer',
    period: '2024 - Present',
    description:
      '운영 콘솔과 사용자용 웹 화면을 함께 담당하며, 구조 개선과 기능 delivery 사이의 균형을 맞추는 역할을 수행했습니다.',
  },
  {
    company: 'Startup Project B',
    role: 'Frontend Engineer',
    period: '2022 - 2024',
    description:
      '초기 제품의 UI 구조를 설계하고 공통 패턴을 정리해 소수 인원으로도 빠르게 기능 실험이 가능하도록 만들었습니다.',
  },
  {
    company: 'Freelance / Personal Work',
    role: 'Developer',
    period: '2021 - 2022',
    description:
      '랜딩 페이지, 운영 도구, 개인 프로젝트를 만들며 실제 사용자 반응을 기반으로 인터페이스를 계속 개선했습니다.',
  },
];

