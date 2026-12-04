'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { identity } from '@/lib/portfolioContent';

const navigation = [
  ['About', '/#identity'],
  ['Projects', '/#work'],
  ['Experience', '/#experience'],
  ['Skills', '/#skills'],
  ['Credentials', '/#credentials'],
  ['Writing', '/blog'],
] as const;

export default function PortfolioShell({ children, editor }: { children: React.ReactNode; editor: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  if (pathname === '/editor' || pathname.startsWith('/editor/')) return <>{editor}</>;
  return (
    <div className="pf-shell">
      <a href="#main-content" className="pf-skip">Skip to content</a>
      <header className="pf-nav">
        <div className="pf-container pf-nav-inner">
          <Link className="pf-brand" href="/" onClick={() => setMenuOpen(false)}><span className="pf-brand-mark" aria-hidden="true">DD<span>.</span></span><span><strong>Dhruvkumar</strong><small>AI · SECURITY</small></span></Link>
          <nav className="pf-desktop-nav" aria-label="Main navigation">{navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          <Link className="pf-button pf-nav-contact" href="/#build">Contact ↗</Link>
          <button type="button" className="pf-menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button>
        </div>
        {menuOpen && <nav id="mobile-menu" className="pf-mobile-menu pf-container" aria-label="Mobile navigation">{navigation.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}<Link href="/#build" onClick={() => setMenuOpen(false)}>Contact ↗</Link></nav>}
      </header>
      <main id="main-content" className="pf-main" tabIndex={-1}>{children}</main>
      <footer className="pf-footer"><div className="pf-container pf-footer-inner"><div><strong>{identity.name}</strong><p>AI engineering · Cybersecurity</p></div><nav aria-label="Social links"><a href={identity.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={identity.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><Link href="/#build">Contact</Link></nav><Link href="/#intro" className="pf-text-link">Back to top ↑</Link></div></footer>
      <nav aria-label="Quick navigation" className="pf-bottom-nav"><Link href="/#intro" onClick={() => setMenuOpen(false)}>Home</Link><Link href="/#work" onClick={() => setMenuOpen(false)}>Work</Link><Link href="/#experience" onClick={() => setMenuOpen(false)}>Career</Link><Link href="/#build" onClick={() => setMenuOpen(false)}>Contact</Link></nav>
    </div>
  );
}
