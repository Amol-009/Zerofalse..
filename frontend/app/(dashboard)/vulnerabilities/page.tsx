
"use client";

import { ShieldAlert, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const allVulnerabilities = [
  {
    id: "VUL-001",
    severity: "critical",
    title: "SQL Injection in Template Literal",
    file: "src/auth.ts:42",
    model: "GPT-5.3",
    status: "open",
    detectedAt: "2026-03-07T10:30:00Z",
  },
  {
    id: "VUL-002",
    severity: "high",
    title: "Hardcoded JWT Secret",
    file: "src/api/route.ts:89",
    model: "Claude 4.6",
    status: "fixed",
    detectedAt: "2026-03-06T15:20:00Z",
  },
  {
    id: "VUL-003",
    severity: "medium",
    title: "Regex Denial of Service",
    file: "src/utils/parse.ts:12",
    model: "Copilot",
    status: "open",
    detectedAt: "2026-03-06T09:15:00Z",
  },
  {
    id: "VUL-004",
    severity: "low",
    title: "Missing Input Validation",
    file: "src/handlers/user.ts:56",
    model: "GPT-5.3",
    status: "false_positive",
    detectedAt: "2026-03-05T14:30:00Z",
  },
];

const severityColors = {
  critical: "bg-secondary/10 text-secondary border-secondary/20",
  high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-success/10 text-success border-success/20",
};

const statusColors = {
  open: "text-secondary",
  fixed: "text-success",
  false_positive: "text-text-muted",
};

export default function VulnerabilitiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-secondary" />
          Vulnerabilities
        </h1>
        <p className="text-text-muted">
          Manage and review all detected security issues
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 max-w-md">
          <Input placeholder="Search by ID, file, or description..." />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-1">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface">
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-border text-sm font-medium text-text-muted">
          <div className="col-span-2">ID</div>
          <div className="col-span-2">Severity</div>
          <div className="col-span-4">Description</div>
          <div className="col-span-2">AI Model</div>
          <div className="col-span-2">Status</div>
        </div>

        <div className="divide-y divide-border">
          {allVulnerabilities.map((vuln) => (
            <div
              key={vuln.id}
              className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-surface-elevated/50 transition-colors"
            >
              <div className="col-span-2 font-mono text-sm text-text-muted">
                {vuln.id}
              </div>
              <div className="col-span-2">
                <Badge
                  variant="outline"
                  className={severityColors[vuln.severity as keyof typeof severityColors]}
                >
                  {vuln.severity}
                </Badge>
              </div>
              <div className="col-span-4">
                <div className="font-medium text-text-primary">{vuln.title}</div>
                <div className="text-xs text-text-muted font-mono">{vuln.file}</div>
              </div>
              <div className="col-span-2 text-sm text-text-secondary">
                {vuln.model}
              </div>
              <div className="col-span-2">
                <span className={`text-sm font-medium ${statusColors[vuln.status as keyof typeof statusColors]}`}>
                  {vuln.status.replace("_", " ")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
