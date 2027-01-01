'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

const offers = [
  {
    number: '01',
    title: 'Mini pancakes',
    description: 'Mini pancakes préparés en live, avec sauces et toppings selon vos envies.',
    details: 'Préparation en live · Service par l’équipe',
    image: '/images/mini-pancakes/pancakes-preview.webp',
    alt: 'Mini pancakes Solly',
    anchor: 'mini-pancakes',
  },
  {
    number: '02',
    title: 'Croffles',
    description: 'Croissants gaufrés et caramélisés, servis avec de délicieuses garnitures.',
    details: 'Service gourmand · Options sur devis',
    image: '/images/croffles/croffle-preview.webp',
    alt: 'Croffle gourmand Solly',
    anchor: 'croffles',
  },
  {
    number: '03',
    title: 'Cake Bar',
    description: 'Une expérience à composer avec sauces, gourmandises et toppings.',
    details: 'Bar personnalisé · Service par l’équipe',
    image: '/images/solly-assets/01-accueil/cake-bar-preview.png',
    alt: 'Cake Bar Solly',
    anchor: 'cake-bar',
  },
];

const eventTypes = [
  {
    number: '01',
    title: 'Mariages',
    description: 'Une touche gourmande pour votre plus beau jour.',
    tone: 'bg-[#F8E8EC]',
  },
  {
    number: '02',
    title: 'Anniversaires',
    description: 'Des douceurs à partager, des souvenirs à créer.',
    tone: 'bg-[#FBF0DE]',
  },
  {
    number: '03',
    title: 'Entreprises',
    description: 'Des expériences gourmandes qui marquent les esprits.',
    tone: 'bg-[#EFE6E6]',
  },
  {
    number: '04',
    title: 'Événements privés',
    description: 'Baby showers, brunchs et moments entre proches.',
    tone: 'bg-[#F7E8DE]',
  },
];

const gallerySlots = ['Nos instants gourmands', 'Des détails qui comptent', 'De beaux souvenirs', 'Un moment à partager', 'Votre événement, notre touche'];

