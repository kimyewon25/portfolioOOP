import { DEFAULT_SECTIONS, PortfolioCatalog } from './PortfolioCatalog.mjs'
import {
  ActivityEntry,
  ContactEntry,
  JourneyStepEntry,
  ProjectEntry,
  SkillEntry
} from './PortfolioEntry.mjs'

export const PROFILE_META = Object.freeze({
  bannerTitle: 'Language × AI × Software Engineering',
  bannerSubtitle: 'Exploring the intersection of human language and technology.',
  nameKo: '김예원',
  nameEn: 'Yewon Kim',
  affiliation:
    '한국외국어대학교 ELLT(English Linguistics & Language Technology)학과 · 컴퓨터공학부 이중전공',
  teachingTrack: '교직이수 (중등영어교사 2급 과정)',
  profileImage: '/me.jpg?v=2',
  profileImageAlt: '김예원 프로필 사진',
  intro:
    '안녕하세요. 한국외국어대학교 ELLT학과에 재학 중인 김예원입니다. 언어와 기술이 만나는 지점에 관심을 가지고 자연어처리(NLP), 음성 인공지능, 웹 개발 및 컴퓨터 시스템 분야를 탐구하고 있습니다. 새로운 기술을 배우는 데 그치지 않고 직접 문제를 정의하고 해결 방법을 구현하는 경험을 쌓아가고 있습니다.',
  githubUrl: 'https://github.com/kimyewon25',
  emailHref: 'mailto:kyw6711@hufs.ac.kr',
  aboutParagraphs: Object.freeze([
    '저의 관심은 언어에서 시작되었습니다. 영어학과 언어기술(ELLT)을 공부하며 인간의 언어를 컴퓨터가 어떻게 이해하고 처리할 수 있는지에 매력을 느꼈고, 이를 계기로 인공지능과 컴퓨터공학 분야까지 학습 영역을 확장했습니다.',
    '비원어민 발음 자동 평가 모델 개발, 데이터·감성 분석 웹 애플리케이션 구현, 운영체제 커널 분석 등 서로 다른 층위의 프로젝트를 경험하며 소프트웨어가 동작하는 원리를 이해하고 실제 결과물로 구현하는 과정의 중요성을 배웠습니다. 현재는 NLP·음성 AI를 비롯해 백엔드 및 소프트웨어 엔지니어링 역량을 꾸준히 발전시키고 있습니다.'
  ]),
  educationTitle:
    'Hankuk University of Foreign Studies (HUFS) — ELLT & Computer Science and Engineering',
  footerTitle: 'Kim Yewon | HUFS ELLT & CSE',
  footerSubtitle: 'Language × AI × Software Engineering'
})

export const HERO_PILLARS = Object.freeze([
  Object.freeze({
    id: 'language',
    iconKey: 'language',
    title: 'Language',
    subtitle: 'ELLT · Linguistics · Localization'
  }),
  Object.freeze({
    id: 'ai-data',
    iconKey: 'sparkles',
    title: 'AI & Data',
    subtitle: 'NLP · Speech AI · Machine Learning'
  }),
  Object.freeze({
    id: 'engineering',
    iconKey: 'code',
    title: 'Engineering',
    subtitle: 'Web · Backend · Systems'
  })
])

export const ABOUT_INTERESTS = Object.freeze([
  Object.freeze({
    title: 'Artificial Intelligence',
    description:
      'Natural Language Processing, Speech Recognition, Machine Learning'
  }),
  Object.freeze({
    title: 'Software Development',
    description: 'Web Development, Backend Development, API Integration'
  }),
  Object.freeze({
    title: 'Computer Science',
    description:
      'Object-Oriented Programming, Operating Systems, Database Systems, Computer Networks'
  }),
  Object.freeze({
    title: 'Language Technology',
    description: 'English Linguistics, Pronunciation Assessment, Localization'
  })
])

export const COURSEWORK = Object.freeze([
  'English Linguistics & Language Technology',
  'Web Programming',
  'Object-Oriented Programming',
  'Operating Systems',
  'Database Systems',
  'Computer Networks'
])

