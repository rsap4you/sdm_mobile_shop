"use client";

import { useEffect, useRef, useState } from "react";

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

// Returns the YouTube video id, or null if it's not a YouTube link
function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return match ? match[1] : null;
}

// Offers per page, based on screen width (matches the grid columns)
function getPageSize(width: number): number {
  if (width >= 1024) return 6; // 3 columns x 2 rows
  if (width >= 768) return 4; // 2 columns x 2 rows
  return 3; // 1 column x 3 rows
}

// Builds [1, "...", 4, 5, 6, "...", 12] style page list
function getPageNumbers(
  current: number,
  total: number
): (number | "...")[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");

  pages.push(total);
  return pages;
}

export default function TodaysOffers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const sectionRef = useRef<HTMLElement | null>(null);

  // Load offers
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

  // Update page size when the screen size changes
  useEffect(() => {
    const update = () => setPageSize(getPageSize(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalPages = Math.max(1, Math.ceil(offers.length / pageSize));

  // Keep the current page valid if page size or data changes
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const goToPage = (p: number) => {
    if (p < 1 || p > totalPages || p === page) return;
    setPage(p);
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (loading) {
    return (
      <section className="w-full py-8 border-t-0">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-black">
            Today's Offers
          </h2>
          <p className="mt-3 text-gray-500">Loading offers...</p>
        </div>
      </section>
    );
  }

  if (!offers.length) return null;

  const startIndex = (page - 1) * pageSize;
  const visibleOffers = offers.slice(startIndex, startIndex + pageSize);

  return (
    <section
      ref={sectionRef}
      className="w-full py-8 md:py-10 border-t-0 scroll-mt-20"
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl md:text-2xl font-bold text-black">
            Today's Offers
          </h2>

          <span className="text-sm font-semibold text-gray-600">
            Special Deals
          </span>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-start">
          {visibleOffers.map((offer) => {
            const image = offer.image_url?.trim() || "";
            const video = offer.video_url?.trim() || "";
            const youtubeId = video ? getYouTubeId(video) : null;

            return (
              <div
                key={offer._id}
                className="group overflow-hidden rounded-2xl bg-[#E3DAC9] text-gray-900 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image (only if available) */}
                {image && (
                  <div className="w-full aspect-[16/9] overflow-hidden bg-gray-100">
                    <img
                      src={image}
                      alt={offer.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Video (only if no image and video is available) */}
                {!image && video && (
                  <div className="w-full aspect-[16/9] bg-black">
                    {youtubeId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${youtubeId}`}
                        title={offer.title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    ) : (
                      <video
                        src={video}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                )}

                {/* Offer Content */}
                <div className="p-5 md:p-6">
                  {offer.discount && (
                    <span className="inline-block rounded-md bg-teal-700 px-3 py-1 text-xs md:text-sm font-bold text-white mb-3">
                      {offer.discount}
                    </span>
                  )}

                  <h3 className="text-lg md:text-xl font-bold mb-2">
                    {offer.title}
                  </h3>

                  {offer.description && (
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                      {offer.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination (only when more than one page) */}
        {totalPages > 1 && (
          <nav
            aria-label="Offers pagination"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Prev
            </button>

            {getPageNumbers(page, totalPages).map((p, i) =>
              p === "..." ? (
                <span
                  key={`dots-${i}`}
                  className="px-1 text-gray-500"
                >
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => goToPage(p)}
                  aria-current={p === page ? "page" : undefined}
                  className={`min-w-[40px] rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                    p === page
                      ? "border-teal-600 bg-teal-600 text-white"
                      : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {p}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}