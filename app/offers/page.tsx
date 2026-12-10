import TodaysOffers from "@/components/Offers";

export const metadata = {
  title: "Offers | SDM Mobile",
};

export default function OffersPage() {
  return (
    <main className="min-h-screen">
      <TodaysOffers />
    </main>
  );
}

