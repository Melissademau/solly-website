'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Clock3, Users, Sparkles } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

const services = [
  {
    id: 'mini-pancakes',
    number: '01',
    title: 'Mini Pancakes Bar',
    tag: 'Préparés en live',
    description: 'De petites bouchées moelleuses préparées devant vos invités, à savourer avec nos sauces et toppings gourmands.',
    image: '/images/mini-pancakes/pancakes-preview.webp',
    alt: 'Mini pancakes et garnitures Solly',
    features: ['Préparation et service par notre équipe', 'Sauces et toppings à composer', 'Présentation adaptée à votre événement'],
  },
  {
    id: 'croffles',
    number: '02',
    title: 'Croffles Bar',
    tag: 'Croustillants & gourmands',
    description: 'Le mariage gourmand du croissant et de la gaufre : une douceur dorée, caramélisée et servie avec nos accompagnements.',
    image: '/images/croffles/croffle-preview.webp',
    alt: 'Croffles gourmands Solly',
    features: ['Service assuré par notre équipe', 'Sauces et toppings selon la formule', 'Une pause gourmande pour vos convives'],
  },
  {
    id: 'cake-bar',
    number: '03',
    title: 'Cake Bar',
    tag: 'À personnaliser',
    description: 'Une expérience ludique et gourmande autour de bouchées sucrées et de garnitures à choisir.',
    image: '/images/solly-assets/01-accueil/cake-bar-preview.png',
    alt: 'Cake Bar Solly',
    features: ['Présentation soignée', 'Choix de sauces et de toppings', 'Service et accompagnement par notre équipe'],
  },
];

export default function ExperiencesPage() {
  const { openBooking } = useBooking();

  return (
    <div className="min-h-screen bg-white pb-12 text-[#242124]">
      <section className="mx-3 mt-4 overflow-hidden rounded-[26px] bg-[#FAF5F5] sm:mx-5 sm:mt-5 sm:rounded-[32px] lg:mx-8 lg:rounded-[36px]">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-18 sm:px-10 sm:py-22 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-18 lg:px-12 lg:py-24">
          <div className="max-w-[620px]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-solly-pink">Nos expériences gourmandes</p>
            <h1 className="text-[clamp(2.9rem,5.3vw,5.3rem)] font-bold leading-[1.04] tracking-[-0.05em]">
              À chaque envie, <span className="text-solly-pink">sa petite douceur.</span>
            </h1>
            <p className="mt-7 max-w-[540px] text-base leading-8 text-[#625C5E] sm:text-lg">
              Des chariots gourmands et des animations pensées pour vos célébrations à Dakar. Choisissez l’expérience qui vous plaît, nous préparons votre proposition selon votre événement.
            </p>
            <a href="#prestations" className="mt-8 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#F3A3C9] px-7 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">
              Découvrir nos offres <ArrowRight size={18} />
            </a>
          </div>
          <div className="relative min-h-[330px] overflow-hidden rounded-[28px] bg-[#F1E8E4] sm:min-h-[450px]">
            <Image src="/images/mini-pancakes/pancakes-preview.webp" alt="L’univers gourmand Solly" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="prestations" className="scroll-mt-36 py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-solly-pink">Notre carte événementielle</p>
          <h2 className="max-w-[780px] text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">Vos gourmandises préférées, <span className="text-solly-pink">servies par Solly.</span></h2>
          <p className="mt-5 max-w-[680px] text-[15px] leading-7 text-[#71696B]">
            Chaque demande est étudiée selon le nombre de convives, la durée de présence, le lieu et les options souhaitées. Les prix sont communiqués dans votre devis personnalisé.
          </p>
          <div className="mt-12 space-y-8">
            {services.map((service) => (
              <article id={service.id} key={service.id} className="scroll-mt-36 grid overflow-hidden rounded-[30px] border border-[#F1E8E9] bg-[#FCFAF9] lg:grid-cols-[.94fr_1.06fr]">
                <div className="relative min-h-[330px] bg-[#F4ECEB] sm:min-h-[430px]">
                  <Image src={service.image} alt={service.alt} fill sizes="(max-width: 1024px) 100vw, 46vw" className="object-cover" />
                  <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold">{service.number}</span>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">{service.tag}</p>
                  <h3 className="text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{service.title}</h3>
                  <p className="mt-5 max-w-[550px] text-[15px] leading-8 text-[#615B5C]">{service.description}</p>
                  <ul className="mt-7 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[#4A4547]"><Check size={18} className="mt-0.5 shrink-0 text-solly-pink" />{feature}</li>
                    ))}
                  </ul>
                  <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#E8E0E2] pt-6">
                    <div className="flex items-start gap-2"><Users size={18} className="mt-0.5 text-solly-pink" /><div><p className="text-xs text-[#8B8183]">Invités</p><p className="mt-1 text-sm font-bold">Selon votre événement</p></div></div>
                    <div className="flex items-start gap-2"><Clock3 size={18} className="mt-0.5 text-solly-pink" /><div><p className="text-xs text-[#8B8183]">Durée du service</p><p className="mt-1 text-sm font-bold">Sur devis</p></div></div>
                  </div>
                  <button type="button" onClick={() => openBooking({ experience: service.title })} className="mt-8 inline-flex min-h-13 w-fit items-center gap-3 rounded-full bg-[#F3A3C9] px-7 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">
                    Demander un devis <ArrowUpRight size={19}/>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-3 mb-6 rounded-[28px] bg-[#FBF0F2] px-6 py-16 sm:mx-5 sm:rounded-[34px] sm:py-20 lg:mx-8">
        <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[1fr_.95fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-solly-pink">Encore plus de gourmandise</p>
            <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.04em] sm:text-5xl">Une expérience <span className="text-solly-pink">à votre image.</span></h2>
            <p className="mt-6 max-w-[520px] text-base leading-8 text-[#665D60]">Envie de barbe à papa, de boissons ou de plusieurs animations pour le même événement ? Parlez-nous de vos envies lors de votre demande : nous étudierons les possibilités avec vous.</p>
            <button type="button" onClick={() => openBooking()} className="mt-8 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#F3A3C9] px-7 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">Parlons de votre projet <ArrowRight size={19}/></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {label:'Barbe à papa',note:'Sur demande'},
              {label:'Boissons',note:'Selon l’événement'},
              {label:'Plusieurs bars',note:'Formule personnalisée'},
              {label:'Habillage du chariot',note:'Options sur devis'},
            ].map((extra) => (
              <div key={extra.label} className="flex min-h-36 flex-col justify-between rounded-[22px] border border-[#F3DFE4] bg-white p-5">
                <Sparkles size={20} className="text-solly-pink"/>
                <div><h3 className="text-lg font-semibold">{extra.label}</h3><p className="mt-1 text-xs text-[#8A7B80]">{extra.note}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 py-5 text-center sm:px-10">
        <p className="text-sm text-[#72686B]">Vous organisez un anniversaire, un mariage ou un événement d’entreprise ?</p>
        <Link href="/#evenements" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-solly-pink hover:underline">Découvrir les occasions que nous accompagnons <ArrowUpRight size={17}/></Link>
      </div>
    </div>
  );
}
