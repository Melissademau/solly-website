'use client';

import { GamifiedBookingFlow } from '@/components/booking/GamifiedBookingFlow';

export default function ReservationPage() {
  return (
    <div className="min-h-screen bg-white pb-20 text-[#242124]">
      <section className="mx-auto max-w-[920px] px-5 pt-14 sm:px-10 sm:pt-18">
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Réservations</p>
        <h1 className="text-[clamp(2.5rem,5vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
          Racontez-nous <span className="text-solly-pink">votre événement.</span>
        </h1>
        <p className="mt-5 max-w-[720px] text-[15px] leading-8 text-[#665F62]">
          Précisez la date, le lieu, les invités et vos envies gourmandes. Notre équipe vous accompagne pour préparer une proposition sur mesure.
        </p>
        <div className="mt-10 overflow-hidden rounded-[26px] border border-[#EEE8E8] bg-[#FAF8F7] p-3 sm:p-6">
          <GamifiedBookingFlow isInline={true}/>
        </div>
      </section>
    </div>
  );
}
