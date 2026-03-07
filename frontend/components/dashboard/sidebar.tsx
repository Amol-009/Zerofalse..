
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShieldAlert, GitBranch, Settings, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Vulnerabilities", href: "/dashboard/vulnerabilities", icon: ShieldAlert },
  { name: "Repositories", href: "/dashboard/repos", icon: GitBranch },
  { name: "Settings", href: "/dashboard/settings", icon: Settings }
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn("fixed left-0 top-0 z-40 h-screen bg-surface border-r border-border transition-all duration-300 hidden lg:block", collapsed ? "w-20" : "w-64")}>
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between px-4 border-b border-border">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify
