import { API } from "@/lib/api";
import Stars from "./Stars";
import ReviewCarousel from "./ReviewCarousel";

type Review = {
  _id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt?: string;
};
type Data = { avg: number; count: number; reviews: Review[] };

// Test ke liye 1. Sab theek dikhne ke baad 4 kar dein (3 se jyada).
const MIN_REVIEWS = 1;

async function getReviews(): Promise<{ data: Data | null; error?: string }> {
  try {
    const res = await fetch(API + "/reviews", { next: { revalidate: 60 } });
    if (!res.ok) return { data: null, error: `API returned ${res.status}` };

    const json = await res.json();
    if (Array.isArray(json)) {
      return { data: null, error: "Old /reviews route on server. Deploy the new backend." };
    }
    return { data: json };
  } catch (e: any) {
    return { data: null, error: `Fetch failed: ${e?.message || "unknown"} (API = ${API})` };
  }
}

const monthYear = (d?: string) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "";

export default async function RatingSummary() {
  const { data, error } = await getReviews();
  const dev = process.env.NODE_ENV === "development";

  if (!data || typeof data.avg !== "number" || data.count < MIN_REVIEWS) {
    if (dev) {
      return (
        <p style={{ color: "crimson", fontSize: 14 }}>
          RatingSummary hidden: {error || `only ${data?.count ?? 0} review(s), need ${MIN_REVIEWS}`}
        </p>
      );
    }
    return null;
  }

  const slides = data.reviews
    .filter((r) => r.comment)
    .map((r) => ({
      _id: r._id,
      name: r.name,
      rating: r.rating,
      comment: r.comment,
      date: monthYear(r.createdAt),
    }));

  return (
    <section className="reviews">
      <div className="reviews-head">
        <span className="grad-text">Customer Reviews</span>
        <h2>What our customers say</h2>
      </div>

      <div className="reviews-layout">
        <div className="rating-card">
          <div className="rating-big">{data.avg.toFixed(1)}</div>
          <Stars value={data.avg} />
          <p className="rating-count">
            Based on {data.count} review{data.count > 1 ? "s" : ""}
          </p>
        </div>

        {slides.length > 0 && <ReviewCarousel reviews={slides} />}
      </div>
    </section>
  );
}