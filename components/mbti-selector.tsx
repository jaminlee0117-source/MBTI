import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MBTISelectorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
}

// MBTI 유형별 색상 및 이모지
const mbtiStyles: Record<string, { emoji: string; color: string; bgColor: string; hoverColor: string }> = {
  // 분석가 (NT)
  INTJ: { emoji: "🧠", color: "text-purple-700", bgColor: "bg-purple-100", hoverColor: "hover:bg-purple-200" },
  INTP: { emoji: "🔬", color: "text-purple-700", bgColor: "bg-purple-100", hoverColor: "hover:bg-purple-200" },
  ENTJ: { emoji: "👔", color: "text-purple-700", bgColor: "bg-purple-100", hoverColor: "hover:bg-purple-200" },
  ENTP: { emoji: "💡", color: "text-purple-700", bgColor: "bg-purple-100", hoverColor: "hover:bg-purple-200" },

  // 외교관 (NF)
  INFJ: { emoji: "🌟", color: "text-green-700", bgColor: "bg-green-100", hoverColor: "hover:bg-green-200" },
  INFP: { emoji: "🦋", color: "text-green-700", bgColor: "bg-green-100", hoverColor: "hover:bg-green-200" },
  ENFJ: { emoji: "🎭", color: "text-green-700", bgColor: "bg-green-100", hoverColor: "hover:bg-green-200" },
  ENFP: { emoji: "🎨", color: "text-green-700", bgColor: "bg-green-100", hoverColor: "hover:bg-green-200" },

  // 관리자 (SJ)
  ISTJ: { emoji: "📋", color: "text-blue-700", bgColor: "bg-blue-100", hoverColor: "hover:bg-blue-200" },
  ISFJ: { emoji: "🛡️", color: "text-blue-700", bgColor: "bg-blue-100", hoverColor: "hover:bg-blue-200" },
  ESTJ: { emoji: "⚖️", color: "text-blue-700", bgColor: "bg-blue-100", hoverColor: "hover:bg-blue-200" },
  ESFJ: { emoji: "🤗", color: "text-blue-700", bgColor: "bg-blue-100", hoverColor: "hover:bg-blue-200" },

  // 탐험가 (SP)
  ISTP: { emoji: "🔧", color: "text-orange-700", bgColor: "bg-orange-100", hoverColor: "hover:bg-orange-200" },
  ISFP: { emoji: "🎵", color: "text-orange-700", bgColor: "bg-orange-100", hoverColor: "hover:bg-orange-200" },
  ESTP: { emoji: "⚡", color: "text-orange-700", bgColor: "bg-orange-100", hoverColor: "hover:bg-orange-200" },
  ESFP: { emoji: "🎉", color: "text-orange-700", bgColor: "bg-orange-100", hoverColor: "hover:bg-orange-200" },
};

const mbtiGroups = [
  { name: "분석가 (NT)", types: ["INTJ", "INTP", "ENTJ", "ENTP"] },
  { name: "외교관 (NF)", types: ["INFJ", "INFP", "ENFJ", "ENFP"] },
  { name: "관리자 (SJ)", types: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"] },
  { name: "탐험가 (SP)", types: ["ISTP", "ISFP", "ESTP", "ESFP"] },
];

export function MBTISelector({ value, onChange, label }: MBTISelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
        {label}
      </label>

      <div className="space-y-4">
        {mbtiGroups.map((group) => (
          <div key={group.name} className="space-y-2">
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">
              {group.name}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {group.types.map((type) => {
                const style = mbtiStyles[type];
                const isSelected = value === type;

                return (
                  <Button
                    key={type}
                    onClick={() => onChange(type)}
                    variant="outline"
                    className={cn(
                      "h-20 flex flex-col items-center justify-center gap-1 transition-all",
                      style.hoverColor,
                      isSelected && [
                        "ring-2 ring-offset-2",
                        style.color.replace("text-", "ring-"),
                        style.bgColor,
                        "font-bold scale-105"
                      ],
                      !isSelected && "hover:scale-105"
                    )}
                  >
                    <span className="text-2xl">{style.emoji}</span>
                    <span className={cn("text-sm font-semibold", isSelected && style.color)}>
                      {type}
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {value && (
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 pt-2">
          선택됨: <span className="font-bold">{mbtiStyles[value].emoji} {value}</span>
        </div>
      )}
    </div>
  );
}
