/* User & Authentication */
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role?: 'admin' | 'user';
  plan?: 'starter' | 'pro' | 'enterprise';
  developers?: number;
  maxDevelopers?: number;
}

/* GitHub Integration */
export interface GitHubRepository {
  id: number;
  name: string;
  fullName: string;
  description?: string;
  url: string;
  isPrivate: boolean;
  language?: string;
  starsCount: number;
  lastScannedAt?: Date;
  status?: 'active' | 'inactive' | 'scanning';
}

/* Vulnerability Severity */
export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type VulnerabilityType = 
  | 'SQL Injection'
  | 'Hardcoded Secret'
  | 'Path Traversal'
  | 'Insecure Deserialization'
  | 'Race Condition'
  | 'Memory Leak'
  | 'Buffer Overflow'
  | 'Other';

/* Vulnerability Details */
export interface Vulnerability {
  id: string;
  title: string;
  type: VulnerabilityType;
  severity: SeverityLevel;
  description: string;
  file: string;
  lineNumber: number;
  looksClean?: boolean;
  aiModel?: 'GPT-5.3' | 'Claude' | 'Copilot' | 'Other';
  blockedBefore?: boolean;
  suggestedFix?: string;
  cweId?: string;
  createdAt: Date;
  resolvedAt?: Date;
}

/* Security Score Breakdown */
export interface SecurityBreakdown {
  category: string;
  score: number;
  percentage: number;
  color: string;
}

/* Dashboard Stats */
export interface DashboardStats {
  securityScore: number;
  securityScoreTrend: number;
  aiGeneratedCodePercent: number;
  aiGeneratedCodeTrend: number;
  vulnerabilitiesBlocked: number;
  vulnerabilitiesBlockedTrend: number;
  falsePositiveRate: number;
  falsePositiveRateTrend: number;
  securityBreakdown: SecurityBreakdown[];
}

/* AI Model Activity */
export interface AIModelActivity {
  model: 'GPT-5.3' | 'Claude' | 'Copilot' | 'Other';
  percentage: number;
  vulnerabilitiesFound: number;
  color: string;
}

/* Live Session */
export interface LiveSession {
  id: string;
  tool: string;
  AI: string;
  duration: number;
  status: 'active' | 'completed';
  startedAt: Date;
  completedAt?: Date;
}

/* Repository */
export interface Repository {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'scanning';
  lastScannedAt?: Date;
  vulnerabilitiesCount: number;
  securityScore: number;
}

/* Testimonial */
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  image?: string;
}

/* Pricing Tier */
export interface PricingTier {
  id: string;
  name: string;
  price: number;
  period: 'monthly' | 'annual';
  description: string;
  features: string[];
  maxDevelopers: number;
  cta: string;
  popular?: boolean;
  savings?: number;
}

/* Auth Session */
export interface AuthSession {
  user?: User;
  expires: string;
}

/* API Response */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/* Pagination */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  pages: number;
}