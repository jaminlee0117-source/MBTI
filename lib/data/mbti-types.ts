export interface MBTIType {
  id: string;
  name: string;
  description: string;
  traits: string[];
}

export const mbtiTypes: MBTIType[] = [
  {
    id: "INTJ",
    name: "전략가",
    description: "상상력이 풍부한 전략가",
    traits: ["분석적", "독립적", "전략적", "완벽주의"]
  },
  {
    id: "INTP",
    name: "논리술사",
    description: "끊임없이 지식을 갈구하는 혁신가",
    traits: ["논리적", "호기심", "창의적", "객관적"]
  },
  {
    id: "ENTJ",
    name: "통솔자",
    description: "대담하고 상상력이 풍부한 리더",
    traits: ["리더십", "결단력", "카리스마", "목표지향적"]
  },
  {
    id: "ENTP",
    name: "변론가",
    description: "똑똑하고 호기심 많은 사색가",
    traits: ["토론", "창의적", "도전적", "유연한"]
  },
  {
    id: "INFJ",
    name: "옹호자",
    description: "조용하고 신비로운 이상주의자",
    traits: ["통찰력", "이상주의", "공감", "헌신적"]
  },
  {
    id: "INFP",
    name: "중재자",
    description: "항상 선을 행할 준비가 된 이상주의자",
    traits: ["이상주의", "감성적", "창의적", "진실된"]
  },
  {
    id: "ENFJ",
    name: "선도자",
    description: "카리스마 넘치는 리더",
    traits: ["카리스마", "공감", "영향력", "사교적"]
  },
  {
    id: "ENFP",
    name: "활동가",
    description: "열정적이고 창의적인 사교가",
    traits: ["열정", "창의적", "사교적", "낙관적"]
  },
  {
    id: "ISTJ",
    name: "현실주의자",
    description: "사실적이고 실용적인 논리주의자",
    traits: ["책임감", "체계적", "신뢰", "실용적"]
  },
  {
    id: "ISFJ",
    name: "수호자",
    description: "헌신적이고 따뜻한 보호자",
    traits: ["헌신적", "배려", "책임감", "세심한"]
  },
  {
    id: "ESTJ",
    name: "경영자",
    description: "뛰어난 관리 능력을 지닌 경영자",
    traits: ["조직력", "결단력", "실용적", "전통적"]
  },
  {
    id: "ESFJ",
    name: "집정관",
    description: "배려심 많고 사교적인 외교관",
    traits: ["사교적", "배려", "협력", "책임감"]
  },
  {
    id: "ISTP",
    name: "장인",
    description: "대담하고 실용적인 실험가",
    traits: ["분석적", "실용적", "유연한", "문제해결"]
  },
  {
    id: "ISFP",
    name: "모험가",
    description: "유연하고 매력적인 예술가",
    traits: ["감성적", "유연한", "예술적", "자유로운"]
  },
  {
    id: "ESTP",
    name: "사업가",
    description: "영리하고 활동적인 모험가",
    traits: ["활동적", "대담한", "사교적", "현실적"]
  },
  {
    id: "ESFP",
    name: "연예인",
    description: "즉흥적이고 열정적인 연예인",
    traits: ["사교적", "즉흥적", "열정", "유머"]
  }
];

export const getMBTIType = (id: string): MBTIType | undefined => {
  return mbtiTypes.find(type => type.id === id);
};
