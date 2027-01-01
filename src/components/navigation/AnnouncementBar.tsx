import Link from 'next/link';

const messages = ['Réservations pour 2027 ouvertes', 'La beauté en bouchées'];

function MarqueeContent() {
  return (
    <span className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
      {Array.from({ length: 10 }, (_, repeat) =>
        messages.map((message, index) => (
          <span key={`${repeat}-${index}`} className="flex shrink-0 items-center gap-8">
            <span>{message}</span>
            <span className="text-white/50" aria-hidden="true">·</span>
          </span>
        ))
      )}
    </span>
  );
}

export function AnnouncementBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-10 items-center overflow-hidden bg-black text-white">
      <Link
        href="/#reservation"
        aria-label="Réservations pour 2027 ouvertes. La beauté en bouchées. Réserver."
        className="block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
      >
        <div className="solly-announcement-track flex w-max items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] sm:text-xs">
          <MarqueeContent />
          <MarqueeContent />
        </div>
      </Link>
    </div>
  );
}
