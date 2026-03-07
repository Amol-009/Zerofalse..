
"use client";

import { GitBranch, CheckCircle2, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const repos = [
  {
    id: 1,
    name: "acme-app",
    fullName: "acme-corp/acme-app",
    isConnected: true,
    lastScan: "2 minutes ago",
    vulnCount: 3,
    status: "active",
  },
  {
    id: 2,
    name: "api-service",
    fullName: "acme-corp/api-service",
    isConnected: true,
    lastScan: "1 hour ago",
    vulnCount: 0,
    status: "active",
  },
  {
    id: 3,
    name: "legacy-portal",
    fullName: "acme-corp/legacy-portal",
    isConnected: false,
    lastScan: null,
    vulnCount: null,
    status: "pending",
  },
];

export function ConnectedRepos() {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-lg">Connected Repositories</h3>
          <p className="text-sm text-text-muted">
            GitHub repositories monitored by Zerofalse
          </p>
        </div>
        <Button variant="outline" size="sm" className="gap-1">
          <Plus className="w-4 h-4" />
          Add Repository
        </Button>
      </div>

      <div className="space-y-3">
        {repos.map((repo) => (
          <div
            key={repo.id}
            className="flex items-center justify-between p-4 rounded-lg bg-surface-elevated border border-border"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <GitBranch className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-medium text-text-primary">{repo.name}</div>
                <div className="text-xs text-text-muted">{repo.fullName}</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                {repo.isConnected ? (
                  <>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Connected</span>
                    </div>
                    <div className="text-xs text-text-muted">
                      Last scan: {repo.lastScan}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-1 text-xs text-warning">
                    <Clock className="w-3 h-3" />
                    <span>Pending</span>
                  </div>
                )}
              </div>

              {repo.vulnCount !== null && (
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  repo.vulnCount > 0 ? "bg-secondary/10 text-secondary" : "bg-success/10 text-success"
                }`}>
                  {repo.vulnCount} issues
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
