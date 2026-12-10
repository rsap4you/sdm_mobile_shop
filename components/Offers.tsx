
"use client";

import { useEffect, useState } from "react";

type Offer = {
  _id: string;
  title: string;
  description?: string;
  discount?: string;
  image_url?: string;
  video_url?: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api";

export default function TodaysOffers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOffers() {
      try {
        const response = await fetch(`${API_URL}/offers`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Offers API failed");
        }

        const result = await response.json();

        const data = Array.isArray(result)
          ? result
          : result.offers || result.data || [];

        setOffers(data);
      } catch (error) {
        console.error("Offers loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadOffers();
  }, []);

  if (loading) {
    return (
      <section className="w-full py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold">
            Today's Offers
          </h2>
          <p className="mt-3 text-gray-500">
            Loading offers...
          </p>
        </div>
      </section>
    );
  }

  if (!offers.length) return null;

  return (
    <section className="w-full py-8 md:py-10">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl md:text-2xl font-bold text-teal-900">
            Today's Offers
          </h2>

          <span className="text-sm font-semibold text-teal-500">
            Special Deals
          </span>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">

          {offers.map((offer) => (
            <div
              key={offer._id}
              className="group overflow-hidden rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >

              {/* Image */}
              {offer.image_url && (
                <div className="w-full aspect-[16/9] overflow-hidden bg-gray-100">
                  <img
                    src={offer.image_url}
                    alt={offer.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Video */}
              {!offer.image_url && offer.video_url && (
                <div className="w-full aspect-[16/9] bg-black">
                  <video
                    src={offer.video_url}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              {/* Offer Content */}
              <div className="p-5 md:p-6">

                {/* Discount Badge */}
                {offer.discount && (
                  <span className="inline-block rounded-md bg-white px-3 py-1 text-xs md:text-sm font-bold text-teal-700 mb-3">
                    {offer.discount}
                  </span>
                )}

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {offer.title}
                </h3>

                {/* Description */}
                {offer.description && (
                  <p className="text-sm md:text-base text-white/95 leading-relaxed">
                    {offer.description}
                  </p>
                )}

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
