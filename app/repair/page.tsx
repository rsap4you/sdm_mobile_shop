// app/page.tsx (home page, server component)
import Link from "next/link";
import { CONTENT as C } from "@/app/repair/content";
import ScreenRepairAnimation from "@/app/repair/ScreenRepairAnimation";
import { HowItWorksSection } from "./HowItWorks";
import { FaqSection } from "@/components/FaqSection";
import RepairServices from "@/components/RepairServices";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-pink-500 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold md:text-5xl">{C.hero.title}</h1>
            <p className="mt-3 text-lg text-white/90">{C.hero.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={C.hero.cta.href}
                className="rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 shadow hover:bg-slate-100"
              >
                {C.hero.cta.label}
              </Link>
              <Link
                href="/bookrepair"
                className="rounded-full border border-white/70 px-6 py-3 font-semibold hover:bg-white/10"
              >
                Book Repair
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <ScreenRepairAnimation className="w-44 drop-shadow-2xl md:w-56" />
          </div>
        </div>
      </section>

      <HowItWorksSection />
         <RepairServices />
      <FaqSection />
    </main>
  );
}