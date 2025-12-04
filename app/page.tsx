"use client";

import { useState } from "react";
import { getCompatibility, getCelebrities, type Compatibility } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CompatibilityResult } from "@/components/compatibility-result";
import { MBTISelector } from "@/components/mbti-selector";
import { CelebrityList } from "@/components/celebrity-list";

export default function Home() {
  const [myMbti, setMyMbti] = useState<string>("");
  const [partnerMbti, setPartnerMbti] = useState<string>("");
  const [result, setResult] = useState<Compatibility | null>(null);

  const handleCheckCompatibility = () => {
    if (!myMbti || !partnerMbti) {
      alert("두 MBTI를 모두 선택해주세요!");
      return;
    }

    // 궁합 데이터 조회
    const compatibility = getCompatibility(myMbti, partnerMbti);
    setResult(compatibility);

    // 결과 섹션으로 스크롤
    setTimeout(() => {
      document.getElementById('result-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            💕 MBTI 궁합 파인더
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            두 사람의 MBTI 궁합을 확인해보세요!
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">MBTI 선택하기</CardTitle>
              <CardDescription>
                각자의 MBTI 유형을 선택하고 궁합을 확인하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* My MBTI Selector */}
              <MBTISelector
                value={myMbti}
                onChange={setMyMbti}
                label="내 MBTI"
              />

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white dark:bg-gray-950 px-4 text-sm text-gray-500 dark:text-gray-400">
                    AND
                  </span>
                </div>
              </div>

              {/* Partner MBTI Selector */}
              <MBTISelector
                value={partnerMbti}
                onChange={setPartnerMbti}
                label="상대방 MBTI"
              />

              {/* Check Button */}
              <Button
                onClick={handleCheckCompatibility}
                className="w-full h-14 text-lg font-semibold"
                size="lg"
                disabled={!myMbti || !partnerMbti}
              >
                궁합 확인하기 💖
              </Button>
            </CardContent>
          </Card>

          {/* Compatibility Result Section */}
          {result && (
            <div id="result-section" className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CompatibilityResult
                myMbti={myMbti}
                partnerMbti={partnerMbti}
                compatibility={result}
              />

              {/* Celebrity Lists */}
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <CelebrityList
                  mbtiType={myMbti}
                  celebrities={getCelebrities(myMbti)}
                  title={`${myMbti} 유명인들`}
                />
                <CelebrityList
                  mbtiType={partnerMbti}
                  celebrities={getCelebrities(partnerMbti)}
                  title={`${partnerMbti} 유명인들`}
                />
              </div>

              {/* Reset Button */}
              <div className="mt-6 text-center">
                <Button
                  onClick={() => {
                    setResult(null);
                    setMyMbti("");
                    setPartnerMbti("");
                  }}
                  variant="outline"
                  className="px-8"
                >
                  다시 검사하기 🔄
                </Button>
              </div>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>
              💡 MBTI 유형을 모르신다면?{" "}
              <a
                href="https://www.16personalities.com/ko"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 dark:text-purple-400 hover:underline font-medium"
              >
                무료 검사 하러 가기
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
