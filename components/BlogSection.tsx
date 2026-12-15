"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

// IMPORTANT: use the same API base URL your other components use
// (for example the one in ReviewCarousel.tsx or RatingSummary.tsx).
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

type Blog = {
  _id: string;
  title: string;
  description?: string;
  platform: "youtube" | "instagram" | "facebook" | "other";
  url: string;
  embed_url?: string;
  thumbnail?: string;
};

const LABEL: Record<string, string> = {
  youtube: "YouTube",
  instagram: "Instagram",
  facebook: "Facebook",
  other: "Link",
};

// Screen size -> columns and cards per page (always full rows)
//   phone   (< 640px)    1 column  x 4 rows =  4 cards
//   tablet  (< 992px)    2 columns x 3 rows =  6 cards
//   laptop  (< 1200px)   3 columns x 3 rows =  9 cards
//   desktop (>= 1200px)  4 columns x 2 rows =  8 cards
const layoutFor = (width: number) => {
  if (width < 640) return { cols: 1, perPage: 4 };
  if (width < 992) return { cols: 2, perPage: 6 };
  if (width < 1200) return { cols: 3, perPage: 9 };
  return { cols: 4, perPage: 8 };
};

// Page numbers with "..." gaps, for example: 1 ... 4 5 6 ... 12
const pageList = (current: number, total: number): (number | "...")[] => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  const set = new Set<number>([1, total, current, current - 1, current + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);

  const out: (number | "...")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("...");
    out.push(n);
  });
  return out;
};

type Props = {
  limit?: number; // show only the latest N, no pagination (home page)
  heading?: string;
  showViewAll?: boolean; // "View all" link (home page)
};

