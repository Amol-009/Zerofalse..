
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Shield, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Github,
    title: "Connect GitHub",
    description: "Install the Zerofalse GitHub App. Select repositories to monitor. Takes 2 minutes."
  },
  {
    icon: Shield,
    title: "Zerofalse Scans",
    description: "Every PR is analyzed for 'looks clean' vulnerabilities. AST-based, semantic analysis."
  },
  {
    icon: CheckCircle2,
    title: "Block Before Merge",
    description: "Vulnerabilities are flagged in PR comments with suggested fixes. Block or merge with confidence."
  }
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-surface/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Get started in minutes. Zerofalse integrates seamlessly with your existing workflow.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div key={step.title} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: index * 0.2 }} className="relative">
              <div className="p-6 rounded-xl bg-surface border border-border h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-text-secondary">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
