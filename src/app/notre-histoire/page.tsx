'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

export default function NotreHistoirePage() {
  const { openBooking } = useBooking();
  return (
    <div className="min-h-screen bg-white pb-24 text-[#242124]">
      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 pt-14 sm:px-10 sm:pt-18 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#FAF5F2]">
          <Image src="/images/solly-assets/05-experience/femmes-chariot.png" alt="L’équipe et le chariot gourmand Solly" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover"/>
        </div>
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-solly-pink">Notre histoire</p>
          <h1 className="text-[clamp(2.6rem,4.7vw,4.6rem)] font-semibold leading-[1.07] tracking-[-0.045em]">
            Les petites attentions font les <span className="text-solly-pink">grands souvenirs.</span>
          </h1>
          <p className="mt-7 text-[15px] leading-8 text-[#5E585A]">Chez Solly, nous croyons que les plus beaux moments se cachent aussi dans les détails. Une jolie présentation, une douceur partagée, un sourire autour du chariot…</p>
          <p className="mt-4 text-[15px] leading-8 text-[#5E585A]">À Dakar, notre équipe prépare et sert des expériences gourmandes pour accompagner les anniversaires, mariages, événements d’entreprise et célébrations privées.</p>
          <p className="mt-8 font-handwriting text-[37px] text-solly-pink">Avec Amour, Mélissa</p>
          <button type="button" onClick={() => openBooking()} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F3A3C9] px-6 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">Inviter Solly à mon événement <ArrowUpRight size={17}/></button>
        </div>
      </section>
      <section className="mx-3 mt-20 rounded-[28px] bg-[#FAF7F7] px-6 py-16 sm:mx-5 sm:rounded-[34px] lg:mx-8">
        <div className="mx-auto grid max-w-[1160px] gap-7 md:grid-cols-3">
          {[
            {number: '01', title: 'La gourmandise', description: 'Des bouchées préparées avec soin et servies dans une atmosphère conviviale.'},
            {number: '02', title: 'Les détails', description: 'Une présentation élégante qui s’intègre à l’univers de votre événement.'},
            {number: '03', title: 'Le partage', description: 'Une équipe présente pour accueillir et servir vos invités.'},
          ].map((value) => (
            <div key={value.number} className="rounded-[24px] bg-white p-7">
              <span className="text-xs font-bold text-solly-pink">{value.number}</span>
              <h2 className="mt-5 text-2xl font-semibold">{value.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#665F62]">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
