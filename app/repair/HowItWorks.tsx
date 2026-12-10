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
    <section
      style={{
        backgroundColor: "#5da550",
        padding: "48px 24px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h2
            style={{
              color: "#111827",
              fontSize: "32px",
              fontWeight: 700,
              margin: "0 0 8px 0",
            }}
          >
            How it Works?
          </h2>
          <p
            style={{
              color: "#5da550",
              fontSize: "18px",
              margin: 0,
            }}
          >
            Four steps. Zero surprises.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}
        >
          {STEPS.map((step) => (
            <div key={step.number}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    backgroundColor: "#2563EB",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    width: "28px",
                    height: "28px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "6px",
                    fontSize: "14px",
                  }}
                >
                  {step.number}
                </span>
                <div
                  style={{
                    height: "1px",
                    backgroundColor: "#BFDBFE",
                    flexGrow: 1,
                    marginLeft: "12px",
                  }}
                />
              </div>

              <img
                src={step.imageSrc}
                alt={step.imageAlt}
                style={{
                  width: "100%",
                  height: "140px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "14px",
                }}
              />

              <h3
                style={{
                  color: "#111827",
                  fontSize: "18px",
                  fontWeight: 700,
                  margin: "0 0 8px 0",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  color: "#4B5563",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;