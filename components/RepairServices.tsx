import { SHOP } from "@/lib/shop";

// Matching image files /public/ mein rakho
export const REPAIR_SERVICES = [
  { name: "Screen Repair", image: "/screen_repair.svg", desc: "Cracked or unresponsive display, replaced same day." },
  { name: "Battery Replacement", image: "/battery_replacement.svg", desc: "Original-quality batteries, quick swap." },
  { name: "Water Damage Repair", image: "/water_damage_repair.svg", desc: "Cleaning and component-level repair." },
  { name: "Charging Port Repair", image: "/charging_point_repair.svg", desc: "Loose or dead charging port fixed." },
  { name: "Software & Data Recovery", image: "/software_data_recovery.svg", desc: "OS issues, app crashes, data recovery." },
  { name: "Camera Repair", image: "/camera_repair.svg", desc: "Blurry, cracked or non-working camera fixed." },
];

type Props = {
  title?: string;
  showSubtitle?: boolean;
  limit?: number; // sirf pehle N services dikhane ke liye (optional)
  theme?: "light" | "dark"; // page ke background ke hisaab se heading ka color
};

export default function RepairServices({
  title = "Our Services",
  showSubtitle = true,
  limit,
  theme = "light",
}: Props) {
  const list = limit ? REPAIR_SERVICES.slice(0, limit) : REPAIR_SERVICES;

  const headingColor = theme === "dark" ? "text-white" : "text-slate-900";
  const subColor = theme === "dark" ? "text-white/70" : "text-slate-600";

  return (
    <section className="w-full py-8 md:py-12 border-t-0">
      <div className="container mx-auto px-4">
        {/* Heading + subtitle (center) */}
        <h2
          className={`!text-center text-2xl sm:text-3xl lg:text-4xl font-bold ${headingColor}`}
        >
          {title}
        </h2>

        {showSubtitle && (
          <p
            className={`mx-auto mt-2 max-w-xl !text-center text-sm sm:text-base ${subColor}`}
          >
            Fast, reliable phone repairs at {SHOP.short}.
          </p>
        )}

        {/* Global .grid class se bachne ke liye inline grid:
            mobile 1 column, tablet 2, desktop 3 (apne aap) */}
        <div
          className="mt-6 md:mt-8 gap-4 sm:gap-5 lg:gap-6"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          }}
        >
          {list.map((s) => (
            <div
              key={s.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#2d1450] to-[#1a0b2e] shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="p-3 sm:p-4">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  className="w-full aspect-[4/3] rounded-xl object-cover"
                />
              </div>

              <div className="px-4 pb-5 sm:px-5 sm:pb-6">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  {s.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}