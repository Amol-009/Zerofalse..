
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

export function getSeverityColor(severity: string): string {
  const colors = {
    critical: "text-secondary",
    high: "text-orange-500",
    medium: "text-warning",
    low: "text-success"
  };
  return colors[severity as keyof typeof colors] || "text-text-secondary";
}

export function getSeverityBg(severity: string): string {
  const colors = {
    critical: "bg-secondary/10 border-secondary/20",
    high: "bg-orange-500/10 border-orange-500/20",
    medium: "bg-warning/10 border-warning/20",
    low: "bg-success/10 border-success/20"
  };
  return colors[severity as keyof typeof colors] || "bg-surface border-border";
}
