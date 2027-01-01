'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SollyLogo } from '@/components/ui/Doodles';

const links = [
  { href: '/', label: 'Accueil' },
  { href: '/#offres', label: 'Nos offres' },
  { href: '/#galerie', label: 'Galerie' },
  { href: '/#notre-histoire', label: 'Notre histoire' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-10 z-50 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-10 lg:px-16">
        <Link href="/" aria-label="Solly, accueil"><SollyLogo height={36}/></Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {links.map(({href,label}) => <Link key={href} href={href} className="text-[13px] font-semibold text-[#333] transition-colors hover:text-solly-pink">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/reservation" className="hidden min-h-11 items-center gap-2 rounded-full bg-[#181818] px-6 text-xs font-bold text-white transition-colors hover:bg-solly-pink sm:inline-flex">Réserver <ArrowUpRight size={16}/></Link>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#ddd] text-[#222] lg:hidden" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="solly-mobile-nav" onClick={() => setOpen(v => !v)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {open && <nav id="solly-mobile-nav" aria-label="Navigation mobile" className="flex flex-col gap-1 border-t border-[#eee] bg-white px-5 py-5 lg:hidden">
        {links.map(({href,label}) => <Link key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-sm font-semibold">{label}</Link>)}
        <Link href="/reservation" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-black px-5 py-3 text-center text-sm font-semibold text-white">Réserver mon événement</Link>
      </nav>}
    </header>
  );
}
