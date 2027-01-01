'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SollyLogo } from '@/components/ui/Doodles';

const links = [
  { href: '/experiences', label: 'Nos offres' },
  { href: '/#evenements', label: 'Événements', featured: true },
  { href: '/#notre-histoire', label: 'Notre histoire' },
  { href: '/#galerie', label: 'Galerie' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-10 z-50 border-b border-[#eee] bg-white/98 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] max-w-[1350px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-11">
        <Link href="/" aria-label="Solly, accueil" className="shrink-0"><SollyLogo height={41}/></Link>
        <nav className="hidden items-center gap-1 xl:gap-3 lg:flex" aria-label="Navigation principale">
          {links.map(({href,label,featured}) => (
            <Link
              key={href}
              href={href}
              className={`whitespace-nowrap rounded-full px-4 py-3 text-[14px] font-bold tracking-[-0.02em] transition-colors hover:bg-solly-pink-soft hover:text-solly-pink ${(pathname === '/experiences' && href === '/experiences') || (featured && pathname === '/') ? 'bg-solly-pink-soft text-[#211A1D]' : 'text-[#272327]'}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link href="/reservation" className="hidden min-h-12 items-center gap-2 rounded-full bg-[#181519] px-7 text-[13px] font-bold text-white transition-colors hover:bg-solly-pink sm:inline-flex">
            Réserver <ArrowUpRight size={17}/>
          </Link>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ddd] text-[#222] lg:hidden" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="solly-mobile-nav" onClick={() => setOpen(v => !v)}>
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>
      {open && <nav id="solly-mobile-nav" aria-label="Navigation mobile" className="flex flex-col gap-1 border-t border-[#eee] bg-white px-5 py-5 lg:hidden">
        <Link href="/" onClick={() => setOpen(false)} className="rounded-full px-5 py-3 text-sm font-bold">Accueil</Link>
        {links.map(({href,label,featured}) => <Link key={href} href={href} onClick={() => setOpen(false)} className={`rounded-full px-5 py-3 text-sm font-bold ${(pathname === '/experiences' && href === '/experiences') || (featured && pathname === '/') ? 'bg-solly-pink-soft' : ''}`}>{label}</Link>)}
        <Link href="/reservation" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-black px-5 py-3 text-center text-sm font-bold text-white">Réserver</Link>
      </nav>}
    </header>
  );
}
