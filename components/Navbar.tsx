'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navLinks } from '@/lib/data';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-secondary">
          TechNova <span className="text-primary">Digital</span>
        </Link>
        <button
          className="rounded-md border border-slate-300 px-3 py-2 text-sm md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${pathname === link.href ? 'text-primary' : 'text-slate-700 hover:text-primary'}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Get Proposal
          </Link>
        </nav>
      </div>
      {open && (
        <nav className="space-y-2 border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-2 text-sm font-medium text-slate-700">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
