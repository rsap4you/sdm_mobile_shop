
import Link from "next/link";
import { SERVICES } from "@/lib/services";

export default function OurServices() {
  return (
    <section className="w-full py-6 md:py-8 border-t-0">
      <div className="container mx-auto px-4">
        <h2 className="mb-5 text-xl md:text-2xl font-bold text-black">
          Our Services
        </h2>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {SERVICES.filter((s) => s.enabled).map(
            ({ id, label, href, icon: Icon }) => (
              <Link
                key={id}
                href={href}
                className="flex flex-col items-center gap-2 text-xs sm:text-sm text-center font-bold text-black"
              >
                <span className="w-full aspect-square rounded-xl bg-[#5da550] border border-gray-200 shadow-md flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <Icon
                    className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10 text-[#1b0d2c]"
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
