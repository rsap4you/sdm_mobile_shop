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
      {/* Image/video apni natural height leti hai, isliye kisi bhi screen pe crop nahi hoti */}
      <div className="relative w-full overflow-hidden bg-black/20">
        {banner.video_url ? (
          <video
            key={banner.video_url}
            src={banner.video_url}
            autoPlay
            muted
            loop
            playsInline
            className="block h-auto w-full"
          />
        ) : (
          <img
            key={banner.image_url}
            src={banner.image_url}
            alt={banner.title}
            className="block h-auto w-full"
          />
        )}

        {(banner.title || banner.description || banner.button_text) && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-start justify-center bg-black/10 p-3 text-white sm:p-6 lg:p-10">
            {banner.title && (
              <h2 className="text-lg font-bold sm:text-2xl lg:text-4xl">
                {/* {banner.title} */}
              </h2>
            )}

            {banner.description && (
              <p className="mt-2 max-w-xl text-xs sm:text-sm lg:text-lg">
                {/* {banner.description} */}
              </p>
            )}

            {banner.button_text && banner.button_url && (
              <a
                href={banner.button_url}
                className="pointer-events-auto mt-3 rounded-lg bg-yellow-400 px-3 py-2 text-xs font-bold text-black sm:mt-4 sm:px-5 sm:py-3 sm:text-base"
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
              className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-pink sm:left-4 sm:h-10 sm:w-10 lg:left-5 lg:h-12 lg:w-12"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next banner"
              className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-pink sm:right-4 sm:h-10 sm:w-10 lg:right-5 lg:h-12 lg:w-12"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {total > 1 && (
        <div className="mt-2 flex justify-center gap-1.5 sm:mt-3 sm:gap-2">
          {banners.map((item, index) => (
            <button
              key={item._id}
              onClick={() => setCurrent(index)}
              aria-label={`Show banner ${index + 1}`}
              className={`h-2 cursor-pointer rounded-full transition-all sm:h-2.5 ${
                current === index
                  ? "w-6 bg-blue-700 sm:w-8"
                  : "w-2 bg-gray-300 sm:w-2.5"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}