export function createDefaultPortfolioCatalog() {
  const projects = [
    new ProjectEntry({
      id: 'lope',
      title: 'LOPE — Automated Pronunciation Assessment',
      subtitle: '비원어민 영어 학습자를 위한 발음 자동 평가 모델 개발',
      summary:
        '비원어민 영어 학습자를 위한 Wav2Vec2·Transformer 기반 발음 자동 평가 모델 (HUFS Lingua Texpo 대상)',
      category: 'Speech AI & NLP',
      categoryBadge: '01 · 대상 (Grand Prize)',
      statusBadge: 'Speech AI & NLP',
      statusColorScheme: 'purple',
      recognition: 'HUFS Lingua Texpo · Innovation Track (APPLES)',
      highlights: [
        'L2-ARCTIC 음성 데이터셋 활용 (24명 화자, 약 27.1시간, 26,867개 발화 데이터 분석)',
        'Wav2Vec2 및 Transformer 기반 음성인식·발음 평가 모델 구성',
        'PER(Phoneme Error Rate), Levenshtein Distance, CTC를 활용한 정량 평가 및 오류 분석',
        '학회 APPLES 프로젝트로 수행하여 대회 대상 수상'
      ],
      links: [],
      tags: ['Python', 'Wav2Vec2', 'Transformer', 'CTC', 'PER', 'L2-ARCTIC'],
      awarded: true,
      order: 0
    }),
    new ProjectEntry({
      id: 'moana',
      title: 'Moana — YouTube Comment Sentiment Analysis',
      subtitle: 'YouTube 댓글 수집 및 AI 기반 감성 분석·시각화 웹 애플리케이션',
      summary:
        'YouTube API·FastAPI·Next.js·Gemini API 기반 댓글 수집 및 AI 감성 분석·시각화 풀스택 웹 애플리케이션',
      category: 'Full-Stack Web App',
      categoryBadge: '02 · Full-Stack Web App',
      statusBadge: 'Deployed',
      statusColorScheme: 'green',
      recognition: null,
      highlights: [
        'YouTube API 기반 댓글 데이터 수집 및 FastAPI 백엔드 서버 구축',
        'Next.js 프론트엔드 구현 및 Gemini API를 활용한 긍정·부정 댓글 분류, 감성 점수 산출',
        '감성 분포 결과 시각화 및 주요 키워드 기반 워드클라우드 구현'
      ],
      links: [
        {
          label: 'Live Demo',
          href: 'https://youtube-pan-web-gray.vercel.app',
          variant: 'solid',
          external: true
        },
        {
          label: 'Backend API',
          href: 'https://youtube-pan-api.onrender.com',
          variant: 'outline',
          external: true
        }
      ],
      tags: ['Python', 'FastAPI', 'Next.js', 'YouTube API', 'Gemini API'],
      awarded: false,
      order: 1
    }),
    new ProjectEntry({
      id: 'pintos',
      title: 'Pintos — Operating System Implementation',
      subtitle: '운영체제 내부 구조 및 커널 스레드 스케줄링·동기화 탐구',
      summary:
        'Docker·Ubuntu·QEMU 환경에서 C 기반 커널 스레드 스케줄링(Alarm Clock, MLFQS) 및 동기화 탐구',
      category: 'Systems Programming',
      categoryBadge: '03 · Systems Programming',
      statusBadge: 'OS Kernel',
      statusColorScheme: 'orange',
      recognition: null,
      highlights: [
        'Docker · Ubuntu(Linux) · QEMU 환경에서 커널 빌드 및 테스트 환경 구축',
        'C 기반 커널 코드 분석·수정 및 Thread Scheduling, Synchronization(Semaphore, Thread State) 원리 탐구',
        'Alarm Clock 및 MLFQS 스케줄링 테스트 수행·결과 검증'
      ],
      links: [],
      tags: ['C', 'Linux', 'Ubuntu', 'Docker', 'QEMU'],
      awarded: false,
      order: 2
    }),
    new ProjectEntry({
      id: 'mischief',
      title: 'Mischief — Harry Potter Themed Website',
      subtitle: 'Harry Potter 세계관 모티브 웹사이트 기획 및 구현',
      summary:
        "The Marauder's Map 콘셉트를 발전시킨 시맨틱 HTML·CSS·JavaScript 기반 테마 웹사이트 기획 및 구현",
      category: 'Web Programming',
      categoryBadge: '04 · Web Programming',
      statusBadge: 'Frontend Design',
      statusColorScheme: 'yellow',
      recognition: null,
      highlights: [
        "기존 The Marauder's Map 콘셉트를 Mischief 테마로 발전시켜 기획 및 디자인",
        '시맨틱 HTML 구조 설계 및 CSS · JavaScript 기반 레이아웃·디자인 개선',
        '테마 이미지·자체 리소스 구성 및 Git / GitHub을 활용한 소스 코드 관리'
      ],
      links: [],
      tags: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
      awarded: false,
      order: 3
    })
  ]

  const skills = [
    new SkillEntry({
      id: 'skill-python',
      title: 'Python',
      group: 'languages',
      icons: [{ src: '/icons/python.svg', alt: 'Python' }],
      tags: ['Python'],
      order: 0
    }),
    new SkillEntry({
      id: 'skill-java',
      title: 'Java',
      group: 'languages',
      icons: [{ src: '/icons/java.svg', alt: 'Java' }],
      tags: ['Java'],
      order: 1
    }),
    new SkillEntry({
      id: 'skill-web-core',
      title: 'HTML, CSS, JS',
      group: 'languages',
      icons: [
        { src: '/icons/html5.svg', alt: 'HTML5' },
        { src: '/icons/css3.svg', alt: 'CSS3' },
        { src: '/icons/javascript.svg', alt: 'JS' }
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
      order: 2
    }),
    new SkillEntry({
      id: 'skill-c',
      title: 'C',
      group: 'languages',
      icons: [{ src: '/icons/c.svg', alt: 'C' }],
      tags: ['C'],
      order: 3
    }),
    new SkillEntry({
      id: 'skill-php',
      title: 'PHP',
      group: 'languages',
      icons: [{ src: '/icons/php.svg', alt: 'PHP' }],
      tags: ['PHP'],
      order: 4
    }),
    new SkillEntry({
      id: 'skill-sql',
      title: 'SQL',
      group: 'languages',
      icons: [{ src: '/icons/sql.svg', alt: 'SQL' }],
      tags: ['SQL'],
      order: 5
    }),
    new SkillEntry({
      id: 'skill-fastapi',
      title: 'FastAPI',
      group: 'frameworks',
      icons: [{ src: '/icons/fastapi.svg', alt: 'FastAPI' }],
      tags: ['FastAPI'],
      order: 6
    }),
    new SkillEntry({
      id: 'skill-nextjs',
      title: 'Next.js',
      group: 'frameworks',
      icons: [{ src: '/icons/nextjs.svg', alt: 'Next.js' }],
      tags: ['Next.js'],
      order: 7
    }),
    new SkillEntry({
      id: 'skill-git',
      title: 'Git & GitHub',
      group: 'frameworks',
      icons: [{ src: '/icons/git.svg', alt: 'Git & GitHub' }],
      tags: ['Git', 'GitHub'],
      order: 8
    }),
    new SkillEntry({
      id: 'skill-docker',
      title: 'Docker',
      group: 'frameworks',
      icons: [{ src: '/icons/docker.svg', alt: 'Docker' }],
      tags: ['Docker'],
      order: 9
    }),
    new SkillEntry({
      id: 'skill-postgresql',
      title: 'PostgreSQL',
      group: 'frameworks',
      icons: [{ src: '/icons/sql.svg', alt: 'PostgreSQL' }],
      tags: ['PostgreSQL', 'SQL'],
      order: 10
    }),
    new SkillEntry({
      id: 'skill-ubuntu',
      title: 'Linux / Ubuntu',
      group: 'frameworks',
      icons: [{ src: '/icons/ubuntu.svg', alt: 'Linux / Ubuntu' }],
      tags: ['Linux', 'Ubuntu'],
      order: 11
    }),
    new SkillEntry({
      id: 'skill-qemu',
      title: 'QEMU',
      group: 'frameworks',
      icons: [],
      tags: ['QEMU'],
      order: 12
    }),
    new SkillEntry({
      id: 'skill-wav2vec2',
      title: 'Wav2Vec2',
      group: 'ai',
      tags: ['Wav2Vec2'],
      order: 13
    }),
    new SkillEntry({
      id: 'skill-transformer',
      title: 'Transformer',
      group: 'ai',
      tags: ['Transformer'],
      order: 14
    }),
    new SkillEntry({
      id: 'skill-gemini-api',
      title: 'Gemini API',
      group: 'ai',
      tags: ['Gemini API'],
      order: 15
    }),
    new SkillEntry({
      id: 'skill-speech-processing',
      title: 'Speech Data Processing',
      group: 'ai',
      tags: ['Speech AI'],
      order: 16
    }),
    new SkillEntry({
      id: 'skill-sentiment-analysis',
      title: 'Sentiment Analysis',
      group: 'ai',
      tags: ['NLP'],
      order: 17
    }),
    new SkillEntry({
      id: 'cert-sqld',
      title: 'SQLD',
      group: 'certifications',
      badge: 'Database',
      badgeColorScheme: 'teal',
      detail: 'SQL 개발자 국가공인 자격',
      tags: ['SQL', 'Database'],
      order: 18
    }),
    new SkillEntry({
      id: 'cert-network',
      title: '네트워크관리사 2급',
      group: 'certifications',
      badge: 'Network',
      badgeColorScheme: 'teal',
      detail: '국가공인 자격증',
      tags: ['Network'],
      order: 19
    }),
    new SkillEntry({
      id: 'cert-toeic',
      title: 'TOEIC 945',
      group: 'certifications',
      badge: 'English',
      badgeColorScheme: 'purple',
      detail: '공인어학성적',
      tags: ['English'],
      order: 20
    })
  ]

  const activities = [
    new ActivityEntry({
      id: 'activity-ellt-pr',
      title: 'HUFS ELLT 학생회 — 홍보국장 (Head of Public Relations Bureau)',
      summary: 'HUFS ELLT 학생회 홍보국 운영 총괄 및 학과 홍보 콘텐츠 기획·제작',
      roleBadge: '2년차 활동 · 현 홍보국장',
      badgeColorScheme: 'teal',
      highlights: [
        '학생회 홍보국 부서 운영 총괄, 국원 모집 및 면접 질문 기획',
        '학과 행사·학생회 활동 홍보, 카드뉴스 및 온라인 홍보 콘텐츠 기획·제작',
        '사물함 대여, 시험 간식 행사 등 학과 공지 제작 및 홍보 일정 관리'
      ],
      tags: ['Leadership', 'PR', 'ELLT'],
      order: 0
    }),
    new ActivityEntry({
      id: 'activity-apples',
      title: 'APPLES — 언어학/언어공학 학회 운영진 (Executive Member)',
      summary: '언어학/언어공학 학회 APPLES 운영진 활동 및 LOPE 프로젝트 수행',
      roleBadge: '2025',
      badgeColorScheme: 'purple',
      highlights: [
        '학회 운영진 활동 및 영어대학 축제 학회 부스 기획·운영',
        '영어 발음 평가 자동화 모델(LOPE) 프로젝트 수행 및 HUFS Lingua Texpo 대상 수상',
        '음성 데이터 분석, AI 모델 연구 및 팀 프로젝트 협업 경험'
      ],
      tags: ['APPLES', 'Speech AI', 'Research'],
      order: 1
    }),
    new ActivityEntry({
      id: 'activity-beyond-tech',
      title: 'Beyond Technology & Linguistic Interests',
      summary:
        '영어 현지화(Localization), 스페인어 학습 및 협업 기반 문제 해결 관심사',
      roleBadge: null,
      narrative:
        '기술적 역량뿐 아니라 다양한 사람들과 협업하며 아이디어를 실제 결과물로 발전시키는 과정을 중요하게 생각합니다. 영어 문장·표현의 자연스러움과 콘텐츠 현지화(Localization, AAA 게임 영어 현지화 에디터 지원 준비 등), 스페인어 학습에도 꾸준한 관심을 가지고 있으며, 언어와 인공지능·소프트웨어 기술을 연결해 실질적인 문제를 해결하는 개발자로 성장하고자 합니다.',
      tags: ['Localization', 'Spanish', 'Collaboration'],
      order: 2
    })
  ]

  const journeySteps = [
    new JourneyStepEntry({
      id: 'journey-step-01',
      title: 'Language & Linguistics',
      summary:
        '한국외국어대학교 ELLT학과 진학 및 교직이수(중등영어 2급), 언어 구조와 표현 탐구',
      stepLabel: 'Step 01',
      heading: 'Language & Linguistics',
      description:
        '한국외국어대학교 ELLT학과 진학 및 교직이수(중등영어 2급), 언어 구조와 표현에 대한 탐구 시작',
      tags: ['ELLT', 'Linguistics'],
      order: 0
    }),
    new JourneyStepEntry({
      id: 'journey-step-02',
      title: 'Bridging Language & AI',
      summary:
        '언어공학 학회 APPLES 운영진 활동 및 음성 AI 기반 발음 자동 평가 모델(LOPE) 연구로 대상 수상',
      stepLabel: 'Step 02',
      heading: 'Bridging Language & AI',
      description:
        '언어공학 학회 APPLES 운영진 활동 및 음성 AI 기반 발음 자동 평가 모델(LOPE) 연구로 대상 수상',
      tags: ['APPLES', 'LOPE', 'Speech AI'],
      order: 1
    }),
    new JourneyStepEntry({
      id: 'journey-step-03',
      title: 'Full-Stack & Leadership',
      summary:
        '컴퓨터공학부 이중전공, AI 웹 서비스(Moana) 풀스택 구현·배포 및 ELLT 학생회 홍보국장 역임',
      stepLabel: 'Step 03',
      heading: 'Full-Stack & Leadership',
      description:
        '컴퓨터공학부 이중전공, AI 웹 서비스(Moana) 풀스택 구현·배포 및 ELLT 학생회 홍보국장 역임',
      tags: ['Full-Stack', 'Moana', 'Leadership'],
      order: 2
    }),
    new JourneyStepEntry({
      id: 'journey-step-04',
      title: 'CS Core & Systems',
      summary:
        '운영체제 커널(Pintos), 데이터베이스(SQLD), 네트워크(네트워크관리사 2급) 등 컴퓨터과학 기반 기술 심화 탐구 중',
      stepLabel: 'Step 04',
      heading: 'CS Core & Systems',
      description:
        '운영체제 커널(Pintos), 데이터베이스(SQLD), 네트워크(네트워크관리사 2급) 등 컴퓨터과학 기반 기술 심화 탐구 중',
      tags: ['Pintos', 'SQLD', 'Systems'],
      order: 3
    })
  ]

  const contacts = [
    new ContactEntry({
      id: 'contact-github',
      title: 'GitHub',
      summary: 'GitHub @kimyewon25',
      handle: '@kimyewon25',
      href: 'https://github.com/kimyewon25',
      iconKey: 'github',
      external: true,
      tags: ['GitHub'],
      order: 0
    }),
    new ContactEntry({
      id: 'contact-email',
      title: 'Email',
      summary: 'Email kyw6711@hufs.ac.kr',
      handle: 'kyw6711@hufs.ac.kr',
      href: 'mailto:kyw6711@hufs.ac.kr',
      iconKey: 'email',
      external: false,
      tags: ['Email'],
      order: 1
    }),
    new ContactEntry({
      id: 'contact-instagram',
      title: 'Instagram',
      summary: 'Instagram @ye.onia',
      handle: '@ye.onia',
      href: 'https://www.instagram.com/ye.onia',
      iconKey: 'instagram',
      external: true,
      tags: ['Instagram'],
      order: 2
    })
  ]

  return new PortfolioCatalog(DEFAULT_SECTIONS, [
    ...projects,
    ...skills,
    ...activities,
    ...journeySteps,
    ...contacts
  ])
}
