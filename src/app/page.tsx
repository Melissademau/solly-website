'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Instagram, Sparkles } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

const offers = [
  {
    number: '01',
    title: 'Mini pancakes',
    description: 'De petites bouchées moelleuses, des sauces gourmandes et une touche de magie.',
    image: '/images/mini-pancakes/pancakes-preview.webp',
    alt: 'Mini pancakes Solly',
    anchor: 'mini-pancakes',
  },
  {
    number: '02',
    title: 'Croffles',
    description: 'Le meilleur du croissant et de la gaufre, délicieusement doré.',
    image: '/images/croffles/croffle-preview.webp',
    alt: 'Croffle gourmand Solly',
    anchor: 'croffles',
  },
  {
    number: '03',
    title: 'Cake Bar',
    description: 'Composez votre bouchée idéale avec nos nappages et toppings.',
    image: '/images/solly-assets/01-accueil/cake-bar-preview.png',
    alt: 'Cake Bar Solly',
    anchor: 'cake-bar',
  },
];

const gallerySlots = ['Nos instants gourmands', 'Des détails qui comptent', 'De beaux souvenirs', 'Un moment à partager', 'Votre événement, notre touche'];

export default function HomePage() {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-white text-[#242424]">
      <section className="relative overflow-hidden pt-36 pb-16 sm:pt-40 sm:pb-24 lg:pt-44">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
          <div className="lg:col-span-6">
            <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#555]">Chariot gourmand & expériences événementielles · Dakar</p>
            <h1 className="max-w-[720px] text-[clamp(3.2rem,7vw,7.6rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
              Des moments<br /><span className="text-solly-pink">délicieusement</span><br />inoubliables.
            </h1>
            <p className="mt-8 max-w-lg text-base leading-8 text-[#555] sm:text-lg">
              Solly apporte une touche gourmande à vos plus belles célébrations. Des bouchées préparées avec soin, un chariot plein de charme et le plaisir de partager.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/reservation" className="inline-flex min-h-12 items-center gap-3 bg-[#171717] px-7 text-sm font-semibold text-white transition-colors hover:bg-solly-pink">
                Réserver mon événement <ArrowUpRight size={17} />
              </Link>
              <a href="#offres" className="inline-flex items-center gap-2 border-b border-[#222] pb-1 text-sm font-semibold">
                Découvrir nos offres <ArrowRight size={16} />
              </a>
            </div>
            <p className="mt-10 text-[12px] font-medium uppercase tracking-[0.18em] text-[#777]">La beauté en bouchées. ✦</p>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#F6F1EA] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src="/images/solly-assets/01-accueil/hero-cart.webp" alt="Chariot gourmand Solly" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-5 left-5 bg-white px-6 py-4 shadow-[0_12px_42px_rgba(0,0,0,0.07)] sm:-left-7 sm:px-8">
              <span className="block text-xs uppercase tracking-[0.22em] text-[#777]">Made with love</span>
              <span className="mt-1 block font-handwriting text-3xl text-solly-pink">Solly ♡</span>
            </div>
          </div>
        </div>
      </section>

      <section id="offres" className="scroll-mt-32 border-t border-[#eee] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-solly-pink">Nos gourmandises</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">À chaque fête,<br />sa douceur.</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#666]">Des expériences à savourer sur place, avec une présentation qui s’accorde à vos moments précieux.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {offers.map((offer) => (
              <Link href={`/experiences#${offer.anchor}`} key={offer.title} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F6F3F0]">
                  <Image src={offer.image} alt={offer.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 bg-white px-3 py-2 text-xs font-semibold">{offer.number}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">{offer.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#666]">{offer.description}</p>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/experiences" className="inline-flex items-center gap-2 border-b border-black pb-2 text-sm font-semibold">Toutes nos offres <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section id="galerie" className="scroll-mt-32 bg-[#F8F8F6] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-solly-pink">La galerie Solly</p>
              <h2 className="text-4xl tracking-[-0.045em] sm:text-6xl">Les beaux instants.</h2>
            </div>
            <a href="https://www.instagram.com/solly.sn/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold"><Instagram size={17}/> Suivez-nous sur Instagram <ArrowUpRight size={16}/></a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {gallerySlots.map((label, index) => (
              <div key={label} className={`relative flex items-center justify-center overflow-hidden border border-[#E8E6E2] bg-white ${index === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}>
                <div className="flex flex-col items-center gap-3 px-4 text-center text-[#aaa]">
                  <Sparkles size={index === 0 ? 32 : 21} strokeWidth={1}/>
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] sm:text-xs">{label}</span>
                </div>
                <span className="absolute bottom-3 right-3 text-[9px] uppercase tracking-[0.12em] text-[#aaa]">Photo à venir</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#777]">Des emplacements réservés à nos prochaines photos d’événements.</p>
        </div>
      </section>

      <section id="notre-histoire" className="scroll-mt-32 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1250px] gap-12 px-5 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="flex min-h-[420px] items-center justify-center bg-[#F9F4F2] px-8 py-12">
            <div className="max-w-sm text-center">
              <span className="text-6xl text-solly-pink">✦</span>
              <p className="mt-6 font-handwriting text-5xl leading-tight text-solly-pink">La beauté<br/>en bouchées.</p>
              <p className="mt-7 text-xs font-medium uppercase tracking-[0.25em]">Solly · Dakar</p>
            </div>
          </div>
          <div>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-solly-pink">Notre histoire</p>
            <h2 className="text-4xl leading-[1.12] tracking-[-0.045em] sm:text-6xl">Les petites attentions font les grands souvenirs.</h2>
            <p className="mt-8 text-base leading-8 text-[#555]">Chez Solly, nous croyons que les plus beaux moments se cachent aussi dans les détails. Une jolie présentation, une douceur partagée, un sourire autour du chariot…</p>
            <p className="mt-4 text-base leading-8 text-[#555]">C’est avec cette envie de rendre les célébrations encore plus chaleureuses que Solly prend vie à Dakar. Nous imaginons des expériences gourmandes simples, soignées et pleines de joie.</p>
            <p className="mt-10 font-handwriting text-4xl text-solly-pink">Avec amour, Mélissa ♡</p>
            <Link href="/notre-histoire" className="mt-8 inline-flex items-center gap-2 border-b border-[#222] pb-1 text-sm font-semibold">Découvrir notre histoire <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#1B1B1B] px-5 py-20 text-center text-white sm:py-28">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/65">Votre prochain événement</p>
        <h2 className="mx-auto max-w-3xl text-4xl leading-[1.1] tracking-[-0.045em] sm:text-6xl">On apporte la gourmandise. Vous créez les souvenirs.</h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/70">Anniversaire, réception ou événement d’entreprise : racontez-nous votre idée et imaginons la suite ensemble.</p>
        <button type="button" onClick={() => openBooking()} className="mt-9 inline-flex min-h-12 items-center gap-3 bg-white px-8 text-sm font-semibold text-black transition-colors hover:bg-solly-yellow">Demander une réservation <ArrowUpRight size={17}/></button>
      </section>
    </div>
  );
}
