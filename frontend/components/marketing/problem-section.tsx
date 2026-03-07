
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Code2, Bot, Shield } from "lucide-react";

const stats = [
  { value: "45%", label: "of AI-generated code has security flaws", source: "Veracode 2025" },
  { value: "2.74x", label: "more vulnerabilities than human code", source: "Aikido 2026" },
  { value: "1 in 5", label: "organizations breached by AI code", source: "Industry Report" }
];

export function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="problem" className="py-24 bg-surface/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-medium mb-6">
            <AlertTriangle className="w-3 h-3" />
            <span>The Problem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">The "Looks Clean" Problem</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            AI-generated code passes review because it looks correct. Modern syntax, proper structure, 
            but subtle vulnerabilities that traditional tools miss.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }} className="p-6 rounded-xl bg-surface border border-border">
            <div className="text-sm text-text-muted mb-4">What developers see</div>
            <div className="font-mono text-sm space-y-2">
              <div className="text-green-400">const query = `SELECT * FROM users`;</div>
              <div className="text-text-secondary"><span className="text-purple-400">await</span> db.query(query);</div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-success">
              <Shield className="w-4 h-4" />
              <span className="text-sm">Passes code review ✓</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }} className="p-6 rounded-xl bg-secondary/5 border border-secondary/30">
            <div className="text-sm text-secondary mb-4">What Zerofalse sees</div>
            <div className="font-mono text-sm space-y-2">
              <div className="text-green-400">const query = <span className="bg-secondary/20 text-secondary px-1 rounded">`SELECT...${"{userId}"}`</span>;</div>
              <div className="text-text-secondary"><span className="text-purple-400">await</span> db.query(query);</div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-secondary">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">SQL Injection vulnerability detected</span>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + index * 0.1 }} className="text-center p-6">
              <div className="text-4xl sm:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
              <div className="text-text-primary font-medium mb-1">{stat.label}</div>
              <div className="text-xs text-text-muted">{stat.source}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
