
"use client";

import { Shield, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const categories = [
  { name: "Authentication", score: 98, status: "good" },
  { name: "Data Validation", score: 87, status: "warning" },
  { name: "Secrets Management", score: 95, status: "good" },
  { name: "Dependencies", score: 92, status: "good" },
];

export function SecurityScore() {
  const overallScore = 94;

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold">Security Score</h3>
        <Shield className="w-5 h-5 text-success" />
      </div>

      <div className="flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-surface-elevated"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${(overallScore / 100) * 351.86} 351.86`}
              className="text-success transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">{overallScore}</span>
            <span className="text-xs text-text-muted">/100</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {categories.map((cat) => (
          <div key={cat.name} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">{cat.name}</span>
              <span
                className={
                  cat.score >= 90
                    ? "text-success"
                    : cat.score >= 70
                    ? "text-warning"
                    : "text-secondary"
                }
              >
                {cat.score}
              </span>
            </div>
            <Progress value={cat.score} className="h-1.5" />
          </div>
        ))}
      </div>

      <div className="mt-6 p-3 rounded-lg bg-warning/10 border border-warning/20 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
        <p className="text-xs text-text-secondary">
          Data validation score dropped 5 points. Review recent AI-generated API routes.
        </p>
      </div>
    </div>
  );
}
