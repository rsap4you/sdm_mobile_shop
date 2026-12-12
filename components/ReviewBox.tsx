"use client";
import { useState } from "react";
import { API } from "@/lib/api";

type Saved = { rating: number; comment: string } | null;

function Stars({ value }: { value: number }) {
  return (
    <div className="stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`star static${n <= value ? " on" : ""}`}>★</span>
      ))}
    </div>
  );
}

export default function ReviewBox({
  ticket,
  phone,
  existing,
}: {
  ticket: string;
  phone: string;
  existing: Saved;
}) {
  const [saved, setSaved] = useState<Saved>(existing);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating) return setErr("Please select a star rating.");

    setBusy(true);
    setErr("");
    const res = await fetch(API + "/repairs/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket, phone, rating, comment }),
    });
    const d = await res.json();
    setBusy(false);

    if (res.ok) setSaved({ rating, comment: comment.trim() });
    else setErr(d.error);
  }

  // Already reviewed / just submitted
  if (saved) {
    return (
      <div className="review-box">
        <h3>Thank you for your review!</h3>
        <Stars value={saved.rating} />
        {saved.comment && <p className="review-text">“{saved.comment}”</p>}
      </div>
    );
  }

  return (
    <form className="review-box" onSubmit={submit}>
      <h3>How was your repair experience?</h3>
      <p className="review-sub">Your device is delivered. Please rate our service.</p>

      <div className="stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className={`star${n <= (hover || rating) ? " on" : ""}`}
            onMouseEnter={() => setHover(n)}
            onClick={() => setRating(n)}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            aria-pressed={rating === n}
          >
            ★
          </button>
        ))}
      </div>

      <label>
        Write a review (optional)
        <textarea
          rows={3}
          maxLength={600}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tell us about the service, speed and price..."
        />
      </label>

      {err && <p className="err" role="alert">{err}</p>}

      <button className="btn" disabled={busy}>
        {busy ? "Submitting..." : "Submit review"}
      </button>
    </form>
  );
}