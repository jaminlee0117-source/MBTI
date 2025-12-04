import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { type Compatibility } from "@/lib/data";

interface CompatibilityResultProps {
  myMbti: string;
  partnerMbti: string;
  compatibility: Compatibility;
}

export function CompatibilityResult({ myMbti, partnerMbti, compatibility }: CompatibilityResultProps) {
  // 점수에 따른 색상 및 메시지 결정
  const getScoreColor = (score: number): string => {
    if (score >= 90) return "bg-green-500";
    if (score >= 75) return "bg-blue-500";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 45) return "bg-orange-500";
    return "bg-red-500";
  };

  const getScoreBadgeVariant = (score: number): "default" | "secondary" | "destructive" | "outline" => {
    if (score >= 75) return "default";
    if (score >= 60) return "secondary";
    if (score >= 45) return "outline";
    return "destructive";
  };

  const getScoreEmoji = (score: number): string => {
    if (score >= 90) return "💯";
    if (score >= 75) return "💕";
    if (score >= 60) return "💛";
    if (score >= 45) return "🤝";
    return "⚠️";
  };

  return (
    <Card className="shadow-xl border-2">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Badge variant="outline" className="text-lg py-2 px-4 font-bold">
            {myMbti}
          </Badge>
          <span className="text-2xl">💖</span>
          <Badge variant="outline" className="text-lg py-2 px-4 font-bold">
            {partnerMbti}
          </Badge>
        </div>
        <CardTitle className="text-3xl font-bold">
          {getScoreEmoji(compatibility.score)} {compatibility.title}
        </CardTitle>
        <CardDescription className="text-lg">
          궁합 점수: <span className="font-bold text-xl">{compatibility.score}점</span> / 100점
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 점수 Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">궁합 지수</span>
            <Badge variant={getScoreBadgeVariant(compatibility.score)}>
              {compatibility.score >= 75 ? "훌륭함" :
               compatibility.score >= 60 ? "좋음" :
               compatibility.score >= 45 ? "보통" : "노력 필요"}
            </Badge>
          </div>
          <Progress value={compatibility.score} className="h-3" />
        </div>

        {/* 궁합 해설 */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-purple-900 rounded-lg p-6">
          <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">
            📝 궁합 분석
          </h3>
          <p className="text-gray-700 dark:text-gray-200 leading-relaxed whitespace-pre-line">
            {compatibility.description}
          </p>
        </div>

        {/* 점수 범례 */}
        <div className="text-xs text-gray-500 dark:text-gray-400 pt-4 border-t">
          <p className="text-center">
            💡 점수 해석: 90점 이상(환상의 궁합), 75점 이상(매우 좋음), 60점 이상(좋음), 45점 이상(보통), 45점 미만(노력 필요)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
