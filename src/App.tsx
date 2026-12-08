/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OfferCard } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#04110B] px-4 py-10 text-[#F8F4EA] sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_12%,rgba(226,193,112,0.12),transparent_70%),radial-gradient(ellipse_80%_55%_at_50%_80%,rgba(14,49,36,0.55),transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(226,193,112,0.08)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      <main className="relative z-10 mx-auto flex w-full max-w-[448px] flex-col gap-6">
        <OfferCard />
        <FaqCard />
      </main>
    </div>
  );
}
