'use client';

import { ArrowUpRight } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

interface SollyCtaBannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  bookingPackage?: string;
  className?: string;
}

export function SollyCtaBanner({
  title = 'Et si Solly s’invitait à votre prochain événement ?',
  subtitle = 'Parlez-nous de votre célébration : nous vous aiderons à imaginer la prestation qui vous ressemble.',
  buttonText = 'Réserver',
  onButtonClick,
  bookingPackage,
  className = '',
}: SollyCtaBannerProps) {
  const { openBooking } = useBooking();
  const handleClick = () => {
    if (onButtonClick) onButtonClick();
    else if (bookingPackage) openBooking({ packageType: bookingPackage });
    else openBooking();
  };
  return (
    <section className={`mx-3 my-6 overflow-hidden rounded-[28px] bg-[#211D1F] px-6 py-16 text-white sm:mx-5 sm:rounded-[34px] sm:px-10 lg:mx-8 ${className}`}>
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-[740px]">
          <h2 className="text-[clamp(2rem,4vw,3.8rem)] font-semibold leading-[1.1] tracking-[-0.04em]">{title}</h2>
          {subtitle && <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/75">{subtitle}</p>}
        </div>
        <button type="button" onClick={handleClick} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#F3A3C9] px-6 text-sm font-bold text-[#1E151B] transition-colors hover:bg-solly-pink hover:text-white">{buttonText}<ArrowUpRight size={17}/></button>
      </div>
    </section>
  );
}
