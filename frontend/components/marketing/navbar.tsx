
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "glass border-b border-border" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight">ZEROFALSE</span>
              <span className="text-[10px] text-text-muted -mt-1 tracking-wider">THE INTENT FIREWALL</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#problem" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Problem</Link>
            <Link href="#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Features</Link>
            <Link href="#pricing" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Pricing</Link>
            <Link href="/docs" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Docs</Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button size="sm" className="glow-primary">Start Free</Button>
            </Link>
          </div>

          <button className="md:hidden p-2 text-text-secondary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden glass border-t border-border">
            <div className="px-4 py-4 space-y-3">
              <Link href="#problem" className="block py-2 text-text-secondary" onClick={() => setIsMobileMenuOpen(false)}>Problem</Link>
              <Link href="#features" className="block py-2 text-text-secondary" onClick={() => setIsMobileMenuOpen(false)}>Features</Link>
              <Link href="#pricing" className="block py-2 text-text-secondary" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
              <Link href="/login" className="block w-full">
                <Button className="w-full">Start Free</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
