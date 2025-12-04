"use client";

import { useState } from "react";
import { mbtiTypes, getCompatibility, type Compatibility } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CompatibilityResult } from "@/components/compatibility-result";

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
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl">MBTI 선택하기</CardTitle>
              <CardDescription>
                각자의 MBTI 유형을 선택하고 궁합을 확인하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* My MBTI Select */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  내 MBTI
                </label>
                <Select value={myMbti} onValueChange={setMyMbti}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="MBTI를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {mbtiTypes.map((type) => (
                      <SelectItem key={type.type} value={type.type}>
                        {type.type} - {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Partner MBTI Select */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  상대방 MBTI
                </label>
                <Select value={partnerMbti} onValueChange={setPartnerMbti}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="MBTI를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {mbtiTypes.map((type) => (
                      <SelectItem key={type.type} value={type.type}>
                        {type.type} - {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Check Button */}
              <Button
                onClick={handleCheckCompatibility}
                className="w-full h-12 text-lg font-semibold"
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
