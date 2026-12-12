"use client";
import { useEffect, useRef, useState } from "react";
import Stars from "./Stars";

export type CarouselReview = {
  _id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
};

export default function ReviewCarousel({ reviews }: { reviews: CarouselReview[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const single = reviews.length < 2;

  function slide(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;

    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + 16 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;

    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  // Auto-slide har 5 second (hover/focus par ruk jata hai)
  useEffect(() => {
    if (paused || single) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => slide(1), 5000);
    return () => clearInterval(id);
  }, [paused, single]);

  return (
    <div
      className="rc"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button
        type="button"
        className="rc-btn rc-prev"
        onClick={() => slide(-1)}
        disabled={single}
        aria-label="Previous review"
      >
        ‹
      </button>

      <div className="rc-track" ref={trackRef}>
        {reviews.map((r) => (
          <article className="review-card rc-slide" key={r._id}>
            <header className="review-top">
              <span className="review-avatar" aria-hidden="true">
                {r.name?.charAt(0).toUpperCase() || "C"}
              </span>
              <div>
                <b className="review-name">{r.name}</b>
                <span className="review-meta">
                  Verified customer{r.date ? ` · ${r.date}` : ""}
                </span>
              </div>
            </header>

            <Stars value={r.rating} />
            <p className="review-body">“{r.comment}”</p>
          </article>
        ))}
      </div>

      <button
        type="button"
        className="rc-btn rc-next"
        onClick={() => slide(1)}
        disabled={single}
        aria-label="Next review"
      >
        ›
      </button>
    </div>
  );
}