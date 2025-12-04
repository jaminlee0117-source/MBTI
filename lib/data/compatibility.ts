export interface Compatibility {
  type1: string;
  type2: string;
  score: number;
  title: string;
  description: string;
}

// MBTI 궁합 점수 및 해설 데이터
export const compatibilityData: Record<string, Record<string, Compatibility>> = {
  // INTJ 궁합
  "INTJ": {
    "INTJ": { type1: "INTJ", type2: "INTJ", score: 75, title: "동지 관계", description: "비슷한 사고방식을 가진 두 전략가. 서로의 독립성을 존중하며 지적인 대화가 가능합니다." },
    "INTP": { type1: "INTJ", type2: "INTP", score: 85, title: "이상적 파트너", description: "논리와 전략의 완벽한 조화. 서로의 약점을 보완하며 깊이 있는 관계를 형성합니다." },
    "ENTJ": { type1: "INTJ", type2: "ENTJ", score: 82, title: "천생연분", description: "목표 지향적인 두 리더의 만남. 서로를 이해하고 존중하며 함께 성장합니다." },
    "ENTP": { type1: "INTJ", type2: "ENTP", score: 88, title: "완벽한 궁합", description: "창의성과 전략의 조화. 서로를 자극하며 무한한 가능성을 만들어냅니다." },
    "INFJ": { type1: "INTJ", type2: "INFJ", score: 80, title: "이상적 관계", description: "직관적인 두 영혼의 만남. 깊이 있는 대화와 상호 이해가 가능합니다." },
    "INFP": { type1: "INTJ", type2: "INFP", score: 70, title: "보완 관계", description: "논리와 감성의 만남. 서로 다른 관점으로 균형을 이룹니다." },
    "ENFJ": { type1: "INTJ", type2: "ENFJ", score: 78, title: "좋은 궁합", description: "전략가와 선도자의 조합. 서로의 강점을 인정하며 발전합니다." },
    "ENFP": { type1: "INTJ", type2: "ENFP", score: 90, title: "천생연분", description: "흑백논리와 무지개 감성의 완벽한 조화. 서로를 완성시키는 관계입니다." },
    "ISTJ": { type1: "INTJ", type2: "ISTJ", score: 72, title: "안정적 관계", description: "체계적인 두 성향의 만남. 실용성과 계획성을 공유합니다." },
    "ISFJ": { type1: "INTJ", type2: "ISFJ", score: 65, title: "노력 필요", description: "다른 접근 방식이지만 상호 존중으로 좋은 관계를 만들 수 있습니다." },
    "ESTJ": { type1: "INTJ", type2: "ESTJ", score: 68, title: "실용적 관계", description: "목표 달성에 집중하는 두 유형. 실용성을 중시합니다." },
    "ESFJ": { type1: "INTJ", type2: "ESFJ", score: 55, title: "도전적 관계", description: "매우 다른 가치관. 서로를 이해하려는 노력이 필요합니다." },
    "ISTP": { type1: "INTJ", type2: "ISTP", score: 73, title: "편안한 관계", description: "논리적 사고를 공유하며 서로의 공간을 존중합니다." },
    "ISFP": { type1: "INTJ", type2: "ISFP", score: 62, title: "보완 가능", description: "감성과 이성의 만남. 이해와 배려가 필요합니다." },
    "ESTP": { type1: "INTJ", type2: "ESTP", score: 60, title: "흥미로운 관계", description: "즉흥성과 계획성의 충돌. 서로에게 새로운 관점을 제공합니다." },
    "ESFP": { type1: "INTJ", type2: "ESFP", score: 50, title: "최악의 궁합", description: "정반대의 성향. 많은 노력과 타협이 필요합니다." }
  },

  // INTP 궁합
  "INTP": {
    "INTJ": { type1: "INTP", type2: "INTJ", score: 85, title: "이상적 파트너", description: "논리와 전략의 완벽한 조화. 서로의 약점을 보완합니다." },
    "INTP": { type1: "INTP", type2: "INTP", score: 77, title: "지적 동반자", description: "끝없는 지적 탐구. 서로의 호기심을 자극합니다." },
    "ENTJ": { type1: "INTP", type2: "ENTJ", score: 83, title: "훌륭한 조합", description: "아이디어와 실행력의 만남. 서로를 발전시킵니다." },
    "ENTP": { type1: "INTP", type2: "ENTP", score: 92, title: "완벽한 궁합", description: "창의적 사고의 폭발. 무한한 가능성을 탐구합니다." },
    "INFJ": { type1: "INTP", type2: "INFJ", score: 87, title: "천생연분", description: "직관과 논리의 조화. 깊이 있는 관계를 형성합니다." },
    "INFP": { type1: "INTP", type2: "INFP", score: 75, title: "좋은 관계", description: "이상주의를 공유하며 서로를 이해합니다." },
    "ENFJ": { type1: "INTP", type2: "ENFJ", score: 80, title: "균형잡힌 관계", description: "논리와 감성의 균형. 서로를 보완합니다." },
    "ENFP": { type1: "INTP", type2: "ENFP", score: 88, title: "이상적 관계", description: "창의성과 호기심의 만남. 서로를 자극하며 성장합니다." },
    "ISTJ": { type1: "INTP", type2: "ISTJ", score: 68, title: "차이가 있는 관계", description: "다른 접근 방식이지만 상호 존중 가능합니다." },
    "ISFJ": { type1: "INTP", type2: "ISFJ", score: 60, title: "노력 필요", description: "매우 다른 성향. 이해와 배려가 중요합니다." },
    "ESTJ": { type1: "INTP", type2: "ESTJ", score: 63, title: "도전적 관계", description: "실용성과 이론의 충돌. 타협이 필요합니다." },
    "ESFJ": { type1: "INTP", type2: "ESFJ", score: 52, title: "어려운 관계", description: "정반대의 가치관. 많은 노력이 필요합니다." },
    "ISTP": { type1: "INTP", type2: "ISTP", score: 78, title: "편안한 관계", description: "논리적 사고를 공유하며 서로를 존중합니다." },
    "ISFP": { type1: "INTP", type2: "ISFP", score: 65, title: "흥미로운 관계", description: "다른 관점이 서로를 보완할 수 있습니다." },
    "ESTP": { type1: "INTP", type2: "ESTP", score: 70, title: "역동적 관계", description: "이론과 실전의 만남. 서로에게 배울 점이 많습니다." },
    "ESFP": { type1: "INTP", type2: "ESFP", score: 55, title: "상반된 관계", description: "매우 다른 에너지. 이해하려는 노력이 필요합니다." }
  },

  // ENTJ 궁합
  "ENTJ": {
    "INTJ": { type1: "ENTJ", type2: "INTJ", score: 82, title: "천생연분", description: "전략적 사고를 공유하는 리더들의 만남입니다." },
    "INTP": { type1: "ENTJ", type2: "INTP", score: 83, title: "훌륭한 조합", description: "실행력과 아이디어의 완벽한 조합입니다." },
    "ENTJ": { type1: "ENTJ", type2: "ENTJ", score: 76, title: "강력한 파트너십", description: "두 리더의 만남. 목표를 향해 함께 나아갑니다." },
    "ENTP": { type1: "ENTJ", type2: "ENTP", score: 85, title: "역동적 관계", description: "비전과 창의성의 만남. 서로를 자극합니다." },
    "INFJ": { type1: "ENTJ", type2: "INFJ", score: 84, title: "이상적 파트너", description: "비전을 공유하며 서로를 보완하는 관계입니다." },
    "INFP": { type1: "ENTJ", type2: "INFP", score: 70, title: "보완 관계", description: "리더십과 이상주의의 만남. 균형이 필요합니다." },
    "ENFJ": { type1: "ENTJ", type2: "ENFJ", score: 80, title: "훌륭한 궁합", description: "카리스마 넘치는 두 리더의 조화입니다." },
    "ENFP": { type1: "ENTJ", type2: "ENFP", score: 78, title: "좋은 관계", description: "열정과 실행력의 만남. 서로를 동기부여합니다." },
    "ISTJ": { type1: "ENTJ", type2: "ISTJ", score: 75, title: "안정적 관계", description: "체계와 실행의 조화. 실용적인 관계입니다." },
    "ISFJ": { type1: "ENTJ", type2: "ISFJ", score: 65, title: "노력 필요", description: "다른 접근 방식. 상호 이해가 필요합니다." },
    "ESTJ": { type1: "ENTJ", type2: "ESTJ", score: 77, title: "강력한 팀", description: "실행력 있는 두 리더의 만남입니다." },
    "ESFJ": { type1: "ENTJ", type2: "ESFJ", score: 68, title: "보완 가능", description: "리더십과 배려심의 조합입니다." },
    "ISTP": { type1: "ENTJ", type2: "ISTP", score: 72, title: "실용적 관계", description: "효율성을 중시하는 두 유형입니다." },
    "ISFP": { type1: "ENTJ", type2: "ISFP", score: 60, title: "도전적 관계", description: "매우 다른 가치관. 이해가 필요합니다." },
    "ESTP": { type1: "ENTJ", type2: "ESTP", score: 74, title: "활동적 관계", description: "행동력 있는 두 유형의 만남입니다." },
    "ESFP": { type1: "ENTJ", type2: "ESFP", score: 62, title: "흥미로운 관계", description: "계획과 즉흥의 만남. 균형이 필요합니다." }
  },

  // ENTP 궁합
  "ENTP": {
    "INTJ": { type1: "ENTP", type2: "INTJ", score: 88, title: "완벽한 궁합", description: "창의성과 전략의 조화. 무한한 가능성을 만듭니다." },
    "INTP": { type1: "ENTP", type2: "INTP", score: 92, title: "천생연분", description: "창의적 사고의 폭발. 서로를 완벽히 이해합니다." },
    "ENTJ": { type1: "ENTP", type2: "ENTJ", score: 85, title: "역동적 관계", description: "비전과 창의성의 만남. 함께 성장합니다." },
    "ENTP": { type1: "ENTP", type2: "ENTP", score: 80, title: "흥미진진한 관계", description: "끝없는 아이디어와 토론. 지루할 틈이 없습니다." },
    "INFJ": { type1: "ENTP", type2: "INFJ", score: 90, title: "이상적 파트너", description: "직관과 창의성의 완벽한 조화입니다." },
    "INFP": { type1: "ENTP", type2: "INFP", score: 83, title: "좋은 궁합", description: "이상주의와 창의성을 공유합니다." },
    "ENFJ": { type1: "ENTP", type2: "ENFJ", score: 82, title: "훌륭한 관계", description: "비전과 열정의 만남. 서로를 동기부여합니다." },
    "ENFP": { type1: "ENTP", type2: "ENFP", score: 85, title: "완벽한 조합", description: "창의성과 열정의 폭발. 최고의 궁합입니다." },
    "ISTJ": { type1: "ENTP", type2: "ISTJ", score: 60, title: "도전적 관계", description: "매우 다른 접근 방식. 많은 노력이 필요합니다." },
    "ISFJ": { type1: "ENTP", type2: "ISFJ", score: 55, title: "어려운 관계", description: "정반대의 성향. 이해와 타협이 필요합니다." },
    "ESTJ": { type1: "ENTP", type2: "ESTJ", score: 65, title: "긴장 관계", description: "전통과 혁신의 충돌. 상호 존중이 필요합니다." },
    "ESFJ": { type1: "ENTP", type2: "ESFJ", score: 58, title: "상반된 관계", description: "다른 가치관. 많은 배려가 필요합니다." },
    "ISTP": { type1: "ENTP", type2: "ISTP", score: 75, title: "흥미로운 관계", description: "논리적 사고를 공유하며 서로를 자극합니다." },
    "ISFP": { type1: "ENTP", type2: "ISFP", score: 68, title: "보완 가능", description: "다른 관점이 서로를 풍부하게 만듭니다." },
    "ESTP": { type1: "ENTP", type2: "ESTP", score: 78, title: "활발한 관계", description: "에너지 넘치는 두 유형의 만남입니다." },
    "ESFP": { type1: "ENTP", type2: "ESFP", score: 72, title: "즐거운 관계", description: "즉흥성과 창의성의 조합입니다." }
  },

  // INFJ 궁합
  "INFJ": {
    "INTJ": { type1: "INFJ", type2: "INTJ", score: 80, title: "이상적 관계", description: "직관적인 두 영혼의 깊은 이해입니다." },
    "INTP": { type1: "INFJ", type2: "INTP", score: 87, title: "천생연분", description: "직관과 논리의 완벽한 조화입니다." },
    "ENTJ": { type1: "INFJ", type2: "ENTJ", score: 84, title: "이상적 파트너", description: "비전을 공유하는 강력한 조합입니다." },
    "ENTP": { type1: "INFJ", type2: "ENTP", score: 90, title: "완벽한 궁합", description: "서로를 완성시키는 최고의 관계입니다." },
    "INFJ": { type1: "INFJ", type2: "INFJ", score: 78, title: "깊은 이해", description: "서로를 완벽히 이해하는 관계입니다." },
    "INFP": { type1: "INFJ", type2: "INFP", score: 85, title: "이상적 관계", description: "이상주의를 공유하는 아름다운 관계입니다." },
    "ENFJ": { type1: "INFJ", type2: "ENFJ", score: 82, title: "훌륭한 조합", description: "공감과 비전을 공유합니다." },
    "ENFP": { type1: "INFJ", type2: "ENFP", score: 95, title: "천생연분", description: "가장 완벽한 궁합. 서로를 완성합니다." },
    "ISTJ": { type1: "INFJ", type2: "ISTJ", score: 68, title: "보완 관계", description: "다른 접근이지만 균형을 이룰 수 있습니다." },
    "ISFJ": { type1: "INFJ", type2: "ISFJ", score: 75, title: "안정적 관계", description: "배려심을 공유하며 서로를 돕습니다." },
    "ESTJ": { type1: "INFJ", type2: "ESTJ", score: 62, title: "도전적 관계", description: "다른 가치관. 이해가 필요합니다." },
    "ESFJ": { type1: "INFJ", type2: "ESFJ", score: 70, title: "좋은 관계", description: "배려심을 공유하며 조화를 이룹니다." },
    "ISTP": { type1: "INFJ", type2: "ISTP", score: 65, title: "흥미로운 관계", description: "매우 다른 성향이지만 배울 점이 있습니다." },
    "ISFP": { type1: "INFJ", type2: "ISFP", score: 77, title: "감성적 관계", description: "감성을 공유하며 서로를 이해합니다." },
    "ESTP": { type1: "INFJ", type2: "ESTP", score: 58, title: "상반된 관계", description: "정반대의 에너지. 많은 노력이 필요합니다." },
    "ESFP": { type1: "INFJ", type2: "ESFP", score: 63, title: "노력 필요", description: "다른 생활 방식. 타협이 필요합니다." }
  },

  // INFP 궁합
  "INFP": {
    "INTJ": { type1: "INFP", type2: "INTJ", score: 70, title: "보완 관계", description: "논리와 감성의 균형을 이룹니다." },
    "INTP": { type1: "INFP", type2: "INTP", score: 75, title: "좋은 관계", description: "이상주의를 공유하며 서로를 이해합니다." },
    "ENTJ": { type1: "INFP", type2: "ENTJ", score: 70, title: "보완 가능", description: "리더십과 이상주의의 만남입니다." },
    "ENTP": { type1: "INFP", type2: "ENTP", score: 83, title: "좋은 궁합", description: "창의성과 이상주의의 조화입니다." },
    "INFJ": { type1: "INFP", type2: "INFJ", score: 85, title: "이상적 관계", description: "깊은 공감과 이해를 나눕니다." },
    "INFP": { type1: "INFP", type2: "INFP", score: 80, title: "완벽한 이해", description: "서로를 완벽히 이해하는 관계입니다." },
    "ENFJ": { type1: "INFP", type2: "ENFJ", score: 88, title: "천생연분", description: "이상과 열정의 아름다운 조화입니다." },
    "ENFP": { type1: "INFP", type2: "ENFP", score: 90, title: "완벽한 궁합", description: "감성과 열정의 완벽한 만남입니다." },
    "ISTJ": { type1: "INFP", type2: "ISTJ", score: 62, title: "도전적 관계", description: "매우 다른 접근. 이해가 필요합니다." },
    "ISFJ": { type1: "INFP", type2: "ISFJ", score: 72, title: "안정적 관계", description: "배려심을 공유하며 서로를 돕습니다." },
    "ESTJ": { type1: "INFP", type2: "ESTJ", score: 55, title: "어려운 관계", description: "정반대의 가치관. 많은 노력이 필요합니다." },
    "ESFJ": { type1: "INFP", type2: "ESFJ", score: 65, title: "노력 필요", description: "다른 우선순위. 타협이 중요합니다." },
    "ISTP": { type1: "INFP", type2: "ISTP", score: 68, title: "흥미로운 관계", description: "다른 관점이 서로를 보완합니다." },
    "ISFP": { type1: "INFP", type2: "ISFP", score: 82, title: "감성적 조화", description: "감성과 예술성을 공유합니다." },
    "ESTP": { type1: "INFP", type2: "ESTP", score: 60, title: "상반된 관계", description: "매우 다른 에너지. 이해가 필요합니다." },
    "ESFP": { type1: "INFP", type2: "ESFP", score: 70, title: "즐거운 관계", description: "감성을 공유하며 즐거움을 찾습니다." }
  },

  // ENFJ 궁합
  "ENFJ": {
    "INTJ": { type1: "ENFJ", type2: "INTJ", score: 78, title: "좋은 궁합", description: "전략과 공감의 조화입니다." },
    "INTP": { type1: "ENFJ", type2: "INTP", score: 80, title: "균형잡힌 관계", description: "논리와 감성의 완벽한 균형입니다." },
    "ENTJ": { type1: "ENFJ", type2: "ENTJ", score: 80, title: "훌륭한 조합", description: "두 리더의 카리스마 넘치는 만남입니다." },
    "ENTP": { type1: "ENFJ", type2: "ENTP", score: 82, title: "역동적 관계", description: "비전과 열정의 만남입니다." },
    "INFJ": { type1: "ENFJ", type2: "INFJ", score: 82, title: "깊은 이해", description: "공감과 비전을 완벽히 공유합니다." },
    "INFP": { type1: "ENFJ", type2: "INFP", score: 88, title: "천생연분", description: "이상과 열정의 아름다운 조화입니다." },
    "ENFJ": { type1: "ENFJ", type2: "ENFJ", score: 77, title: "열정적 관계", description: "서로를 이해하고 동기부여합니다." },
    "ENFP": { type1: "ENFJ", type2: "ENFP", score: 85, title: "완벽한 궁합", description: "열정과 카리스마의 폭발적 조합입니다." },
    "ISTJ": { type1: "ENFJ", type2: "ISTJ", score: 68, title: "보완 관계", description: "다른 접근이지만 균형을 이룹니다." },
    "ISFJ": { type1: "ENFJ", type2: "ISFJ", score: 75, title: "안정적 관계", description: "배려심을 공유하며 조화롭습니다." },
    "ESTJ": { type1: "ENFJ", type2: "ESTJ", score: 72, title: "실용적 관계", description: "리더십을 공유하며 목표를 향해 나아갑니다." },
    "ESFJ": { type1: "ENFJ", type2: "ESFJ", score: 78, title: "좋은 관계", description: "사교성과 배려심을 공유합니다." },
    "ISTP": { type1: "ENFJ", type2: "ISTP", score: 65, title: "도전적 관계", description: "다른 가치관. 이해가 필요합니다." },
    "ISFP": { type1: "ENFJ", type2: "ISFP", score: 73, title: "감성적 관계", description: "감성을 공유하며 서로를 돕습니다." },
    "ESTP": { type1: "ENFJ", type2: "ESTP", score: 70, title: "활발한 관계", description: "에너지를 공유하며 즐겁게 지냅니다." },
    "ESFP": { type1: "ENFJ", type2: "ESFP", score: 75, title: "즐거운 관계", description: "사교성과 열정을 공유합니다." }
  },

  // ENFP 궁합
  "ENFP": {
    "INTJ": { type1: "ENFP", type2: "INTJ", score: 90, title: "천생연분", description: "흑백논리와 무지개 감성의 완벽한 조화입니다." },
    "INTP": { type1: "ENFP", type2: "INTP", score: 88, title: "이상적 관계", description: "창의성과 호기심의 완벽한 만남입니다." },
    "ENTJ": { type1: "ENFP", type2: "ENTJ", score: 78, title: "좋은 관계", description: "열정과 실행력의 조화입니다." },
    "ENTP": { type1: "ENFP", type2: "ENTP", score: 85, title: "완벽한 조합", description: "창의성과 열정의 폭발입니다." },
    "INFJ": { type1: "ENFP", type2: "INFJ", score: 95, title: "천생연분", description: "가장 완벽한 궁합. 서로를 완성합니다." },
    "INFP": { type1: "ENFP", type2: "INFP", score: 90, title: "완벽한 궁합", description: "감성과 열정의 아름다운 조화입니다." },
    "ENFJ": { type1: "ENFP", type2: "ENFJ", score: 85, title: "이상적 파트너", description: "열정과 카리스마의 완벽한 만남입니다." },
    "ENFP": { type1: "ENFP", type2: "ENFP", score: 82, title: "열정적 관계", description: "끝없는 열정과 창의성을 공유합니다." },
    "ISTJ": { type1: "ENFP", type2: "ISTJ", score: 60, title: "도전적 관계", description: "정반대의 성향. 많은 노력이 필요합니다." },
    "ISFJ": { type1: "ENFP", type2: "ISFJ", score: 68, title: "보완 가능", description: "다른 접근이지만 서로를 보완합니다." },
    "ESTJ": { type1: "ENFP", type2: "ESTJ", score: 62, title: "긴장 관계", description: "매우 다른 가치관. 타협이 필요합니다." },
    "ESFJ": { type1: "ENFP", type2: "ESFJ", score: 72, title: "좋은 관계", description: "사교성을 공유하며 즐겁게 지냅니다." },
    "ISTP": { type1: "ENFP", type2: "ISTP", score: 70, title: "흥미로운 관계", description: "다른 관점이 서로를 자극합니다." },
    "ISFP": { type1: "ENFP", type2: "ISFP", score: 78, title: "감성적 조화", description: "감성과 창의성을 공유합니다." },
    "ESTP": { type1: "ENFP", type2: "ESTP", score: 75, title: "활발한 관계", description: "에너지 넘치는 즐거운 관계입니다." },
    "ESFP": { type1: "ENFP", type2: "ESFP", score: 80, title: "즐거운 궁합", description: "열정과 즉흥성의 완벽한 조화입니다." }
  },

  // ISTJ 궁합
  "ISTJ": {
    "INTJ": { type1: "ISTJ", type2: "INTJ", score: 72, title: "안정적 관계", description: "체계적인 두 성향의 만남입니다." },
    "INTP": { type1: "ISTJ", type2: "INTP", score: 68, title: "차이가 있는 관계", description: "다른 접근 방식이지만 존중 가능합니다." },
    "ENTJ": { type1: "ISTJ", type2: "ENTJ", score: 75, title: "실용적 관계", description: "체계와 실행의 조화입니다." },
    "ENTP": { type1: "ISTJ", type2: "ENTP", score: 60, title: "도전적 관계", description: "매우 다른 접근. 많은 노력이 필요합니다." },
    "INFJ": { type1: "ISTJ", type2: "INFJ", score: 68, title: "보완 관계", description: "다른 접근이지만 균형을 이룹니다." },
    "INFP": { type1: "ISTJ", type2: "INFP", score: 62, title: "도전적 관계", description: "매우 다른 가치관. 이해가 필요합니다." },
    "ENFJ": { type1: "ISTJ", type2: "ENFJ", score: 68, title: "보완 가능", description: "다른 강점이 서로를 보완합니다." },
    "ENFP": { type1: "ISTJ", type2: "ENFP", score: 60, title: "상반된 관계", description: "정반대의 성향. 많은 노력이 필요합니다." },
    "ISTJ": { type1: "ISTJ", type2: "ISTJ", score: 77, title: "안정적 관계", description: "서로를 이해하고 존중합니다." },
    "ISFJ": { type1: "ISTJ", type2: "ISFJ", score: 80, title: "좋은 궁합", description: "책임감과 배려심을 공유합니다." },
    "ESTJ": { type1: "ISTJ", type2: "ESTJ", score: 85, title: "완벽한 조합", description: "실용성과 체계를 완벽히 공유합니다." },
    "ESFJ": { type1: "ISTJ", type2: "ESFJ", score: 78, title: "안정적 관계", description: "책임감을 공유하며 조화롭습니다." },
    "ISTP": { type1: "ISTJ", type2: "ISTP", score: 73, title: "편안한 관계", description: "논리적 사고를 공유합니다." },
    "ISFP": { type1: "ISTJ", type2: "ISFP", score: 70, title: "보완 관계", description: "다른 접근이지만 서로를 보완합니다." },
    "ESTP": { type1: "ISTJ", type2: "ESTP", score: 72, title: "실용적 관계", description: "현실적인 접근을 공유합니다." },
    "ESFP": { type1: "ISTJ", type2: "ESFP", score: 65, title: "도전적 관계", description: "다른 생활 방식. 타협이 필요합니다." }
  },

  // ISFJ 궁합
  "ISFJ": {
    "INTJ": { type1: "ISFJ", type2: "INTJ", score: 65, title: "노력 필요", description: "다른 접근이지만 상호 존중 가능합니다." },
    "INTP": { type1: "ISFJ", type2: "INTP", score: 60, title: "도전적 관계", description: "매우 다른 성향. 이해가 필요합니다." },
    "ENTJ": { type1: "ISFJ", type2: "ENTJ", score: 65, title: "보완 가능", description: "다른 강점이 서로를 보완합니다." },
    "ENTP": { type1: "ISFJ", type2: "ENTP", score: 55, title: "어려운 관계", description: "정반대의 성향. 많은 노력이 필요합니다." },
    "INFJ": { type1: "ISFJ", type2: "INFJ", score: 75, title: "안정적 관계", description: "배려심을 공유하며 서로를 돕습니다." },
    "INFP": { type1: "ISFJ", type2: "INFP", score: 72, title: "좋은 관계", description: "감성과 배려심을 공유합니다." },
    "ENFJ": { type1: "ISFJ", type2: "ENFJ", score: 75, title: "안정적 관계", description: "배려심을 공유하며 조화롭습니다." },
    "ENFP": { type1: "ISFJ", type2: "ENFP", score: 68, title: "보완 관계", description: "다른 접근이지만 서로를 보완합니다." },
    "ISTJ": { type1: "ISFJ", type2: "ISTJ", score: 80, title: "완벽한 조합", description: "책임감과 체계를 공유합니다." },
    "ISFJ": { type1: "ISFJ", type2: "ISFJ", score: 78, title: "안정적 관계", description: "서로를 완벽히 이해합니다." },
    "ESTJ": { type1: "ISFJ", type2: "ESTJ", score: 82, title: "좋은 궁합", description: "책임감과 실용성을 공유합니다." },
    "ESFJ": { type1: "ISFJ", type2: "ESFJ", score: 88, title: "천생연분", description: "배려심과 사교성의 완벽한 조화입니다." },
    "ISTP": { type1: "ISFJ", type2: "ISTP", score: 70, title: "보완 가능", description: "다른 관점이 서로를 보완합니다." },
    "ISFP": { type1: "ISFJ", type2: "ISFP", score: 77, title: "감성적 조화", description: "감성과 배려심을 공유합니다." },
    "ESTP": { type1: "ISFJ", type2: "ESTP", score: 68, title: "흥미로운 관계", description: "다른 에너지지만 배울 점이 있습니다." },
    "ESFP": { type1: "ISFJ", type2: "ESFP", score: 73, title: "즐거운 관계", description: "감성을 공유하며 즐겁게 지냅니다." }
  },

  // ESTJ 궁합
  "ESTJ": {
    "INTJ": { type1: "ESTJ", type2: "INTJ", score: 68, title: "실용적 관계", description: "목표 달성에 집중합니다." },
    "INTP": { type1: "ESTJ", type2: "INTP", score: 63, title: "도전적 관계", description: "실용성과 이론의 충돌. 타협이 필요합니다." },
    "ENTJ": { type1: "ESTJ", type2: "ENTJ", score: 77, title: "강력한 팀", description: "실행력 있는 두 리더의 만남입니다." },
    "ENTP": { type1: "ESTJ", type2: "ENTP", score: 65, title: "긴장 관계", description: "전통과 혁신의 충돌. 존중이 필요합니다." },
    "INFJ": { type1: "ESTJ", type2: "INFJ", score: 62, title: "도전적 관계", description: "다른 가치관. 이해가 필요합니다." },
    "INFP": { type1: "ESTJ", type2: "INFP", score: 55, title: "어려운 관계", description: "정반대의 가치관. 많은 노력이 필요합니다." },
    "ENFJ": { type1: "ESTJ", type2: "ENFJ", score: 72, title: "좋은 관계", description: "리더십을 공유하며 목표를 향해 나아갑니다." },
    "ENFP": { type1: "ESTJ", type2: "ENFP", score: 62, title: "상반된 관계", description: "매우 다른 가치관. 타협이 필요합니다." },
    "ISTJ": { type1: "ESTJ", type2: "ISTJ", score: 85, title: "완벽한 조합", description: "체계와 실용성을 완벽히 공유합니다." },
    "ISFJ": { type1: "ESTJ", type2: "ISFJ", score: 82, title: "안정적 관계", description: "책임감과 실용성을 공유합니다." },
    "ESTJ": { type1: "ESTJ", type2: "ESTJ", score: 80, title: "강력한 파트너십", description: "서로를 이해하고 존중합니다." },
    "ESFJ": { type1: "ESTJ", type2: "ESFJ", score: 83, title: "좋은 궁합", description: "책임감과 사교성을 공유합니다." },
    "ISTP": { type1: "ESTJ", type2: "ISTP", score: 75, title: "실용적 관계", description: "효율성을 중시하는 관계입니다." },
    "ISFP": { type1: "ESTJ", type2: "ISFP", score: 65, title: "도전적 관계", description: "다른 우선순위. 이해가 필요합니다." },
    "ESTP": { type1: "ESTJ", type2: "ESTP", score: 78, title: "활동적 관계", description: "행동력을 공유하며 목표를 달성합니다." },
    "ESFP": { type1: "ESTJ", type2: "ESFP", score: 70, title: "보완 가능", description: "다른 접근이지만 균형을 이룹니다." }
  },

  // ESFJ 궁합
  "ESFJ": {
    "INTJ": { type1: "ESFJ", type2: "INTJ", score: 55, title: "도전적 관계", description: "매우 다른 가치관. 이해가 필요합니다." },
    "INTP": { type1: "ESFJ", type2: "INTP", score: 52, title: "어려운 관계", description: "정반대의 성향. 많은 노력이 필요합니다." },
    "ENTJ": { type1: "ESFJ", type2: "ENTJ", score: 68, title: "보완 가능", description: "리더십과 배려심의 조합입니다." },
    "ENTP": { type1: "ESFJ", type2: "ENTP", score: 58, title: "상반된 관계", description: "다른 가치관. 많은 배려가 필요합니다." },
    "INFJ": { type1: "ESFJ", type2: "INFJ", score: 70, title: "좋은 관계", description: "배려심을 공유하며 조화를 이룹니다." },
    "INFP": { type1: "ESFJ", type2: "INFP", score: 65, title: "노력 필요", description: "다른 우선순위. 타협이 중요합니다." },
    "ENFJ": { type1: "ESFJ", type2: "ENFJ", score: 78, title: "좋은 관계", description: "사교성과 배려심을 공유합니다." },
    "ENFP": { type1: "ESFJ", type2: "ENFP", score: 72, title: "즐거운 관계", description: "사교성을 공유하며 즐겁게 지냅니다." },
    "ISTJ": { type1: "ESFJ", type2: "ISTJ", score: 78, title: "안정적 관계", description: "책임감을 공유하며 조화롭습니다." },
    "ISFJ": { type1: "ESFJ", type2: "ISFJ", score: 88, title: "천생연분", description: "배려심과 책임감의 완벽한 조화입니다." },
    "ESTJ": { type1: "ESFJ", type2: "ESTJ", score: 83, title: "좋은 궁합", description: "책임감과 사교성을 공유합니다." },
    "ESFJ": { type1: "ESFJ", type2: "ESFJ", score: 80, title: "조화로운 관계", description: "서로를 완벽히 이해합니다." },
    "ISTP": { type1: "ESFJ", type2: "ISTP", score: 63, title: "도전적 관계", description: "다른 접근 방식. 이해가 필요합니다." },
    "ISFP": { type1: "ESFJ", type2: "ISFP", score: 75, title: "감성적 관계", description: "감성을 공유하며 서로를 돕습니다." },
    "ESTP": { type1: "ESFJ", type2: "ESTP", score: 73, title: "활발한 관계", description: "사교성을 공유하며 즐겁게 지냅니다." },
    "ESFP": { type1: "ESFJ", type2: "ESFP", score: 85, title: "완벽한 조합", description: "사교성과 열정의 완벽한 만남입니다." }
  },

  // ISTP 궁합
  "ISTP": {
    "INTJ": { type1: "ISTP", type2: "INTJ", score: 73, title: "편안한 관계", description: "논리적 사고를 공유하며 서로를 존중합니다." },
    "INTP": { type1: "ISTP", type2: "INTP", score: 78, title: "좋은 관계", description: "논리적 사고를 공유하며 서로를 이해합니다." },
    "ENTJ": { type1: "ISTP", type2: "ENTJ", score: 72, title: "실용적 관계", description: "효율성을 중시하는 관계입니다." },
    "ENTP": { type1: "ISTP", type2: "ENTP", score: 75, title: "흥미로운 관계", description: "논리적 사고를 공유하며 서로를 자극합니다." },
    "INFJ": { type1: "ISTP", type2: "INFJ", score: 65, title: "도전적 관계", description: "매우 다른 성향이지만 배울 점이 있습니다." },
    "INFP": { type1: "ISTP", type2: "INFP", score: 68, title: "보완 가능", description: "다른 관점이 서로를 보완합니다." },
    "ENFJ": { type1: "ISTP", type2: "ENFJ", score: 65, title: "노력 필요", description: "다른 가치관. 이해가 필요합니다." },
    "ENFP": { type1: "ISTP", type2: "ENFP", score: 70, title: "흥미로운 관계", description: "다른 관점이 서로를 자극합니다." },
    "ISTJ": { type1: "ISTP", type2: "ISTJ", score: 73, title: "안정적 관계", description: "논리적 사고를 공유합니다." },
    "ISFJ": { type1: "ISTP", type2: "ISFJ", score: 70, title: "보완 관계", description: "다른 관점이 서로를 보완합니다." },
    "ESTJ": { type1: "ISTP", type2: "ESTJ", score: 75, title: "실용적 관계", description: "효율성을 중시합니다." },
    "ESFJ": { type1: "ISTP", type2: "ESFJ", score: 63, title: "도전적 관계", description: "다른 접근 방식. 이해가 필요합니다." },
    "ISTP": { type1: "ISTP", type2: "ISTP", score: 77, title: "편안한 관계", description: "서로를 완벽히 이해합니다." },
    "ISFP": { type1: "ISTP", type2: "ISFP", score: 75, title: "조화로운 관계", description: "유연성을 공유하며 서로를 존중합니다." },
    "ESTP": { type1: "ISTP", type2: "ESTP", score: 88, title: "완벽한 궁합", description: "실용성과 행동력의 완벽한 조화입니다." },
    "ESFP": { type1: "ISTP", type2: "ESFP", score: 80, title: "즐거운 관계", description: "즉흥성과 유연성을 공유합니다." }
  },

  // ISFP 궁합
  "ISFP": {
    "INTJ": { type1: "ISFP", type2: "INTJ", score: 62, title: "보완 가능", description: "감성과 이성의 만남. 이해가 필요합니다." },
    "INTP": { type1: "ISFP", type2: "INTP", score: 65, title: "흥미로운 관계", description: "다른 관점이 서로를 보완합니다." },
    "ENTJ": { type1: "ISFP", type2: "ENTJ", score: 60, title: "도전적 관계", description: "매우 다른 가치관. 이해가 필요합니다." },
    "ENTP": { type1: "ISFP", type2: "ENTP", score: 68, title: "보완 관계", description: "다른 관점이 서로를 풍부하게 만듭니다." },
    "INFJ": { type1: "ISFP", type2: "INFJ", score: 77, title: "감성적 관계", description: "감성을 공유하며 서로를 이해합니다." },
    "INFP": { type1: "ISFP", type2: "INFP", score: 82, title: "감성적 조화", description: "감성과 예술성을 완벽히 공유합니다." },
    "ENFJ": { type1: "ISFP", type2: "ENFJ", score: 73, title: "좋은 관계", description: "감성을 공유하며 서로를 돕습니다." },
    "ENFP": { type1: "ISFP", type2: "ENFP", score: 78, title: "창의적 조화", description: "감성과 창의성을 공유합니다." },
    "ISTJ": { type1: "ISFP", type2: "ISTJ", score: 70, title: "보완 관계", description: "다른 접근이지만 서로를 보완합니다." },
    "ISFJ": { type1: "ISFP", type2: "ISFJ", score: 77, title: "안정적 관계", description: "감성과 배려심을 공유합니다." },
    "ESTJ": { type1: "ISFP", type2: "ESTJ", score: 65, title: "도전적 관계", description: "다른 우선순위. 이해가 필요합니다." },
    "ESFJ": { type1: "ISFP", type2: "ESFJ", score: 75, title: "좋은 관계", description: "감성을 공유하며 서로를 돕습니다." },
    "ISTP": { type1: "ISFP", type2: "ISTP", score: 75, title: "편안한 관계", description: "유연성을 공유하며 서로를 존중합니다." },
    "ISFP": { type1: "ISFP", type2: "ISFP", score: 80, title: "감성적 조화", description: "서로를 완벽히 이해합니다." },
    "ESTP": { type1: "ISFP", type2: "ESTP", score: 83, title: "완벽한 조합", description: "즉흥성과 감성의 아름다운 조화입니다." },
    "ESFP": { type1: "ISFP", type2: "ESFP", score: 90, title: "천생연분", description: "감성과 즐거움의 완벽한 궁합입니다." }
  },

  // ESTP 궁합
  "ESTP": {
    "INTJ": { type1: "ESTP", type2: "INTJ", score: 60, title: "흥미로운 관계", description: "즉흥성과 계획성의 충돌. 서로에게 새로운 관점을 제공합니다." },
    "INTP": { type1: "ESTP", type2: "INTP", score: 70, title: "역동적 관계", description: "이론과 실전의 만남. 서로에게 배울 점이 많습니다." },
    "ENTJ": { type1: "ESTP", type2: "ENTJ", score: 74, title: "활동적 관계", description: "행동력 있는 두 유형의 만남입니다." },
    "ENTP": { type1: "ESTP", type2: "ENTP", score: 78, title: "활발한 관계", description: "에너지 넘치는 두 유형의 만남입니다." },
    "INFJ": { type1: "ESTP", type2: "INFJ", score: 58, title: "상반된 관계", description: "정반대의 에너지. 많은 노력이 필요합니다." },
    "INFP": { type1: "ESTP", type2: "INFP", score: 60, title: "도전적 관계", description: "매우 다른 에너지. 이해가 필요합니다." },
    "ENFJ": { type1: "ESTP", type2: "ENFJ", score: 70, title: "활발한 관계", description: "에너지를 공유하며 즐겁게 지냅니다." },
    "ENFP": { type1: "ESTP", type2: "ENFP", score: 75, title: "즐거운 관계", description: "에너지 넘치는 즐거운 관계입니다." },
    "ISTJ": { type1: "ESTP", type2: "ISTJ", score: 72, title: "실용적 관계", description: "현실적인 접근을 공유합니다." },
    "ISFJ": { type1: "ESTP", type2: "ISFJ", score: 68, title: "보완 가능", description: "다른 에너지지만 배울 점이 있습니다." },
    "ESTJ": { type1: "ESTP", type2: "ESTJ", score: 78, title: "활동적 관계", description: "행동력을 공유하며 목표를 달성합니다." },
    "ESFJ": { type1: "ESTP", type2: "ESFJ", score: 73, title: "사교적 관계", description: "사교성을 공유하며 즐겁게 지냅니다." },
    "ISTP": { type1: "ESTP", type2: "ISTP", score: 88, title: "완벽한 궁합", description: "실용성과 행동력의 완벽한 조화입니다." },
    "ISFP": { type1: "ESTP", type2: "ISFP", score: 83, title: "이상적 관계", description: "즉흥성과 감성의 아름다운 조화입니다." },
    "ESTP": { type1: "ESTP", type2: "ESTP", score: 82, title: "활력 넘치는 관계", description: "서로를 완벽히 이해합니다." },
    "ESFP": { type1: "ESTP", type2: "ESFP", score: 92, title: "천생연분", description: "즉흥성과 열정의 완벽한 궁합입니다." }
  },

  // ESFP 궁합
  "ESFP": {
    "INTJ": { type1: "ESFP", type2: "INTJ", score: 50, title: "최악의 궁합", description: "정반대의 성향. 많은 노력과 타협이 필요합니다." },
    "INTP": { type1: "ESFP", type2: "INTP", score: 55, title: "상반된 관계", description: "매우 다른 에너지. 이해하려는 노력이 필요합니다." },
    "ENTJ": { type1: "ESFP", type2: "ENTJ", score: 62, title: "흥미로운 관계", description: "계획과 즉흥의 만남. 균형이 필요합니다." },
    "ENTP": { type1: "ESFP", type2: "ENTP", score: 72, title: "즐거운 관계", description: "즉흥성과 창의성의 조합입니다." },
    "INFJ": { type1: "ESFP", type2: "INFJ", score: 63, title: "노력 필요", description: "다른 생활 방식. 타협이 필요합니다." },
    "INFP": { type1: "ESFP", type2: "INFP", score: 70, title: "감성적 관계", description: "감성을 공유하며 즐거움을 찾습니다." },
    "ENFJ": { type1: "ESFP", type2: "ENFJ", score: 75, title: "좋은 관계", description: "사교성과 열정을 공유합니다." },
    "ENFP": { type1: "ESFP", type2: "ENFP", score: 80, title: "완벽한 조합", description: "열정과 즐거움의 완벽한 조화입니다." },
    "ISTJ": { type1: "ESFP", type2: "ISTJ", score: 65, title: "도전적 관계", description: "다른 생활 방식. 타협이 필요합니다." },
    "ISFJ": { type1: "ESFP", type2: "ISFJ", score: 73, title: "안정적 관계", description: "감성을 공유하며 즐겁게 지냅니다." },
    "ESTJ": { type1: "ESFP", type2: "ESTJ", score: 70, title: "보완 가능", description: "다른 접근이지만 균형을 이룹니다." },
    "ESFJ": { type1: "ESFP", type2: "ESFJ", score: 85, title: "이상적 관계", description: "사교성과 열정의 완벽한 만남입니다." },
    "ISTP": { type1: "ESFP", type2: "ISTP", score: 80, title: "즐거운 관계", description: "즉흥성과 유연성을 공유합니다." },
    "ISFP": { type1: "ESFP", type2: "ISFP", score: 90, title: "천생연분", description: "감성과 즐거움의 완벽한 궁합입니다." },
    "ESTP": { type1: "ESFP", type2: "ESTP", score: 92, title: "완벽한 궁합", description: "즉흥성과 열정의 완벽한 조화입니다." },
    "ESFP": { type1: "ESFP", type2: "ESFP", score: 85, title: "즐거운 동반자", description: "서로를 완벽히 이해하며 즐겁게 지냅니다." }
  }
};

export const getCompatibility = (type1: string, type2: string): Compatibility | null => {
  if (compatibilityData[type1] && compatibilityData[type1][type2]) {
    return compatibilityData[type1][type2];
  }
  return null;
};
