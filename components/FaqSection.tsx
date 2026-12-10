"use client";

import { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What phone repairs do you handle?",
    answer:
      "We repair cracked displays, replace batteries, fix charging ports and cameras, handle water damage, and assist with software issues or data recovery.",
  },
  {
    question: "How does pickup and drop work?",
    answer:
      "Select pickup when booking a repair, enter your Ahmedabad address and pincode (and optionally share your live location), and our team will coordinate pickup.",
  },
  {
    question: "How can I check my repair status?",
    answer:
      "Keep your repair ticket number from the confirmation screen and look it up with your phone number on the Track repair page.",
  },
  {
    question: "How do I reserve an accessory?",
    answer:
      "Accessories are priced for shop pickup—message us on WhatsApp to confirm current stock and reserve what you need.",
  },
  {
    question: "Where is SDM Mobile located and what are the shop hours?",
    answer:
      "Shop No. 07, Ground Floor, Shyam Avenue, Opp. Navjivan Flat, Nr. Radhe Park, Old Asopalav Society Road, Vatva, Ahmedabad - 382440. Open daily from 10:00 AM to 8:00 PM.",
  },
];

export function FaqSection({ items = FAQS }: { items?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#5da550] border-t-0">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="text-center text-3xl font-bold text-black">
          Frequently Asked Questions
        </h2>

        <div className="mt-8 space-y-3">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-[#3c6b34] bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-slate-900"
                >
                  <span>{faq.question}</span>
                  <span className="ml-4 text-xl leading-none text-[#2f5328]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#d6e8d3] px-5 py-4 text-slate-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}