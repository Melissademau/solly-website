import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SollyLogo } from '@/components/ui/Doodles';

export function Footer() {
  return (
    <footer className="border-t border-[#eee] bg-white text-[#242424]">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-10 md:grid-cols-3 lg:px-16 lg:py-20">
        <div>
          <Link href="/" aria-label="Solly, accueil" className="inline-block"><SollyLogo height={42}/></Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#4D4749]">Des moments à croquer, des souvenirs à garder. La beauté en bouchées, à Dakar.</p>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">Explorer</h2>
          <div className="flex flex-col items-start gap-3 text-sm">
            <Link href="/#evenements" className="hover:text-solly-pink">Événements</Link>
            <Link href="/#offres" className="hover:text-solly-pink">Nos offres</Link>
            <Link href="/#galerie" className="hover:text-solly-pink">Galerie</Link>
            <Link href="/#notre-histoire" className="hover:text-solly-pink">Notre histoire</Link>
            <Link href="/#reservation" className="hover:text-solly-pink">Réservations</Link>
          </div>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">Restons en contact</h2>
          <div className="flex flex-col items-start gap-4 text-sm">
            <a href="https://www.instagram.com/mon_solly/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-solly-pink">Instagram <ArrowUpRight size={15}/></a>
            <a href="mailto:hello@monsolly.com" className="inline-flex items-center gap-2 hover:text-solly-pink"><Mail size={17}/> hello@monsolly.com</a>
            <span className="text-[#4D4749]">Dakar, Sénégal</span>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#eee] px-5 py-6 text-[11px] text-[#51494C] sm:px-10 lg:px-16">
        <span>© {new Date().getFullYear()} Solly. La beauté en bouchées.</span>
        <div className="flex flex-wrap gap-5">
          <Link href="/cgv" className="hover:text-black">CGV</Link>
          <Link href="/mentions-legales" className="hover:text-black">Mentions légales</Link>
          <Link href="/politique-de-remboursement" className="hover:text-black">Remboursement</Link>
        </div>
      </div>
    </footer>
  );
}
