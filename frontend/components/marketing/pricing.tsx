
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Zap, Sparkles, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: 49,
    description: "For small teams getting started with AI coding",
    icon: Zap,
    features: ["Up to 5 developers", "50 scans/day", "GitHub integration", "Community support"],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Pro",
    price: 199,
    description: "For growing teams with AI-native workflows",
    icon: Sparkles,
    features: ["Up to 20 developers", "Unlimited scans", "\"Looks clean\" detection", "Priority support", "90-day history"],
    cta: "Start Free",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with advanced security needs",
    icon: Building2,
    features: ["Unlimited developers", "SSO & SAML", "Custom rules", "Dedicated support", "SLA guarantee"],
    cta: "Contact Sales",
    popular: false
  }
];

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-surface/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-text-secondary max-w-2xl mx-auto mb-8">Start free. Scale as your AI coding scales.</p>
          
          <div className="inline-flex items-center gap-3 p-1 rounded-full bg-surface border border-border">
            <button onClick={() => setIsAnnual(true)} className={`px-4 py-2 rounded-full text-sm transition-all ${isAnnual ? "bg-primary text-background" : "text-text-secondary"}`}>Annual (save 20%)</button>
            <button onClick={() => setIsAnnual(false)} className={`px-4 py-2 rounded-full text-sm transition-all ${!isAnnual ? "bg-primary text-background" : "text-text-secondary"}`}>Monthly</button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: index * 0.1 }} className={`relative p-6 rounded-2xl border ${plan.popular ? "bg-surface border-primary/50 shadow-lg shadow-primary/10" : "bg-surface border-border"}`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><span className="px-3 py-1 rounded-full bg-primary text-background text-xs font-bold">Most Popular</span></div>}
              
              <div className="mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><plan.icon className="w-6 h-6 text-primary" /></div>
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-text-muted mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  {typeof plan.price === "number" ? <><span className="text-4xl font-bold">${isAnnual ? Math.round(plan.price * 0.8) : plan.price}</span><span className="text-text-muted">/mo</span></> : <span className="text-4xl font-bold">{plan.price}</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm"><Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" /><span className="text-text-secondary">{f}</span></li>
                ))}
              </ul>

              <Link href={plan.name === "Enterprise" ? "/contact" : "/login"}>
                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>{plan.cta}</Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
