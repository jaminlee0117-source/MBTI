// 중앙 데이터 관리 파일
export { mbtiTypes, getMBTIType, type MBTIType } from './mbti-types';
export { compatibilityData, getCompatibility, type Compatibility } from './compatibility';
export { celebritiesByMBTI, getCelebrities, type Celebrity } from './celebrities';
export { externalLinks, getLinksByCategory, getAllCategories, type ExternalLink } from './external-links';

import { compatibilityData } from './compatibility';
import { celebritiesByMBTI } from './celebrities';

// MBTI 유형 목록 (드롭다운에서 사용)
export const MBTI_LIST = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP'
] as const;

export type MBTITypeString = typeof MBTI_LIST[number];

// 데이터 검증 함수
export function validateData(): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // MBTI 타입 개수 검증
  if (MBTI_LIST.length !== 16) {
    errors.push(`MBTI 타입이 16개가 아닙니다. 현재: ${MBTI_LIST.length}개`);
  }

  // 궁합 데이터 검증
  let compatibilityCount = 0;
  MBTI_LIST.forEach(type1 => {
    if (!compatibilityData[type1]) {
      errors.push(`${type1}의 궁합 데이터가 없습니다.`);
      return;
    }

    MBTI_LIST.forEach(type2 => {
      if (!compatibilityData[type1][type2]) {
        errors.push(`${type1}-${type2} 궁합 데이터가 없습니다.`);
      } else {
        compatibilityCount++;
      }
    });
  });

  if (compatibilityCount !== 256) {
    errors.push(`궁합 데이터가 256개가 아닙니다. 현재: ${compatibilityCount}개`);
  }

  // 유명인 데이터 검증
  MBTI_LIST.forEach(type => {
    if (!celebritiesByMBTI[type]) {
      errors.push(`${type}의 유명인 데이터가 없습니다.`);
    } else if (celebritiesByMBTI[type].length < 3) {
      errors.push(`${type}의 유명인 데이터가 3명 미만입니다. 현재: ${celebritiesByMBTI[type].length}명`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}
