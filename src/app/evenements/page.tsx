'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

const eventTypes = [
  { title: 'Mariages', eventType: 'Mariage', subtitle: 'Une touche gourmande pour votre plus beau jour.', description: 'Un service raffiné pour prolonger les moments de partage avec vos invités.' },
  { title: 'Anniversaires', eventType: 'Anniversaire', subtitle: 'De petites douceurs pour de grands souvenirs.', description: 'Une animation conviviale, pensée pour petits et grands.' },
  { title: 'Entreprises', eventType: 'Événement d’entreprise', subtitle: 'Une pause gourmande qui rassemble.', description: 'Lancements, événements d’équipe, rencontres clients et activations.' },
  { title: 'Événements privés', eventType: 'Autre événement', subtitle: 'Vos moments, votre ambiance.', description: 'Brunchs, baby showers, garden parties et fêtes de famille.' },
];

export default function EvenementsPage() {
  const { openBooking } = useBooking();
  return (
    <div className="min-h-screen bg-white pb-24 text-[#242124]">
      <section className="mx-auto max-w-[1240px] px-5 pt-14 sm:px-10 sm:pt-18 lg:px-12">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Les événements Solly</p>
        <h1 className="max-w-[740px] text-[clamp(2.6rem,5vw,4.7rem)] font-semibold leading-[1.07] tracking-[-0.045em]">À chaque célébration, <span className="text-solly-pink">sa petite attention.</span></h1>
        <p className="mt-6 max-w-[650px] text-[15px] leading-8 text-[#655D60]">Anniversaire, mariage, événement d’entreprise ou fête privée : Solly apporte ses animations gourmandes et son équipe à votre réception à Dakar.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {eventTypes.map((event, index) => (
            <article key={event.title} className="flex flex-col rounded-[26px] border border-[#EEE8E8] bg-[#FAF8F7] p-7 sm:p-9">
              <span className="text-xs font-semibold tracking-[0.15em] text-solly-pink">0{index + 1}</span>
              <h2 className="mt-7 text-[28px] font-semibold tracking-[-0.035em] sm:text-[32px]">{event.title}</h2>
              <p className="mt-3 text-[15px] font-semibold">{event.subtitle}</p>
              <p className="mt-3 min-h-[65px] text-sm leading-7 text-[#665F62]">{event.description}</p>
              <div className="mt-5 flex items-center gap-2 text-sm text-[#4D4749]"><Check size={17} className="text-solly-pink"/> Service et animation par l’équipe Solly</div>
              <button type="button" onClick={() => openBooking({ eventType: event.eventType })} className="mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-[#F3A3C9] px-6 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">Préparer mon événement <ArrowUpRight size={17}/></button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
