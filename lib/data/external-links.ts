export interface ExternalLink {
  title: string;
  description: string;
  url: string;
  category: string;
  icon?: string;
}

export const externalLinks: ExternalLink[] = [
  {
    title: "16 Personalities",
    description: "무료 MBTI 성격 검사 및 상세 분석",
    url: "https://www.16personalities.com/ko",
    category: "검사",
    icon: "🧪"
  },
  {
    title: "MBTI 공식 사이트",
    description: "Myers-Briggs Type Indicator 공식 정보",
    url: "https://www.myersbriggs.org",
    category: "정보",
    icon: "📚"
  },
  {
    title: "Truity MBTI Test",
    description: "또 다른 무료 MBTI 검사 도구",
    url: "https://www.truity.com/test/type-finder-personality-test-new",
    category: "검사",
    icon: "🔍"
  },
  {
    title: "Personality Junkie",
    description: "MBTI 유형별 심층 분석 및 커리어 가이드",
    url: "https://personalityjunkie.com",
    category: "정보",
    icon: "💡"
  },
  {
    title: "Reddit r/mbti",
    description: "MBTI 커뮤니티 및 토론 포럼",
    url: "https://www.reddit.com/r/mbti",
    category: "커뮤니티",
    icon: "💬"
  },
  {
    title: "Personality Database",
    description: "유명인, 캐릭터의 MBTI 유형 데이터베이스",
    url: "https://www.personality-database.com",
    category: "데이터베이스",
    icon: "🗃️"
  }
];

export const getLinksByCategory = (category: string): ExternalLink[] => {
  return externalLinks.filter(link => link.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(externalLinks.map(link => link.category)));
};
