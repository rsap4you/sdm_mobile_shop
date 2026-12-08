
"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    if (banners.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [banners.length]);

  if (!banners.length) return null;

  const banner = banners[current];

  return (
    <section className="w-full mt-0 mb-6">
      <div className="relative w-full aspect-[16/6] overflow-hidden rounded-2xl bg-black">

        {banner.video_url ? (
          <video
            key={banner.video_url}
            src={banner.video_url}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-contain"
          />
        ) : (
          <img
            src={banner.image_url}
            alt={banner.title}
            className="w-full h-full object-contain"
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
      </div>

      {banners.length > 1 && (
        <div className="flex justify-center gap-2 mt-3">
          {banners.map((item, index) => (
            <button
              key={item._id}
              onClick={() => setCurrent(index)}
              aria-label={`Show banner ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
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
