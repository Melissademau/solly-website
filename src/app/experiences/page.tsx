'use client';

import Image from 'next/image';
import { ArrowUpRight, Check, Clock3, Users } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

const services = [
  {
    id: 'mini-pancakes', number: '01', title: 'Mini Pancakes Bar',
    description: 'Des mini pancakes moelleux, préparés en live et servis avec des sauces et toppings gourmands.',
    image: '/images/mini-pancakes/pancakes-preview.webp',
    imageAlt: 'Mini pancakes Solly',
    details: ['Préparation en live', 'Sauces et toppings au choix'],
    experience: 'Mini Pancakes',
  },
  {
    id: 'croffles', number: '02', title: 'Croffles Bar',
    description: 'Le croissant revisité : gaufré, doré et caramélisé, accompagné de garnitures gourmandes.',
    image: '/images/croffles/croffle-preview.webp',
    imageAlt: 'Croffles Solly',
    details: ['Service par notre équipe', 'Garnitures selon la formule'],
    experience: 'Croffles',
  },
  {
    id: 'cake-bar', number: '03', title: 'Cake Bar',
    description: 'Une sélection de douceurs à personnaliser avec des sauces et toppings, selon l’univers de votre fête.',
    image: '/images/solly-assets/01-accueil/cake-bar-preview.png',
    imageAlt: 'Cake Bar Solly',
    details: ['Présentation soignée', 'Garnitures personnalisables'],
    experience: 'Cake Bar',
  },
  {
    id: 'barbe-a-papa', number: '04', title: 'Barbe à papa',
    description: 'L’incontournable douceur des fêtes : des barbes à papa confectionnées devant vos invités.',
    image: null,
    imageAlt: '',
    details: ['Préparation sur place', 'Animation sucrée pour les invités'],
    experience: 'Barbe à papa',
  },
  {
    id: 'boissons', number: '05', title: 'Bar à boissons',
    description: 'Une pause fraîcheur avec une sélection de jus et boissons à proposer pendant votre événement.',
    image: '/images/solly-assets/03-boissons/boissons-trio.webp',
    imageAlt: 'Sélection de boissons Solly',
    details: ['Service des boissons', 'Sélection selon la prestation'],
    experience: 'Boissons',
  },
  {
    id: 'mini-croissants', number: '06', title: 'Mini croissants',
    description: 'De petites bouchées feuilletées pour varier les plaisirs et compléter votre animation gourmande.',
    image: null,
    imageAlt: '',
    details: ['Format à partager', 'À intégrer à votre formule sur devis'],
    experience: 'Mini croissants',
  },
];

export default function ExperiencesPage() {
  const { openBooking } = useBooking();
  return (
    <div className="min-h-screen bg-white pb-20 text-[#242124]">
      <section id="prestations" className="scroll-mt-36 pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-12">
          <div className="mb-10 max-w-[700px] sm:mb-12">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Nos offres</p>
            <h1 className="text-[clamp(2.4rem,4.2vw,4rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
              Notre carte <span className="text-solly-pink">événementielle.</span>
            </h1>
            <p className="mt-5 max-w-[630px] text-[15px] leading-7 text-[#665F62] sm:text-base">
              Choisissez vos gourmandises : notre équipe prépare et sert votre expérience, avec une proposition adaptée au nombre d’invités, au lieu et à la durée de votre événement.
            </p>
          </div>
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:gap-8">
            {services.map((service) => (
              <article id={service.id} key={service.id} className="group flex h-full scroll-mt-36 flex-col overflow-hidden rounded-[26px] border border-[#EEE8E8] bg-white shadow-[0_8px_32px_rgba(27,20,20,0.045)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F1EF]">
                  {service.image ? (
                    <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F9F4F2] text-center">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9F838B]">Solly</span>
                      <span className="mt-3 text-sm text-[#9E9194]">Photo à venir</span>
                    </div>
                  )}
                  <span className="absolute left-5 top-5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#302B2C]">{service.number}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.035em] sm:text-[30px]">{service.title}</h2>
                  <p className="mt-3 min-h-[72px] text-[14px] leading-[1.7] text-[#615B5D] sm:text-[15px]">{service.description}</p>
                  <div className="mt-6 space-y-3 border-t border-[#EEE8E8] pt-5">
                    {service.details.map((detail) => (
                      <div key={detail} className="flex items-start gap-2.5 text-sm text-[#4C4749]">
                        <Check size={17} className="mt-0.5 shrink-0 text-solly-pink" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3 rounded-[18px] bg-[#FAF7F7] p-4">
                    <div className="flex items-start gap-2">
                      <Users size={17} className="mt-0.5 shrink-0 text-solly-pink" />
                      <div><p className="text-[11px] text-[#857A7D]">Invités</p><p className="mt-1 text-[13px] font-semibold">Sur devis</p></div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock3 size={17} className="mt-0.5 shrink-0 text-solly-pink" />
                      <div><p className="text-[11px] text-[#857A7D]">Durée</p><p className="mt-1 text-[13px] font-semibold">À définir</p></div>
                    </div>
                  </div>
                  <button type="button" onClick={() => openBooking({ experience: service.experience })} className="mt-6 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#F3A3C9] px-6 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">
                    Demander un devis <ArrowUpRight size={17}/>
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14 rounded-[26px] bg-[#FAF7F7] px-6 py-10 sm:px-10">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[34px]">Un événement, plusieurs envies ?</h2>
                <p className="mt-3 max-w-[650px] text-sm leading-7 text-[#655D60]">Vous pouvez demander une proposition regroupant plusieurs prestations, ainsi que la personnalisation du chariot et des supports.</p>
              </div>
              <button type="button" onClick={() => openBooking()} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#1D191B] px-6 text-sm font-bold text-white transition-colors hover:bg-solly-pink">Parlons de votre projet <ArrowUpRight size={17}/></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
