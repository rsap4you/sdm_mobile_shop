"use client";

import React, { useEffect, useState } from "react";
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

type Props = {
  limit?: number; // show only the latest N (home page). Leave empty for all.
  heading?: string;
  showViewAll?: boolean; // "View all" button (home page)
};

export default function BlogSection({
  limit,
  heading = "Our Videos & Blogs",
  showViewAll = false,
}: Props) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<Blog | null>(null);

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

  // Close popup with the Escape key and stop page scrolling while it is open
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

  const list = limit ? blogs.slice(0, limit) : blogs;

  // On the home page, hide the whole section when there is nothing to show
  if (!loading && !list.length && limit) return null;

  return (
    <section className="blog-sec">
      <div className="blog-head">
        <h2>{heading}</h2>
        {showViewAll && blogs.length > (limit || 0) && (
          <Link href="/blogs" className="blog-all">
            View all →
          </Link>
        )}
      </div>

      {loading && <p className="blog-note">Loading...</p>}

      {!loading && !list.length && (
        <p className="blog-note">No videos yet. Please check back soon.</p>
      )}

      <div className="blog-grid">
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
                <div className="blog-noimg">{LABEL[b.platform]}</div>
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
        .blog-sec { max-width: 1140px; margin: 0 auto; padding: 48px 16px; }
        .blog-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }
        .blog-head h2 { margin: 0; }
        .blog-all { font-weight: 600; text-decoration: none; }
        .blog-note { opacity: .7; }

        .blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }

        .blog-card { text-align: left; padding: 0; border: 1px solid rgba(128,128,128,.25); border-radius: 12px; overflow: hidden; background: inherit; color: inherit; cursor: pointer; transition: transform .15s, box-shadow .15s; font: inherit; }
        .blog-card:hover { transform: translateY(-3px); box-shadow: 0 8px 22px rgba(0,0,0,.15); }

        .blog-thumb { position: relative; aspect-ratio: 16 / 9; background: rgba(128,128,128,.15); }
        .blog-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .blog-noimg { height: 100%; display: flex; align-items: center; justify-content: center; font-weight: 600; opacity: .6; }
        .blog-play { position: absolute; inset: 0; margin: auto; width: 52px; height: 52px; border-radius: 50%; background: rgba(0,0,0,.65); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; padding-left: 3px; }

        .blog-body { padding: 14px; }
        .blog-badge { display: inline-block; font-size: 12px; padding: 2px 8px; border-radius: 20px; background: rgba(128,128,128,.2); margin-bottom: 8px; }
        .blog-body h3 { margin: 0 0 6px; font-size: 18px; }
        .blog-body p { margin: 0; font-size: 14px; opacity: .75; }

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