'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import Button from '@/components/ui/button';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass backdrop-blur-lg">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">ZEROFALSE</span>
          <span className="text-sm text-text-secondary">THE INTENT FIREWALL</span>
        </Link>

        {/* desktop links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="#problem" className="nav-link">
            Problem
          </Link>
          <Link href="#features" className="nav-link">
            Features
          </Link>
          <Link href="#pricing" className="nav-link">
            Pricing
          </Link>
          <Link href="https://docs.zerofalse.com" className="nav-link" target="_blank">
            Docs
          </Link>
          <Button variant="primary" size="md" className="ml-4">
            Start Free
          </Button>
        </div>

        {/* mobile toggle */}
        <button
          className="md:hidden p-2 rounded hover:bg-surface-elevated"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-elevated border-t border-border">
          <Link href="#problem" className="block px-6 py-3 nav-link">
            Problem
          </Link>
          <Link href="#features" className="block px-6 py-3 nav-link">
            Features
          </Link>
          <Link href="#pricing" className="block px-6 py-3 nav-link">
            Pricing
          </Link>
          <Link href="https://docs.zerofalse.com" className="block px-6 py-3 nav-link" target="_blank">
            Docs
          </Link>
          <div className="px-6 py-4">
            <Button variant="primary" size="md" fullWidth>
              Start Free
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}