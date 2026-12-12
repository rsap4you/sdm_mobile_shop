import React from "react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const STEPS: StepItem[] = [
  {
    number: "1",
    title: "Check Price",
    description: "Select your device that needs to be repaired. Get best Pricing.",
    imageSrc: "/images/check-price.avif",
    imageAlt: "Check Price",
  },
  {
    number: "2",
    title: "Schedule Service",
    description:
      "Book a free technician visit at your home or work at a time slot that best suits your convenience.",
    imageSrc: "/images/get-device-required.avif",
    imageAlt: "Schedule Service",
  },
  {
    number: "3",
    title: "Get Device Repaired",
    description: "Our skilled technician makes it as good as new.",
    imageSrc: "/images/get-device-required.avif",
    imageAlt: "Get Device Repaired",
  },
  {
    number: "4",
    title: "Pay After Repair",
    description: "Test it first. Pay only once you're happy - warranty included.",
    imageSrc: "/images/pay-after-repair.avif",
    imageAlt: "Pay After Repair",
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="hiw">
      <h2>How it Works?</h2>
      <p className="hiw-sub">Four steps. Zero surprises.</p>

      <div className="hiw-grid">
        {STEPS.map((step) => (
          <div className="hiw-card" key={step.number}>
            <div className="hiw-num">
              <span>{step.number}</span>
              <i />
            </div>
            <img src={step.imageSrc} alt={step.imageAlt} />
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorksSection;