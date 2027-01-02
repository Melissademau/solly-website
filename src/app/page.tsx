'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check, Clock3, Users } from 'lucide-react';
import { OnePageBookingForm } from '@/components/booking/OnePageBookingForm';
import { useBooking, ExperienceId } from '@/context/BookingContext';

const services: {
  id: ExperienceId;
  number: string;
  title: string;
  description: string;
  details: string[];
  image: string | null;
  alt: string;
}[] = [
  {
    id: 'mini-pancakes', number: '01', title: 'Chariot à mini pancakes',
    description: 'Des mini pancakes moelleux, préparés en live et servis avec des sauces et toppings gourmands.',
    details: ['Préparation en live', 'Sauces et toppings au choix'],
    image: '/images/solly-gallery/services/mini-pancakes-live.webp', alt: 'Mini pancakes préparés en direct par notre équipe Solly',
  },
  {
    id: 'croffles', number: '02', title: 'Chariot à gaufres croustillantes',
    description: 'Le croissant revisité : gaufré, doré et caramélisé, accompagné de garnitures gourmandes.',
    details: ['Service par notre équipe', 'Garnitures selon la formule'],
    image: '/images/solly-gallery/services/croffles-actual.webp', alt: 'Croffles Solly servis dans une barquette',
  },
  {
    id: 'cake-bar', number: '03', title: 'Chariot à gâteaux',
    description: 'Une sélection de douceurs à personnaliser avec des sauces et toppings, selon l’univers de votre fête.',
    details: ['Présentation soignée', 'Garnitures personnalisables'],
    image: '/images/solly-assets/01-accueil/cake-bar-preview.png', alt: 'Cake Bar Solly',
  },
  {
    id: 'barbe-a-papa', number: '04', title: 'Chariot à barbe à papa',
    description: 'Une douceur incontournable confectionnée devant vos invités pour une touche festive.',
    details: ['Préparation sur place', 'Animation sucrée'],
    image: '/images/solly-gallery/services/barbe-a-papa.webp', alt: 'Barbe à papa bleue avec le logo Solly sur fond jaune',
  },
  {
    id: 'boissons', number: '05', title: 'Bar à boissons',
    description: 'Une sélection de jus et boissons fraîches pour accompagner votre réception.',
    details: ['Service des boissons', 'Sélection sur devis'],
    image: '/images/solly-gallery/services/boissons.webp', alt: 'Boissons fraîches Solly',
  },
  {
    id: 'pop-corn', number: '06', title: 'Chariot à pop-corn',
    description: 'Du pop-corn croustillant préparé pour une pause gourmande et conviviale.',
    details: ['Animation pop-corn', 'Service par notre équipe'],
    image: '/images/solly-gallery/services/pop-corn.webp', alt: 'Photo Solly de pop-corn',
  },
  {
    id: 'salades', number: '07', title: 'Bar à salades',
    description: 'Une sélection fraîche et colorée, composée selon les envies de vos invités.',
    details: ['Bar salé', 'Composition sur mesure'],
    image: '/images/solly-gallery/services/salades.webp', alt: 'Photo Solly de salades',
  },
  {
    id: 'glaces', number: '08', title: 'Bar à glaces',
    description: 'Une parenthèse glacée avec des saveurs gourmandes et leurs accompagnements.',
    details: ['Bar à glaces', 'Service selon la formule'],
    image: '/images/solly-gallery/services/glaces.webp', alt: 'Photo Solly de glaces',
  },
];

const eventTypes = [
  { number: '01', title: 'Mariages', eventType: 'Mariage', description: 'Une touche gourmande pour votre plus beau jour.', image: '/images/solly-gallery/events/mariages.webp', tone: 'bg-[#F8E8EC]' }, 
  { number: '02', title: 'Anniversaires', eventType: 'Anniversaire', description: 'Des douceurs à partager, des souvenirs à créer.', image: '/images/solly-gallery/events/anniversaires.webp', tone: 'bg-[#FBF0DE]' }, 
  { number: '03', title: 'Entreprises', eventType: 'Événement d’entreprise', description: 'Des expériences gourmandes qui marquent les esprits.', image: '/images/solly-gallery/events/entreprises.webp', tone: 'bg-[#EFE6E6]' }, 
  { number: '04', title: 'Événements privés', eventType: 'Autre événement', description: 'Baby showers, brunchs et moments entre proches.', image: '/images/solly-gallery/events/prives.webp', tone: 'bg-[#F7E8DE]' }, 
];

const gallerySlots = [
  { label: 'Nos instants gourmands', image: '/images/solly-gallery/gallery/instants.webp' },
  { label: 'Des détails qui comptent', image: '/images/solly-gallery/gallery/details.webp' },
  { label: 'De beaux souvenirs', image: '/images/solly-gallery/gallery/souvenirs.webp' },
  { label: 'Un moment à partager', image: '/images/solly-gallery/gallery/partager.webp' },
  { label: 'Votre événement, notre touche', image: '/images/solly-gallery/gallery/chariot-solly.webp' },
];

export default function HomePage() {
  const { setFormData } = useBooking();

  const preselectService = (id: ExperienceId) => {
    setFormData(prev => ({
      ...prev,
      selectedExperiences: [id],
      selectedBars: [id],
      mainBar: id,
    }));
  };

  const preselectEvent = (eventType: string) => {
    setFormData(prev => ({ ...prev, eventType }));
  };

  return (
    <div className="min-h-screen bg-white text-[#242124]">
      <section id="accueil" className="relative isolate mx-3 mt-4 flex min-h-[580px] scroll-mt-36 items-center overflow-hidden rounded-[26px] bg-[#241a1c] py-16 text-white sm:mx-5 sm:mt-5 sm:min-h-[650px] sm:rounded-[32px] lg:mx-8 lg:min-h-[690px] lg:rounded-[36px]">
        {/* Photo réelle du chariot Solly : visuel de couverture. */}
        <Image src="/images/solly-gallery/hero/chariot-solly.webp" alt="Chariot gourmand Solly personnalisé pour un événement à Dakar" fill priority sizes="100vw" className="object-cover object-[center_66%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/20 lg:from-black/80 lg:via-black/45 lg:to-transparent" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-[1330px] px-6 sm:px-10 lg:px-11">
          <div className="max-w-[660px] lg:ml-[7%]">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#F3A3C9] sm:text-xs">Événements</p>
            <h1 className="max-w-[690px] text-[clamp(2.85rem,5.25vw,5.35rem)] font-bold leading-[1.04] tracking-[-0.045em]">
              Invitez Solly<br className="hidden sm:block" /> à votre <span className="text-[#F3A3C9]">événement.</span>
            </h1>
            <p className="mt-7 max-w-[530px] text-[15px] leading-7 text-white/95 sm:text-[17px] sm:leading-8">
              Mini pancakes, croffles et douceurs préparés en live par notre équipe pour vos anniversaires, mariages et célébrations à Dakar.
            </p>
            <a href="#reservation" className="mt-8 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#F3A3C9] px-8 text-sm font-bold text-[#1E151B] shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-colors hover:bg-solly-pink hover:text-white sm:text-base">Réserver <ArrowRight size={19}/></a>
            <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white sm:mt-14 sm:text-sm">
              <span className="border-l-2 border-[#F3A3C9] pl-4"><strong>10–200+</strong> invités</span>
              <span className="border-l-2 border-[#F3A3C9] pl-4">Servi par notre équipe</span>
              <span className="border-l-2 border-[#F3A3C9] pl-4">Dakar &amp; alentours</span>
            </div>
          </div>
        </div>
      </section>

      <section id="evenements" className="scroll-mt-36 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-10 lg:px-12">
          <div className="mb-9 flex flex-col gap-5 md:mb-11 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Pour chaque célébration</p>
              <h2 className="max-w-[700px] text-[clamp(2.25rem,4vw,3.55rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                Quel événement <span className="text-solly-pink">préparez-vous&nbsp;?</span>
              </h2>
            </div>
            <p className="max-w-[315px] text-sm leading-7 text-[#4D4749]">À chaque occasion, sa petite touche de gourmandise. Solly s’invite à vos moments précieux.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {eventTypes.map(event => (
              <a key={event.number} href="#reservation" onClick={() => preselectEvent(event.eventType)} className={`group relative isolate flex aspect-[3/4] min-h-[310px] flex-col justify-end overflow-hidden rounded-[26px] p-6 transition-transform duration-300 hover:-translate-y-1 ${event.tone}`}>
                <Image src={event.image} alt={`Célébration ${event.title.toLowerCase()}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5" aria-hidden="true"/>
                <span className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/90 text-xs font-bold text-[#242124]">{event.number}</span>
                <h3 className="relative mt-5 text-[25px] font-semibold leading-tight tracking-[-0.03em] text-white">{event.title}</h3>
                <p className="relative mt-3 text-[13px] leading-[1.6] text-white/90">{event.description}</p>
                <span className="relative mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#F3A3C9]">Préparer mon événement <ArrowUpRight size={15}/></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="offres" className="scroll-mt-36 bg-[#FAF8F7] py-16 sm:py-22">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-10 lg:px-12">
          <div className="mb-10 max-w-[690px]">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Nos offres</p>
            <h2 className="text-[clamp(2.3rem,4.2vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.045em]">Notre carte <span className="text-solly-pink">événementielle.</span></h2>
            <p className="mt-4 max-w-[630px] text-sm leading-7 text-[#4B4547] sm:text-[15px]">Choisissez une ou plusieurs expériences gourmandes. Notre équipe adapte la prestation au nombre d’invités, à la durée du service et à votre événement.</p>
          </div>
          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {services.map(service => (
              <article id={service.id} key={service.id} className="group flex h-full scroll-mt-36 flex-col overflow-hidden rounded-[22px] border border-[#ECE7E6] bg-white shadow-[0_6px_24px_rgba(27,20,20,0.035)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F8F1EF]">
                  {service.image ? (
                    <Image src={service.image} alt={service.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 bg-[#F9F4F2] text-center">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#63575B]">Solly</span>
                      <span className="text-xs text-[#494245]">Photo à venir</span>
                    </div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold">{service.number}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-[19px] font-semibold leading-[1.2] tracking-[-0.035em]">{service.title}</h3>
                  <p className="mt-2 min-h-[75px] text-[12px] leading-[1.6] text-[#423D3F]">{service.description}</p>
                  <div className="mt-4 space-y-2 border-t border-[#EEE8E8] pt-4">
                    {service.details.map(detail => (
                      <div key={detail} className="flex items-start gap-2 text-[12px] leading-5 text-[#4C4749]">
                        <Check size={15} className="mt-0.5 shrink-0 text-solly-pink" />{detail}
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <div className="mt-4 flex items-center gap-4 rounded-[13px] bg-[#FAF7F7] px-3 py-3 text-[11px] text-[#494245]">
                      <span className="inline-flex items-center gap-1.5"><Users size={14} className="text-solly-pink"/> Invités sur devis</span>
                      <span className="inline-flex items-center gap-1.5"><Clock3 size={14} className="text-solly-pink"/> Durée à définir</span>
                    </div>
                    <a href="#reservation" onClick={() => preselectService(service.id)} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F3A3C9] px-5 text-[13px] font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">Demander un devis <ArrowUpRight size={16}/></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-6 text-[#5A5054]">Les frais de déplacement sont payants et varient selon le lieu. Les tarifs et la durée de service sont adaptés à votre demande. Les visuels manquants seront remplacés par nos photos.</p>
        </div>
      </section>

      <section id="galerie" className="scroll-mt-36 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-10 lg:px-12">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Galerie Solly</p>
              <h2 className="text-[clamp(2.3rem,4vw,3.55rem)] font-semibold leading-[1.08] tracking-[-0.04em]">Des instants <span className="text-solly-pink">à croquer.</span></h2>
            </div>
            <a href="https://www.instagram.com/mon_solly/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold">Voir Instagram <ArrowUpRight size={16}/></a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {gallerySlots.map((slot, index) => (
              <div key={slot.label} className={`group relative overflow-hidden rounded-[20px] bg-[#FBF9F8] ${index === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}>
                <Image src={slot.image} alt={slot.label} fill sizes={index === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'} className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 pb-4 pt-12">
                  <span className="text-[11px] font-semibold text-white sm:text-xs">{slot.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="notre-histoire" className="scroll-mt-36 bg-[#FBF8F5] py-16 sm:py-22">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:px-12">
          <div className="order-1">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-solly-pink">Derrière Solly</p>
            <h2 className="max-w-[620px] text-[clamp(2rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[#242124]">
              <span className="text-solly-pink">Deux sœurs.</span><br />Une idée gourmande.
            </h2>
            <p className="mt-7 text-[15px] leading-8 text-[#4C4240]">
              Nous, c’est Mélissa et Isla. Pendant plus d’un an, nous avons imaginé Solly entre nos journées bien remplies, nos idées et nos essais. Nous voulions créer quelque chose de beau, de bon et de joyeux. Un petit moment qui rassemble et qui reste.
            </p>
            <p className="mt-4 text-[15px] leading-8 text-[#4C4240]">
              Chez Solly, nous croyons que les plus beaux moments se cachent aussi dans les détails. Une jolie présentation, une douceur partagée, un sourire autour du chariot…
            </p>
            <p className="mt-4 text-[15px] leading-8 text-[#4C4240]">
              À Dakar, notre équipe prépare et sert des expériences gourmandes pour accompagner vos célébrations.
            </p>
            <p className="mt-7 font-handwriting text-[clamp(2rem,3vw,2.7rem)] text-[#332721]">
              Mélissa &amp; Isla ♡
            </p>
          </div>
          <div className="order-2 grid grid-cols-2 items-center gap-3 sm:gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-[#F0E7DF] sm:rounded-[27px]">
              <Image src="/images/solly-gallery/story/melissa-isla-tablier.webp" alt="Membre de l’équipe Solly en tablier jaune, préparant les mini pancakes sur le chariot" fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 45vw, 23vw" className="object-cover object-center" />
            </div>
            <div className="relative aspect-[3/4] translate-y-5 overflow-hidden rounded-[24px] bg-[#F0E7DF] sm:translate-y-7 sm:rounded-[27px]">
              <Image src="/images/solly-gallery/story/melissa-isla-service.webp" alt="Préparation des mini pancakes par l’équipe Solly pendant un événement" fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 45vw, 23vw" className="object-cover object-[center_45%]" />
            </div>
          </div>
        </div>
      </section>

      <section id="references" className="scroll-mt-36 border-y border-[#F1E9EB] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-10">
          <div className="mb-9 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Nos beaux rendez-vous</p>
            <h2 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
              Ils nous ont fait <span className="text-solly-pink">confiance.</span>
            </h2>
          </div>
          <div className="grid grid-cols-3 items-center gap-3 sm:gap-6">
            <div className="flex min-h-[112px] items-center justify-center rounded-[20px] border border-[#F0E9EB] bg-[#FCFAFA] px-2 py-6 sm:min-h-[152px] sm:px-6">
              <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_38oPfhGRe6g0vgAq69KTiVhKzf0/fc822b01-2608-4347-8d7c-a9e9abd8d89b.jpg" alt="Logo officiel de Vougaland" loading="lazy" className="h-[78px] w-[78px] rounded-[12px] object-contain sm:h-[112px] sm:w-[112px]" />
            </div>
            <div className="flex min-h-[112px] items-center justify-center rounded-[20px] border border-[#F0E9EB] bg-[#FCFAFA] px-2 py-4 sm:min-h-[152px] sm:px-6">
              <img src="https://images.squarespace-cdn.com/content/v1/5ffecab24238c72aaf3d2c35/51579208-1729-490d-86e3-ce052e587954/DWG%2B-%2Blogo1.png" alt="Logo officiel du Dakar Women's Group (DWG)" loading="lazy" className="h-[66px] w-auto max-w-full object-contain sm:h-[96px]" />
            </div>
            <div className="flex min-h-[112px] items-center justify-center rounded-[20px] border border-[#F0E9EB] bg-[#FCFAFA] px-2 py-6 sm:min-h-[152px] sm:px-6">
              <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_38oPfhGRe6g0vgAq69KTiVhKzf0/c54bdfaa-0eb4-40fc-b8ce-b19c6ac818ed.jpg" alt="Logo officiel de ONE’XPO" loading="lazy" className="h-[78px] w-[78px] rounded-[12px] object-contain sm:h-[112px] sm:w-[112px]" />
            </div>
          </div>
        </div>
      </section>

      <section id="reservation" className="scroll-mt-36 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[930px] px-5 sm:px-10">
          <div className="mb-9 text-center">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-solly-pink">Réservations 2027</p>
            <h2 className="text-[clamp(2.3rem,4.5vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.045em]">Parlons de <span className="text-solly-pink">votre événement.</span></h2>
            <p className="mx-auto mt-4 max-w-[660px] text-sm leading-7 text-[#4B4547] sm:text-[15px]">Date, lieu, nombre d’invités et expériences souhaitées : partagez les détails avec notre équipe pour recevoir une proposition adaptée.</p>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-[#EEE8E8] bg-white p-0">
            <OnePageBookingForm/>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-36 mx-3 mb-5 rounded-[26px] bg-[#1B1B1B] px-6 py-13 text-center text-white sm:mx-5 sm:rounded-[34px] sm:py-16 lg:mx-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/65">Restons en contact</p>
        <h2 className="mx-auto max-w-3xl text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.1] tracking-[-0.04em]">La beauté en bouchées.</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/75">Une question sur une prestation ? Notre équipe est à votre écoute pour votre prochain événement à Dakar.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href="https://wa.me/221776900458?text=Bonjour%20Solly%20%21%20Je%20souhaite%20avoir%20des%20renseignements%20sur%20vos%20chariots%20pour%20un%20%C3%A9v%C3%A9nement." target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F3A3C9] px-6 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">Nous écrire <ArrowUpRight size={17}/></a>
          <a href="https://www.instagram.com/mon_solly/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#1E151B]">Instagram <ArrowUpRight size={17}/></a>
        </div>
      </section>
    </div>
  );
}
