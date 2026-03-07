
"use client";

import { ShieldAlert, Github, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const vulnerabilities = [
  {
    id: "VUL-001",
    severity: "critical",
    title: "SQL Injection in Template Literal",
    file: "src/auth.ts:42",
    model: "GPT-5.3",
    pattern: "SQLi-Literal-001",
    status: "open",
    looksClean: true,
  },
  {
    id: "VUL-002",
    severity: "high",
    title: "Hardcoded JWT Secret",
    file: "src/api/route.ts:89",
    model: "Claude 4.6",
    pattern: "Secret-Hardcoded-003",
    status: "fixed",
    looksClean: false,
  },
  {
    id: "VUL-003",
    severity: "medium",
    title: "Regex Denial of Service",
    file: "src/utils/parse.ts:12",
    model: "Copilot",
    pattern: "ReDoS-001",
    status: "open",
    looksClean: true,
  },
];

const severityColors = {
  critical: "bg-secondary/10 text-secondary border-secondary/20",
  high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-success/10 text-success border-success/20",
};

const statusIcons = {
  open: AlertTriangle,
  fixed: CheckCircle2,
  false_positive: XCircle,
};

export function RecentVulnerabilities() {
  return (
    <div className="rounded-xl border border-border bg-surface">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">Recent Vulnerabilities</h3>
            <p className="text-sm text-text-muted">
              AI-generated code issues detected in the last 24 hours
            </p>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
      </div>

      <div className="divide-y divide-border">
        {vulnerabilities.map((vuln) => {
          const StatusIcon = statusIcons[vuln.status as keyof typeof statusIcons];
          
          return (
            <div
              key={vuln.id}
              className="p-4 hover:bg-surface-elevated/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      vuln.looksClean ? "bg-secondary/10" : "bg-warning/10"
                    }`}
                  >
                    <StatusIcon
                      className={`w-4 h-4 ${
                        vuln.looksClean ? "text-secondary" : "text-warning"
                      }`}
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant="outline"
                        className={severityColors[vuln.severity as keyof typeof severityColors]}
                      >
                        {vuln.severity}
                      </Badge>
                      {vuln.looksClean && (
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                          Looks Clean
                        </Badge>
                      )}
                      <span className="text-xs text-text-muted font-mono">
                        {vuln.id}
                      </span>
                    </div>
                    
                    <h4 className="font-medium text-text-primary mb-1">
                      {vuln.title}
                    </h4>
                    
                    <div className="flex items-center gap-4 text-xs text-text-muted">
                      <span className="font-mono">{vuln.file}</span>
                      <span>•</span>
                      <span>{vuln.model}</span>
                      <span>•</span>
                      <span className="font-mono">{vuln.pattern}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    View Fix
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Github className="w-3 h-3" />
                    Issue
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