export default function HomePage() {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-white text-[#242424]">
      <section className="relative isolate mx-3 mt-4 flex min-h-[620px] items-center overflow-hidden rounded-[26px] bg-[#241a1c] py-16 text-white sm:mx-5 sm:mt-5 sm:min-h-[690px] sm:rounded-[32px] lg:mx-8 lg:min-h-[730px] lg:rounded-[36px]">
        {/* Photo temporaire : sera remplacée par la photo définitive du chariot Solly. */}
        <Image
          src="/images/solly-assets/01-accueil/hero-cart.webp"
          alt="Chariot gourmand Solly lors d'un événement"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/20 lg:from-black/80 lg:via-black/45 lg:to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-[1330px] px-6 sm:px-10 lg:px-11">
          <div className="max-w-[660px] lg:ml-[7%]">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#F3A3C9] sm:text-xs">
              Événements
            </p>
            <h1 className="max-w-[690px] text-[clamp(2.85rem,5.25vw,5.35rem)] font-bold leading-[1.04] tracking-[-0.045em]">
              Invitez Solly<br className="hidden sm:block" /> à votre <span className="text-[#F3A3C9]">événement.</span>
            </h1>
            <p className="mt-7 max-w-[530px] text-[15px] leading-7 text-white/95 sm:text-[17px] sm:leading-8">
              Mini pancakes, croffles et douceurs préparés en live par notre équipe pour vos anniversaires, mariages et célébrations à Dakar.
            </p>
            <Link href="/reservation" className="mt-8 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#F3A3C9] px-8 text-sm font-bold text-[#1E151B] shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-colors hover:bg-solly-pink hover:text-white sm:text-base">
              Réserver <ArrowRight size={19}/>
            </Link>
            <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white sm:mt-14 sm:text-sm">
              <span className="border-l-2 border-solly-pink pl-4"><strong>20–200+</strong> invités</span>
              <span className="border-l-2 border-solly-pink pl-4">Servi par notre équipe</span>
              <span className="border-l-2 border-solly-pink pl-4">Dakar &amp; alentours</span>
            </div>
          </div>
        </div>
      </section>

      <section id="evenements" className="scroll-mt-36 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-12">
          <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-solly-pink">Pour chaque célébration</p>
              <h2 className="max-w-[740px] text-[clamp(2.5rem,5vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
                Quel événement <span className="text-solly-pink">préparez-vous&nbsp;?</span>
              </h2>
            </div>
            <p className="max-w-[330px] text-[15px] leading-7 text-[#666]">À chaque occasion, sa petite touche de gourmandise. Solly s'invite à vos moments précieux.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {eventTypes.map((event) => (
              <Link key={event.number} href="/evenements" className="group relative isolate flex aspect-[3/4] min-h-[310px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#F7F1EE] p-6 text-[#242424] transition-transform duration-300 hover:-translate-y-1">
                <div className={`absolute inset-0 ${event.tone}`} aria-hidden="true" />
                <div className="absolute -right-14 -top-8 h-[75%] w-[100%] rounded-full border-[28px] border-white/45 transition-transform duration-500 group-hover:scale-105" aria-hidden="true" />
                <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-xs font-bold">{event.number}</div>
                <span className="relative mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#5E5253]">Votre événement, notre touche</span>
                <h3 className="relative text-[25px] font-semibold leading-tight tracking-[-0.04em]">{event.title}</h3>
                <p className="relative mt-3 max-w-[215px] text-[13px] leading-[1.6] text-[#514A4A]">{event.description}</p>
                <span className="relative mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1B1C] text-white transition-colors group-hover:bg-solly-pink" aria-label="Découvrir les événements"><ArrowUpRight size={18}/></span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#8C8585]">Des visuels d'événements pourront être ajoutés à ces cartes par la suite.</p>
        </div>
      </section>

      <section id="offres" className="scroll-mt-36 bg-[#FAF8F7] py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-solly-pink">Nos expériences gourmandes</p>
              <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">À chaque envie,<br /><span className="text-solly-pink">sa petite douceur.</span></h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#666]">Des chariots gourmands, une équipe au service de vos invités et des prestations adaptées à chaque célébration.</p>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {offers.map((offer) => (
              <Link href={`/experiences#${offer.anchor}`} key={offer.title} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#F6F3F0]">
                  <Image src={offer.image} alt={offer.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-2 text-xs font-semibold">{offer.number}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-3 px-3 pb-3">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">{offer.title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#666]">{offer.description}</p>
                    <p className="mt-4 text-xs font-semibold text-solly-pink">{offer.details}</p>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/experiences" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#242424] px-6 text-sm font-semibold transition-colors hover:bg-[#242424] hover:text-white">Découvrir nos prestations <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section id="galerie" className="scroll-mt-36 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-16">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-solly-pink">La galerie Solly</p>
              <h2 className="text-4xl tracking-[-0.045em] sm:text-6xl">Des instants <span className="text-solly-pink">à croquer.</span></h2>
            </div>
            <a href="https://www.instagram.com/solly.sn/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold">Suivez-nous sur Instagram <ArrowUpRight size={16}/></a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {gallerySlots.map((label, index) => (
              <div key={label} className={`relative flex items-center justify-center overflow-hidden rounded-[22px] border border-[#E8E6E2] bg-white ${index === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}>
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

      <section id="notre-histoire" className="scroll-mt-36 bg-[#FAF8F7] py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1250px] gap-12 px-5 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="flex min-h-[420px] items-center justify-center rounded-[28px] bg-[#F9F4F2] px-8 py-12">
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
            <p className="mt-10 font-handwriting text-4xl text-solly-pink">Avec Amour, Mélissa ♡</p>
            <Link href="/notre-histoire" className="mt-8 inline-flex items-center gap-2 border-b border-[#222] pb-1 text-sm font-semibold">Découvrir notre histoire <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section className="mx-3 mb-5 rounded-[26px] bg-[#1B1B1B] px-5 py-20 text-center text-white sm:mx-5 sm:rounded-[34px] sm:py-28 lg:mx-8">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/65">Votre prochain événement</p>
        <h2 className="mx-auto max-w-3xl text-4xl leading-[1.1] tracking-[-0.045em] sm:text-6xl">On apporte la gourmandise. Vous créez les souvenirs.</h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/70">Anniversaire, réception ou événement d’entreprise : racontez-nous votre idée et imaginons la suite ensemble.</p>
        <button type="button" onClick={() => openBooking()} className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-8 text-sm font-semibold text-black transition-colors hover:bg-[#F3A3C9]">Demander une réservation <ArrowUpRight size={17}/></button>
      </section>
    </div>
  );
}
