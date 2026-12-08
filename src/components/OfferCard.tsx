import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export const OFFER_CONFIG = {
  logoImage: '/barnes-noble-logo.svg',
  rewardAmount: '$750',
  towardsText: 'Barnes & Noble Holiday Reward',
  claimUrl: 'https://linkthem.net/?offer_id=4348&aff_id=144361',
} as const;

const OFFER_STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 3-5 Recommended Deals',
  'Claim Reward in your Email',
];

export function OfferCard() {
  const [logoLoadError, setLogoLoadError] = useState(false);

  return (
    <section
      aria-label="Barnes & Noble holiday reward offer"
      className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-b from-[#0E3124] via-[#0A251B] to-[#071A12] p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75),0_0_48px_-14px_rgba(226,193,112,0.22)] ring-1 ring-brand-500/35 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(226,193,112,0.14),transparent)]"
      />

      <div className="relative flex h-44 w-full items-center justify-center">
        {!logoLoadError ? (
          <img
            src={OFFER_CONFIG.logoImage}
            alt="Barnes & Noble logo"
            referrerPolicy="no-referrer"
            onError={() => setLogoLoadError(true)}
            className="h-44 w-auto max-w-full object-contain"
          />
        ) : (
          <div className="flex h-44 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-brand-500/40 bg-[#05150E] px-4 text-center">
            <span className="font-display text-xl font-bold tracking-wide text-brand-500">
              Barnes &amp; Noble
            </span>
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="my-5 h-px w-full bg-gradient-to-r from-transparent via-brand-500 to-transparent"
      />

      <div className="text-center">
        <h1 className="font-display animate-breathe text-6xl font-bold tracking-tight text-brand-500 tabular-nums">
          {OFFER_CONFIG.rewardAmount}
        </h1>
        <p className="mt-2 text-lg font-medium text-[#F8F4EA]">
          {OFFER_CONFIG.towardsText}
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-brand-500/25 bg-[#04120C]/65 p-4 sm:p-5">
        <ol className="divide-y divide-brand-500/15">
          {OFFER_STEPS.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-[#061810] tabular-nums">
                {index + 1}
              </span>
              <span className="text-[15px] font-medium leading-snug text-[#F3EFE6]">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6">
        <a
          href={OFFER_CONFIG.claimUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-base font-bold tracking-wide text-[#061810] shadow-[0_8px_22px_-6px_rgba(226,193,112,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-[0_14px_30px_-6px_rgba(226,193,112,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A12] active:translate-y-0 active:bg-brand-700"
        >
          <span className="whitespace-nowrap">Claim Now</span>
          <ArrowRight
            className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
        <p className="mt-3 text-center text-xs text-[#9BB5A8]">
          By continuing you accept the Terms &amp; Privacy
        </p>
      </div>
    </section>
  );
}
