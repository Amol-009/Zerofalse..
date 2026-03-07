
"use client";

import { Shield, Bot, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";

const stats = [
  {
    name: "Security Score",
    value: "94/100",
    change: "+3",
    trend: "up",
    icon: Shield,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    name: "AI-Generated Code",
    value: "73%",
    change: "+12%",
    trend: "up",
    icon: Bot,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    name: "Vulnerabilities Blocked",
    value: "127",
    change: "+23",
    trend: "up",
    icon: AlertTriangle,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    name: "False Positive Rate",
    value: "4.2%",
    change: "-1.1%",
    trend: "down",
    icon: TrendingDown,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="rounded-xl border border-border bg-surface p-6"
        >
          <div className="flex items-center justify-between">
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div
              className={`flex items-center gap-1 text-xs font-medium ${
                stat.trend === "up" ? "text-success" : "text-secondary"
              }`}
            >
              {stat.trend === "up" ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {stat.change}
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-text-muted">{stat.name}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
