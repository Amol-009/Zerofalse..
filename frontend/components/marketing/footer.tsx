
import Link from "next/link";
import { Shield, Github, Twitter } from "lucide-react";

const links = {
  Product: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Security", href: "/security" }],
  Company: [{ label: "About", href: "/about" }, { label: "Blog", href: "/blog" }, { label: "Careers", href: "/careers" }],
  Resources: [{ label: "Docs", href: "/docs" }, { label: "GitHub", href: "https://github.com" }, { label: "Status", href: "/status" }],
  Legal: [{ label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }]
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"><Shield className="w-5 h-5 text-primary" /></div>
              <span className="font-bold">ZEROFALSE</span>
            </Link>
            <p className="text-sm text-text-secondary mb-4 max-w-xs">The Intent Firewall for AI-Native Software.</p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" className="text-text-muted hover:text-text-primary"><Github className="w-5 h-5" /></a>
              <a href="https://twitter.com" className="text-text-muted hover:text-text-primary"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-medium text-text-primary mb-3">{category}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}><Link href={item.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors">{item.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-muted">© 2026 Zerofalse. Built for the post-coding era.</p>
          <span className="flex items-center gap-2 text-sm text-text-muted"><span className="w-2 h-2 rounded-full bg-success animate-pulse" />All systems operational</span>
        </div>
      </div>
    </footer>
  );
}
