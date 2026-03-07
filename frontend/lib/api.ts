import { ApiResponse, Vulnerability, Repository } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

/**
 * Generic fetch wrapper for API calls
 */
export async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.error || `HTTP ${response.status}`,
      };
    }

    const data = await response.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * GET request wrapper
 */
export async function get<T>(endpoint: string, options?: RequestInit) {
  return fetchAPI<T>(endpoint, {
    method: 'GET',
    ...options,
  });
}

/**
 * POST request wrapper
 */
export async function post<T>(
  endpoint: string,
  data?: unknown,
  options?: RequestInit
) {
  return fetchAPI<T>(endpoint, {
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
    ...options,
  });
}

/**
 * PUT request wrapper
 */
export async function put<T>(
  endpoint: string,
  data?: unknown,
  options?: RequestInit
) {
  return fetchAPI<T>(endpoint, {
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
    ...options,
  });
}

/**
 * DELETE request wrapper
 */
export async function del<T>(endpoint: string, options?: RequestInit) {
  return fetchAPI<T>(endpoint, {
    method: 'DELETE',
    ...options,
  });
}

/**
 * Fetch vulnerabilities with pagination
 */
export async function getVulnerabilities(page: number = 1, limit: number = 10) {
  return get(`/vulnerabilities?page=${page}&limit=${limit}`);
}

/**
 * Fetch specific vulnerability details
 */
export async function getVulnerability(id: string) {
  return get(`/vulnerabilities/${id}`);
}

/**
 * Fetch repositories
 */
export async function getRepositories(page: number = 1, limit: number = 10) {
  return get(`/repositories?page=${page}&limit=${limit}`);
}

/**
 * Fetch specific repository
 */
export async function getRepository(id: string) {
  return get(`/repositories/${id}`);
}

/**
 * Fetch dashboard statistics
 */
export async function getDashboardStats() {
  return get('/dashboard/stats');
}

/**
 * Fetch user profile
 */
export async function getUserProfile() {
  return get('/user/profile');
}

/**
 * Update user settings
 */
export async function updateUserSettings(data: Record<string, unknown>) {
  return put('/user/settings', data);
}

/**
 * Fetch security score details
 */
export async function getSecurityScore() {
  return get('/security/score');
}

/**
 * Fetch AI model activity
 */
export async function getAIModelActivity() {
  return get('/analytics/ai-activity');
}

/**
 * Fetch live sessions
 */
export async function getLiveSessions() {
  return get('/analytics/live-sessions');
}

/**
 * Mock API client for development
 */
export const api = {
  getVulnerabilities: async (): Promise<Vulnerability[]> => {
    return [
      { 
        id: '1', 
        title: 'SQL Injection in login query', 
        type: 'SQL Injection',
        severity: 'Critical',
        description: 'Unsanitized user input directly concatenated into SQL query',
        file: 'src/auth.js',
        lineNumber: 42,
        looksClean: true,
        aiModel: 'GPT-5.3',
        blockedBefore: true,
        createdAt: new Date('2024-03-01'),
      },
      { 
        id: '2', 
        title: 'Hardcoded API key', 
        type: 'Hardcoded Secret',
        severity: 'High',
        description: 'API key hardcoded in configuration file',
        file: 'src/config.ts',
        lineNumber: 15,
        looksClean: true,
        aiModel: 'Claude',
        blockedBefore: false,
        createdAt: new Date('2024-03-02'),
      },
    ];
  },
  getRepos: async (): Promise<Repository[]> => {
    return [
      { id: '1', name: 'api-service', status: 'active', vulnerabilitiesCount: 3, securityScore: 87 },
      { id: '2', name: 'web-app', status: 'active', vulnerabilitiesCount: 1, securityScore: 94 },
    ];
  },
};