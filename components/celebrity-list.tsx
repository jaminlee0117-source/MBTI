"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Celebrity } from "@/lib/data/celebrities";

interface CelebrityListProps {
  mbtiType: string;
  celebrities: Celebrity[];
  title?: string;
}

export function CelebrityList({ mbtiType, celebrities, title }: CelebrityListProps) {
  if (celebrities.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <span className="text-2xl">⭐</span>
          {title || `${mbtiType} 유명인들`}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {celebrities.map((celebrity, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                {celebrity.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {celebrity.name}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {celebrity.category}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {celebrity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
