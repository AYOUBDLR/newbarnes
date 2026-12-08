import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How long do offers take?',
    answer:
      'Offers vary in time to complete. Depending on the partner offer, some may require a brief sign-up or trial period.',
  },
  {
    question: 'How many offers do I need to complete?',
    answer:
      'You will need to complete between 3 and 5 sponsored partner offers to qualify for your holiday reward.',
  },
  {
    question: 'When will I receive my reward?',
    answer:
      'Once all required offers are verified as complete, your holiday reward will be delivered to you via email.',
  },
];

export function FaqCard() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full rounded-3xl bg-gradient-to-b from-[#0E3124] to-[#071A12] p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7),0_0_36px_-14px_rgba(226,193,112,0.14)] ring-1 ring-brand-500/30 sm:p-8"
    >
      <h2
        id="faq-heading"
        className="font-display text-xl font-semibold tracking-tight text-[#F8F4EA]"
      >
        Common Questions
      </h2>

      <div className="mt-4 divide-y divide-brand-500/15">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;

          return (
            <div key={item.question} className="py-1 first:pt-0 last:pb-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className={`flex min-h-[44px] w-full items-center justify-between gap-4 rounded-lg py-3 text-left text-[15px] font-semibold transition-colors hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A12] ${
                  isOpen ? 'text-brand-500' : 'text-[#F3EFE6]'
                }`}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-180 text-brand-500' : 'rotate-0 text-[#9BB5A8]'
                  }`}
                />
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-3.5 pr-6 text-sm leading-relaxed text-[#C2D4CA]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
