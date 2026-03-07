
"use client";

import { Settings, Bell, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary" />
          Settings
        </h1>
        <p className="text-text-muted">
          Manage your account and organization preferences
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Notifications</h3>
              <p className="text-sm text-text-muted">Configure alert preferences</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-text-primary">Critical vulnerabilities</div>
                <div className="text-xs text-text-muted">Email + Slack immediately</div>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-text-primary">Weekly summary</div>
                <div className="text-xs text-text-muted">Every Monday at 9am</div>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-text-primary">New AI model detected</div>
                <div className="text-xs text-text-muted">When unknown model contributes code</div>
              </div>
              <Switch checked={false} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Security Preferences</h3>
              <p className="text-sm text-text-muted">Control scanning behavior</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-text-primary">Auto-create GitHub issues</div>
                <div className="text-xs text-text-muted">For critical vulnerabilities</div>
              </div>
              <Switch checked={true} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-text-primary">Block merge on failure</div>
                <div className="text-xs text-text-muted">Require clean scan to merge</div>
              </div>
              <Switch checked={false} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-text-primary">Scan test files</div>
                <div className="text-xs text-text-muted">Include *.test.* files</div>
              </div>
              <Switch checked={false} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">Organization</h3>
              <p className="text-sm text-text-muted">Manage team and billing</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-text-muted block mb-2">Organization Name</label>
              <input
                type="text"
                defaultValue="Acme Corp"
                className="w-full px-3 py-2 rounded-md bg-surface-elevated border border-border text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm text-text-muted block mb-2">Slack Webhook URL</label>
              <input
                type="text"
                placeholder="https://hooks.slack.com/..."
                className="w-full px-3 py-2 rounded-md bg-surface-elevated border border-border text-text-primary"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <div className="text-sm text-text-muted">
              Plan: <span className="text-text-primary font-medium">Pro</span> (12/20 developers)
            </div>
            <Button variant="outline" size="sm">
              Upgrade Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
