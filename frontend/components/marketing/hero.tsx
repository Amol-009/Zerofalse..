// File: components/marketing/hero.tsx
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Lock } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,217,255,0.15),transparent)]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
              <Zap className="w-3 h-3" />
              <span>Built for AI-Native Teams</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              The Intent Firewall for{" "}
              <span className="text-gradient">AI-Native Software</span>
            </h1>
            
            <p className="text-lg text-text-secondary mb-4 max-w-xl">
              AI agents write code that looks correct.{" "}
              <span className="text-text-primary font-medium">45% of it has dangerous vulnerabilities.</span>
            </p>
            <p className="text-lg text-text-secondary mb-8 max-w-xl">
              Zerofalse finds the 10% that kills you in production.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/login">
                <Button size="lg" className="gap-2 glow-primary">
                  <Shield className="w-4 h-4" />
                  Start Free — Install GitHub App
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-text-muted">
              <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-success" /><span>No credit card</span></div>
              <div className="flex items-center gap-2"><Zap className="w-4 h-4 text-success" /><span>Setup in 2 minutes</span></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="relative">
            <div className="relative rounded-xl overflow-hidden border border-border bg-surface shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-elevated border-b border-border">
                <div className="w-3 h-3 rounded-full bg-secondary/80" />
                <div className="w-3 h-3 rounded-full bg-warning/80" />
                <div className="w-3 h-3 rounded-full bg-success/80" />
                <span className="ml-4 text-xs text-text-muted font-mono">auth.js — Zerofalse Detection</span>
              </div>
              
              <div className="p-6 font-mono text-sm">
                <div className="flex items-start gap-4">
                  <div className="text-text-muted select-none">40<br/>41<br/>42<br/>43</div>
                  <div className="flex-1">
                    <div className="text-text-secondary"><span className="text-purple-400">const</span> <span className="text-primary">query</span> = <span className="text-green-400">`SELECT * FROM users</span></div>
                    <div className="text-green-400 pl-4">WHERE id = <span className="text-secondary">${"{userId}"}</span>`;</div>
                    <div className="text-text-secondary mt-2"><span className="text-purple-400">await</span> db.query(query);</div>
                  </div>
                </div>
                
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="mt-6 p-4 rounded-lg bg-secondary/10 border border-secondary/30">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-secondary flex-shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-secondary uppercase">Zerofalse Alert</span>
                        <span className="text-xs text-text-muted">— "Looks Clean" Detection</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">
                        <span className="text-secondary font-medium">SQL Injection:</span> Template literal looks safe but concatenates user input directly.
                      </p>
                      <div className="flex items-center gap-4 text-xs text-text-muted">
                        <span>⚡ Caught in 0.3s</span>
                        <span>🤖 AI: GPT-5.3</span>
                        <span>🔒 Blocked</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
