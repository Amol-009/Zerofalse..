
"use client";

import { StatsCards } from "@/components/dashboard/stats-cards";
import { SecurityScore } from "@/components/dashboard/security-score";
import { RecentVulnerabilities } from "@/components/dashboard/recent-vulnerabilities";
import { ConnectedRepos } from "@/components/dashboard/connected-repos";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-text-muted">
          Overview of AI code security across your organization
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SecurityScore />
        <div className="lg:col-span-2">
          <RecentVulnerabilities />
        </div>
      </div>

      <ConnectedRepos />
    </div>
  );
}
