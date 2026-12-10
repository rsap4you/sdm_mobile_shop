import Link from "next/link";
import { SERVICES } from "@/lib/services";

export default function OurServices() {
  return (
    <section className="w-full py-6 md:py-8 border-t-0">
      {/* TodaysOffers wala hi wrapper, isliye dono ki left line same rahegi */}
      <div className="container mx-auto px-4">
        <h2 className="mb-5 text-xl md:text-2xl font-bold text-teal-300">
          Our Services
        </h2>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {SERVICES.filter((s) => s.enabled).map(
            ({ id, label, href, icon: Icon }) => (
              <Link
                key={id}
                href={href}
                className="flex flex-col items-center gap-2 text-xs sm:text-sm text-center text-white"
              >
                <span className="w-full aspect-square rounded-xl bg-teal-100 flex items-center justify-center">
                  <Icon
                    className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-teal-500"
                    strokeWidth={1.75}
                  />
                </span>
                {label}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}