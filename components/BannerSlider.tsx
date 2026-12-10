"use client";

import { useCallback, useEffect, useState } from "react";

type Banner = {
  _id: string;
  title: string;
  description?: string;
  image_url?: string;
  video_url?: string;
  button_text?: string;
  button_url?: string;
  position?: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function BannerSlider() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    async function loadBanners() {
      try {
        const response = await fetch(`${API_URL}/banners`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Banner API failed");
        }

        const result = await response.json();

        const data = Array.isArray(result)
          ? result
          : result.banners || result.data || [];

        setBanners(
          data.filter(
            (banner: Banner) =>
              banner.position === "Home" &&
              (banner.image_url || banner.video_url)
          )
        );
      } catch (error) {
        console.error("Banner loading error:", error);
      }
    }

    loadBanners();
  }, []);

  const total = banners.length;

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto slide (timer resets whenever user clicks next/prev/dot)
  useEffect(() => {
    if (total <= 1) return;

    const timer = setInterval(goNext, 4000);

    return () => clearInterval(timer);
  }, [total, current, goNext]);

  if (!total) return null;

  const banner = banners[current];

  return (
   <section className="relative left-1/2 mt-0 mb-6 w-screen -translate-x-1/2 border-t-0 !py-0">
   <div className="relative w-full aspect-[16/9] md:aspect-[21/9] max-h-[500px] overflow-hidden bg-black/20">

        {banner.video_url ? (
          <video
            key={banner.video_url}
            src={banner.video_url}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={banner.image_url}
            alt={banner.title}
            className="w-full h-full object-cover"
          />
        )}

        {(banner.title ||
          banner.description ||
          banner.button_text) && (
          <div className="absolute inset-0 flex flex-col justify-center items-start p-5 md:p-10 bg-black/10 text-white pointer-events-none">

            {banner.title && (
              <h2 className="text-2xl md:text-4xl font-bold">
                {/* {banner.title} */}
              </h2>
            )}

            {banner.description && (
              <p className="mt-2 max-w-xl text-sm md:text-lg">
                {/* {banner.description} */}
              </p>
            )}

            {banner.button_text && banner.button_url && (
              <a
                href={banner.button_url}
                className="mt-4 rounded-lg bg-yellow-400 px-5 py-3 font-bold text-black pointer-events-auto"
              >
                {banner.button_text}
              </a>
            )}

          </div>
        )}

        {/* Previous / Next buttons */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous banner"
              className="absolute left-2 md:left-5 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-pink hover:scale-110 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 md:h-6 md:w-6"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next banner"
              className="absolute right-2 md:right-5 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-pink hover:scale-110 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 md:h-6 md:w-6"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {total > 1 && (
        <div className="flex justify-center gap-2 mt-3">
          {banners.map((item, index) => (
            <button
              key={item._id}
              onClick={() => setCurrent(index)}
              aria-label={`Show banner ${index + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                current === index
                  ? "w-8 bg-blue-700"
                  : "w-2.5 bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}