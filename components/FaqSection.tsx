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
    <section className="faq">
      <div className="faq-wrap">
        <h2 className="faq-title">Frequently Asked Questions</h2>

        <div className="faq-list">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="faq-item">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="faq-q"
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && <div className="faq-a">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}