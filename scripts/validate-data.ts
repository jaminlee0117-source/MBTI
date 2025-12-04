import { validateData } from '../lib/data';

console.log('🔍 MBTI 데이터 검증 시작...\n');

const result = validateData();

if (result.isValid) {
  console.log('✅ 모든 데이터가 정상입니다!\n');
  console.log('📊 데이터 요약:');
  console.log('  - MBTI 유형: 16개');
  console.log('  - 궁합 데이터: 256개 (16×16)');
  console.log('  - 유명인 데이터: 각 유형별 최소 3명 이상');
} else {
  console.log('❌ 데이터 검증 실패\n');
  console.log('발견된 오류:');
  result.errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error}`);
  });
  process.exit(1);
}
