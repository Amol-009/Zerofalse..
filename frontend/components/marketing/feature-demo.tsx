
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Eye, Shield, CheckCircle2, XCircle } from "lucide-react";

const codeExamples = [
  {
    id: 1,
    title: "SQL Injection",
    code: "const query = `SELECT * FROM users WHERE id = ${userId}`;",
    looksClean: "Template literal with variable interpolation",
    actuallyIs: "Direct SQL injection — user input concatenated unsanitized",
    fix: "const query = 'SELECT * FROM users WHERE id = ?';\nawait db.query(query, [userId]);"
  },
  {
    id: 2,
    title: "Hardcoded Secret",
    code: "const token = jwt.sign(payload, 'my-secret-key-123');",
    looksClean: "Proper JWT implementation with secret",
    actuallyIs: "Hardcoded secret in source code",
    fix: "const token = jwt.sign(payload, process.env.JWT_SECRET);"
  }
];

export function FeatureDemo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeExample, setActiveExample] = useState(0);
  const [showFix, setShowFix] = useState(false);

  const example = codeExamples[activeExample];

  return (
    <section id="features" className="py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
            <Eye className="w-3 h-3" />
            <span>Signature Feature</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">"Looks Clean" Detection</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Traditional scanners find obvious bugs. We find the subtle vulnerabilities that look correct 
            but contain dangerous logic errors.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
            <div className="flex gap-2 mb-6">
              {codeExamples.map((ex, idx) => (
                <button key={ex.id} onClick={() => { setActiveExample(idx); setShowFix(false); }} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeExample === idx ? "bg-primary text-background" : "bg-surface text-text-secondary hover:text-text-primary"}`}>
                  {ex.title}
                </button>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden border border-border bg-surface">
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-elevated border-b border-border">
                <div className="w-3 h-3 rounded-full bg-secondary/80" />
                <div className="w-3 h-3 rounded-full bg-warning/80" />
                <div className="w-3 h-3 rounded-full bg-success/80" />
                <span className="ml-4 text-xs text-text-muted font-mono">example.js</span>
              </div>
              <div className="p-6 font-mono text-sm">
                <div className="text-text-secondary mb-4">{example.code}</div>
                
                <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/30 mb-4">
                  <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <div>
                      <div className="font-medium text-secondary mb-1">Why it looks clean</div>
                      <div className="text-sm text-text-secondary">{example.looksClean}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/30">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-secondary flex-shrink-0" />
                    <div>
                      <div className="font-medium text-secondary mb-1">Why it's dangerous</div>
                      <div className="text-sm text-text-secondary">{example.actuallyIs}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={() => setShowFix(!showFix)} className="mt-4 text-sm text-primary hover:text-primary-dark transition-colors">
              {showFix ? "Hide fix" : "Show Zerofalse suggested fix →"}
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
            {showFix ? (
              <div className="h-full flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4 text-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Zerofalse Suggested Fix</span>
                </div>
                <div className="p-6 rounded-xl bg-success/5 border border-success/30 font-mono text-sm text-text-secondary">
                  <pre className="whitespace-pre-wrap">{example.fix}</pre>
                </div>
                <p className="mt-4 text-sm text-text-muted">
                  This fix maintains functionality while eliminating the vulnerability. 
                  Zerofalse suggests this automatically in your PR.
                </p>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-center p-8 rounded-xl bg-surface border border-border border-dashed">
                <Eye className="w-12 h-12 text-primary/20 mb-4" />
                <h3 className="text-xl font-bold mb-2">How it works</h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-2"><span className="text-primary">1.</span> AST-based semantic analysis of every line</li>
                  <li className="flex items-start gap-2"><span className="text-primary">2.</span> Pattern matching against 200+ "deceptively correct" vulnerabilities</li>
                  <li className="flex items-start gap-2"><span className="text-primary">3.</span> Context-aware suggestions that fit your codebase style</li>
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
