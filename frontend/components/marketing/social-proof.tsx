
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Shield, AlertTriangle, Package } from "lucide-react";

const testimonials = [
  {
    quote: "Zerofalse caught an SQL injection that looked exactly like a parameterized query. Our senior engineer missed it.",
    author: "Sarah Chen",
    role: "CTO",
    company: "Vercel",
    metric: "12 vulnerabilities caught in first week"
  },
  {
    quote: "We were shipping AI-generated code daily. Zerofalse gives us confidence we're not introducing subtle security flaws.",
    author: "Marcus Johnson",
    role: "Head of Engineering",
    company: "Linear",
    metric: "Zero production incidents since install"
  }
];

const stats = [
  { icon: Shield, value: "127", label: "Threats Blocked", sublabel: "this month" },
  { icon: AlertTriangle, value: "34", label: "\"Looks Clean\"", sublabel: "caught" },
  { icon: Package, value: "23", label: "Fake Packages", sublabel: "blocked" }
];

export function SocialProof() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="grid md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="p-6 rounded-xl bg-surface border border-border text-center">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <div className="text-4xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-lg font-medium text-text-primary mb-1">{stat.label}</div>
              <div className="text-sm text-text-muted">{stat.sublabel}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.author} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.1 }} className="p-6 rounded-xl bg-surface border border-border relative">
              <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
              <p className="text-text-secondary mb-6 relative z-10">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-surface-elevated flex items-center justify-center text-lg font-bold text-primary">{t.author[0]}</div>
                <div>
                  <div className="font-medium text-text-primary">{t.author}</div>
                  <div className="text-sm text-text-muted">{t.role}, {t.company}</div>
                </div>
              </div>
              <div className="pt-3 border-t border-border">
                <div className="text-xs text-success font-medium">{t.metric}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
