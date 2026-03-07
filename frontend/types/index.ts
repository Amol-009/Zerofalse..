
export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  plan: "starter" | "pro" | "enterprise";
  githubUsername: string;
}

export interface Vulnerability {
  id: string;
  repository: string;
  filePath: string;
  lineNumber: number;
  severity: "critical" | "high" | "medium" | "low";
  type: string;
  description: string;
  aiModel: string | null;
  looksClean: boolean;
  codeSnippet: string;
  suggestedFix: string | null;
  status: "open" | "fixed" | "false_positive";
  createdAt: string;
}

export interface Repository {
  id: string;
  name: string;
  fullName: string;
  isConnected: boolean;
  lastScanAt: string | null;
  vulnerabilityCount: number;
}

export interface DashboardStats {
  securityScore: number;
  totalVulnerabilities: number;
  aiGeneratedPercentage: number;
  blockedThisMonth: number;
  falsePositiveRate: number;
}