export default function BlogSection({
  limit,
  heading = "Our Videos & Blogs",
  showViewAll = false,
}: Props) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<Blog | null>(null);

  const [layout, setLayout] = useState({ cols: 3, perPage: 9 });
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLElement | null>(null);

  // Load blogs
  useEffect(() => {
    let alive = true;

    fetch(`${API}/blogs`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => {
        if (alive) setBlogs(Array.isArray(d) ? d : []);
      })
      .catch(() => {
        if (alive) setBlogs([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  // Follow the screen size
  useEffect(() => {
    const update = () => {
      const next = layoutFor(window.innerWidth);
      setLayout((prev) =>
        prev.cols === next.cols && prev.perPage === next.perPage ? prev : next
      );
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Close popup with Escape and stop page scrolling while it is open
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };

    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Home page (limit) = latest few, no pagination. Blogs page = paginated.
  const paginated = !limit;
  const perPage = paginated ? layout.perPage : limit!;
  const totalPages = Math.max(1, Math.ceil(blogs.length / perPage));

  // If the screen size changes, keep the page number valid
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const start = paginated ? (page - 1) * perPage : 0;
  const list = blogs.slice(start, start + perPage);

  const goTo = (n: number) => {
    if (n < 1 || n > totalPages || n === page) return;
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // On the home page, hide the whole section when there is nothing to show
  if (!loading && !blogs.length && limit) return null;

  return (
    <section className="blog-sec" ref={topRef}>
      <div className="blog-head">
        <h2>{heading}</h2>
        {showViewAll && blogs.length > (limit || 0) && (
          <Link href="/blogs" className="blog-all">
            View all →
          </Link>
        )}
      </div>

      {loading && <p className="blog-note">Loading...</p>}

      {!loading && !blogs.length && (
        <p className="blog-note">No videos yet. Please check back soon.</p>
      )}

      <div
        className="blog-grid"
        style={{ gridTemplateColumns: `repeat(${layout.cols}, minmax(0, 1fr))` }}
      >
        {list.map((b) => (
          <button
            type="button"
            key={b._id}
            className="blog-card"
            onClick={() => setOpen(b)}
            aria-label={`Play ${b.title}`}
          >
            <div className="blog-thumb">
              {b.thumbnail ? (
                <img src={b.thumbnail} alt={b.title} loading="lazy" />
              ) : (
                <div className={`blog-noimg ${b.platform}`} />
              )}
              <span className="blog-play">▶</span>
            </div>

            <div className="blog-body">
              <span className="blog-badge">{LABEL[b.platform]}</span>
              <h3>{b.title}</h3>
              {b.description && (
                <p>
                  {b.description.length > 90
                    ? b.description.slice(0, 90) + "..."
                    : b.description}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Pagination */}
      {paginated && totalPages > 1 && (
        <nav className="blog-pager" aria-label="Pagination">
          <button
            type="button"
            className="pg-btn"
            onClick={() => goTo(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
          >
            ‹ Prev
          </button>

          {pageList(page, totalPages).map((n, i) =>
            n === "..." ? (
              <span key={`gap-${i}`} className="pg-gap">
                …
              </span>
            ) : (
              <button
                type="button"
                key={n}
                className={`pg-btn pg-num ${n === page ? "on" : ""}`}
                onClick={() => goTo(n)}
                aria-label={`Page ${n}`}
                aria-current={n === page ? "page" : undefined}
              >
                {n}
              </button>
            )
          )}

          <button
            type="button"
            className="pg-btn"
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            Next ›
          </button>
        </nav>
      )}

      {paginated && totalPages > 1 && (
        <p className="blog-count">
          Showing {start + 1}-{Math.min(start + perPage, blogs.length)} of{" "}
          {blogs.length}
        </p>
      )}

      {/* Video popup */}
      {open && (
        <div
          className="blog-overlay"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
        >
          <div className="blog-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="blog-close"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <h3 className="blog-mtitle">{open.title}</h3>

            {open.embed_url ? (
              <iframe
                src={open.embed_url}
                title={open.title}
                className={
                  open.platform === "youtube" ? "blog-frame yt" : "blog-frame tall"
                }
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <p className="blog-note">
                This video can't be played here. Please use the button below.
              </p>
            )}

            {open.description && <p className="blog-mdesc">{open.description}</p>}

            <a
              href={open.url}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-watch"
            >
              Watch on {LABEL[open.platform]}
            </a>
          </div>
        </div>
      )}

      <style>{`
        .blog-sec { max-width: 1140px; margin: 0 auto; padding: 48px 16px; scroll-margin-top: 80px; }
        .blog-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }
        .blog-head h2 { margin: 0; }
        .blog-all { font-weight: 600; text-decoration: none; }
        .blog-note { opacity: .7; }

        .blog-grid { display: grid; gap: 20px; }

        .blog-card { text-align: left; padding: 0; border: 1px solid rgba(128,128,128,.25); border-radius: 12px; overflow: hidden; background: inherit; color: inherit; cursor: pointer; transition: transform .15s, box-shadow .15s; font: inherit; min-width: 0; }
        .blog-card:hover { transform: translateY(-3px); box-shadow: 0 8px 22px rgba(0,0,0,.15); }

        .blog-thumb { position: relative; aspect-ratio: 16 / 9; background: rgba(128,128,128,.15); }
        .blog-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .blog-noimg { height: 100%; background: #555; }
        .blog-noimg.instagram { background: linear-gradient(135deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5); }
        .blog-noimg.facebook { background: #1877f2; }
        .blog-noimg.youtube { background: #c4302b; }
        .blog-play { position: absolute; inset: 0; margin: auto; width: 52px; height: 52px; border-radius: 50%; background: rgba(0,0,0,.65); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; padding-left: 3px; }

        .blog-body { padding: 14px; }
        .blog-badge { display: inline-block; font-size: 12px; padding: 2px 8px; border-radius: 20px; background: rgba(128,128,128,.2); margin-bottom: 8px; }
        .blog-body h3 { margin: 0 0 6px; font-size: 18px; }
        .blog-body p { margin: 0; font-size: 14px; opacity: .75; }

        .blog-pager { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: 32px; }
        .pg-btn { min-width: 40px; height: 40px; padding: 0 12px; border: 1px solid rgba(128,128,128,.4); border-radius: 8px; background: transparent; color: inherit; font: inherit; font-weight: 600; cursor: pointer; transition: background .15s, color .15s; }
        .pg-btn:hover:not(:disabled):not(.on) { background: rgba(128,128,128,.15); }
        .pg-btn:disabled { opacity: .4; cursor: not-allowed; }
        .pg-btn.on { background: #111; color: #fff; border-color: #111; cursor: default; }
        .pg-gap { padding: 0 4px; opacity: .6; }
        .blog-count { text-align: center; font-size: 13px; opacity: .65; margin: 12px 0 0; }

        @media (max-width: 480px) {
          .pg-btn { min-width: 36px; height: 36px; padding: 0 8px; }
        }

        .blog-overlay { position: fixed; inset: 0; z-index: 2000; background: rgba(0,0,0,.75); display: flex; align-items: center; justify-content: center; padding: 16px; }
        .blog-modal { position: relative; width: 100%; max-width: 720px; max-height: 92vh; overflow-y: auto; background: #fff; color: #111; border-radius: 14px; padding: 20px; }
        .blog-close { position: absolute; top: 10px; right: 12px; border: 0; background: transparent; font-size: 22px; cursor: pointer; color: inherit; }
        .blog-mtitle { margin: 0 32px 14px 0; font-size: 20px; }
        .blog-frame { width: 100%; border: 0; border-radius: 10px; background: #000; display: block; }
        .blog-frame.yt { aspect-ratio: 16 / 9; }
        .blog-frame.tall { height: 560px; max-height: 70vh; }
        .blog-mdesc { margin: 14px 0; white-space: pre-wrap; }
        .blog-watch { display: inline-block; margin-top: 12px; padding: 8px 16px; border-radius: 8px; border: 1px solid #111; color: #111; text-decoration: none; font-weight: 600; }
      `}</style>
    </section>
  );
}