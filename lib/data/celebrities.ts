export interface Celebrity {
  name: string;
  description: string;
  category: string;
}

export const celebritiesByMBTI: Record<string, Celebrity[]> = {
  "INTJ": [
    { name: "일론 머스크", description: "테슬라·스페이스X CEO", category: "기업인" },
    { name: "마크 저커버그", description: "메타(페이스북) CEO", category: "기업인" },
    { name: "크리스토퍼 놀란", description: "영화감독 (인터스텔라, 인셉션)", category: "예술가" },
    { name: "아이작 뉴턴", description: "물리학자, 수학자", category: "과학자" },
    { name: "니콜라 테슬라", description: "발명가, 전기공학자", category: "과학자" }
  ],
  "INTP": [
    { name: "알베르트 아인슈타인", description: "이론물리학자", category: "과학자" },
    { name: "빌 게이츠", description: "마이크로소프트 창립자", category: "기업인" },
    { name: "찰스 다윈", description: "생물학자, 진화론 창시자", category: "과학자" },
    { name: "래리 페이지", description: "구글 공동 창립자", category: "기업인" },
    { name: "아브라함 링컨", description: "미국 16대 대통령", category: "정치인" }
  ],
  "ENTJ": [
    { name: "스티브 잡스", description: "애플 공동 창립자", category: "기업인" },
    { name: "마거릿 대처", description: "영국 총리", category: "정치인" },
    { name: "나폴레옹 보나파르트", description: "프랑스 황제", category: "역사적 인물" },
    { name: "율리우스 카이사르", description: "로마 정치가", category: "역사적 인물" },
    { name: "고든 램지", description: "셰프, 방송인", category: "방송인" }
  ],
  "ENTP": [
    { name: "토마스 에디슨", description: "발명가", category: "과학자" },
    { name: "레오나르도 다 빈치", description: "화가, 발명가", category: "예술가" },
    { name: "벤저민 프랭클린", description: "미국 건국의 아버지", category: "역사적 인물" },
    { name: "로버트 다우니 주니어", description: "배우 (아이언맨)", category: "배우" },
    { name: "사라 실버만", description: "코미디언", category: "방송인" }
  ],
  "INFJ": [
    { name: "마틴 루터 킹", description: "인권운동가", category: "사회운동가" },
    { name: "넬슨 만델라", description: "남아공 대통령", category: "정치인" },
    { name: "마더 테레사", description: "가톨릭 수녀", category: "종교인" },
    { name: "칼 융", description: "정신분석학자", category: "학자" },
    { name: "톨킨", description: "작가 (반지의 제왕)", category: "작가" }
  ],
  "INFP": [
    { name: "윌리엄 셰익스피어", description: "극작가, 시인", category: "작가" },
    { name: "빈센트 반 고흐", description: "화가", category: "예술가" },
    { name: "오드리 헵번", description: "배우", category: "배우" },
    { name: "존 레논", description: "비틀즈 멤버", category: "음악가" },
    { name: "J.K. 롤링", description: "작가 (해리포터)", category: "작가" }
  ],
  "ENFJ": [
    { name: "버락 오바마", description: "미국 44대 대통령", category: "정치인" },
    { name: "오프라 윈프리", description: "방송인", category: "방송인" },
    { name: "마야 안젤루", description: "시인, 작가", category: "작가" },
    { name: "벤 애플렉", description: "배우, 감독", category: "배우" },
    { name: "미하일 고르바초프", description: "소련 대통령", category: "정치인" }
  ],
  "ENFP": [
    { name: "월트 디즈니", description: "월트 디즈니 창립자", category: "기업인" },
    { name: "로빈 윌리엄스", description: "배우, 코미디언", category: "배우" },
    { name: "엘렌 드제너러스", description: "방송인", category: "방송인" },
    { name: "윌 스미스", description: "배우", category: "배우" },
    { name: "퀜틴 타란티노", description: "영화감독", category: "예술가" }
  ],
  "ISTJ": [
    { name: "조지 워싱턴", description: "미국 초대 대통령", category: "정치인" },
    { name: "워렌 버핏", description: "투자가", category: "기업인" },
    { name: "안젤라 메르켈", description: "독일 총리", category: "정치인" },
    { name: "나탈리 포트만", description: "배우", category: "배우" },
    { name: "덴젤 워싱턴", description: "배우", category: "배우" }
  ],
  "ISFJ": [
    { name: "마더 테레사", description: "가톨릭 수녀", category: "종교인" },
    { name: "케이트 미들턴", description: "영국 왕세자비", category: "왕족" },
    { name: "비욘세", description: "가수", category: "음악가" },
    { name: "에드 시런", description: "싱어송라이터", category: "음악가" },
    { name: "세레나 윌리엄스", description: "테니스 선수", category: "운동선수" }
  ],
  "ESTJ": [
    { name: "도널드 트럼프", description: "미국 45대 대통령", category: "정치인" },
    { name: "미셸 오바마", description: "전 미국 영부인", category: "정치인" },
    { name: "존 D. 록펠러", description: "기업가", category: "기업인" },
    { name: "헨리 포드", description: "포드 창립자", category: "기업인" },
    { name: "시몬 코웰", description: "방송인, 프로듀서", category: "방송인" }
  ],
  "ESFJ": [
    { name: "테일러 스위프트", description: "가수", category: "음악가" },
    { name: "제니퍼 가너", description: "배우", category: "배우" },
    { name: "빌 클린턴", description: "미국 42대 대통령", category: "정치인" },
    { name: "휴 잭맨", description: "배우", category: "배우" },
    { name: "타이라 뱅크스", description: "모델, 방송인", category: "방송인" }
  ],
  "ISTP": [
    { name: "클린트 이스트우드", description: "배우, 감독", category: "배우" },
    { name: "톰 크루즈", description: "배우", category: "배우" },
    { name: "스티브 잡스", description: "애플 공동 창립자", category: "기업인" },
    { name: "베어 그릴스", description: "모험가, 방송인", category: "방송인" },
    { name: "마이클 조던", description: "농구 선수", category: "운동선수" }
  ],
  "ISFP": [
    { name: "마이클 잭슨", description: "가수", category: "음악가" },
    { name: "브리트니 스피어스", description: "가수", category: "음악가" },
    { name: "밥 딜런", description: "싱어송라이터", category: "음악가" },
    { name: "마릴린 먼로", description: "배우", category: "배우" },
    { name: "데이비드 베컴", description: "축구 선수", category: "운동선수" }
  ],
  "ESTP": [
    { name: "도널드 트럼프", description: "미국 45대 대통령", category: "정치인" },
    { name: "어니스트 헤밍웨이", description: "작가", category: "작가" },
    { name: "브루스 윌리스", description: "배우", category: "배우" },
    { name: "마돈나", description: "가수", category: "음악가" },
    { name: "테디 루즈벨트", description: "미국 26대 대통령", category: "정치인" }
  ],
  "ESFP": [
    { name: "엘비스 프레슬리", description: "가수", category: "음악가" },
    { name: "마릴린 먼로", description: "배우", category: "배우" },
    { name: "제이미 폭스", description: "배우, 코미디언", category: "배우" },
    { name: "애덜 에드킨스", description: "가수", category: "음악가" },
    { name: "매튜 페리", description: "배우 (프렌즈)", category: "배우" }
  ]
};

export const getCelebrities = (mbtiType: string): Celebrity[] => {
  return celebritiesByMBTI[mbtiType] || [];
};
