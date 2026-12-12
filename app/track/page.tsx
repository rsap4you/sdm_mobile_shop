"use client";
import { useState } from "react";
import { STATUSES } from "@/lib/shop";
import { API } from "@/lib/api";
import HowItWorks from "@/components/HowItWorks";
import ReviewBox from "@/components/ReviewBox";

const TRACK_STEPS = [
  { title: "Enter Ticket Number", text: "Type the ticket number (SDM-XXXXX) you received when you booked your repair.", img: "/track/step1.svg" },
  { title: "Verify Phone", text: "Enter the phone number used during booking to keep your repair details private.", img: "/track/step2.svg" },
  { title: "See Live Status", text: "Check which stage your device is in, from received to repaired.", img: "/track/step3.svg" },
  { title: "Collect Your Device", text: "Once it's ready, we'll let you know. Test it first and pay after you're happy.", img: "/track/step4.svg" },
];

export default function Track() {
  const [r, setR] = useState<any>(null);
  const [err, setErr] = useState("");
  const [lookup, setLookup] = useState({ ticket: "", phone: "" });

  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setR(null);

    const fd = new FormData(e.currentTarget);
    const ticket = String(fd.get("ticket") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    setLookup({ ticket, phone });

    const res = await fetch(API + "/repairs?" + new URLSearchParams({ ticket, phone }));
    const d = await res.json();
    res.ok ? setR(d) : setErr(d.error);
  }

  return (
    <>
      <HowItWorks steps={TRACK_STEPS} />
      <div className="w" style={{ padding: "40px 20px" }}>
        <h1 style={{ fontSize: "2.2rem" }}>Track your repair</h1>
        <form className="f" onSubmit={go}>
          <label>Ticket number<input name="ticket" placeholder="SDM-XXXXX" required /></label>
          <label>Phone number<input name="phone" inputMode="numeric" required /></label>
          <button className="btn">Check status</button>
        </form>
        {err && <p className="err" role="alert">{err}</p>}

        {r && (
          <div style={{ marginTop: 24 }}>
            <p>{r.brand} {r.model}: {r.issue}{r.estimate ? `. Estimate: ₹${r.estimate}` : ""}</p>

            <div className="steps">
              {STATUSES.map(s => <span key={s} className={s === r.status ? "on" : ""}>{s}</span>)}
            </div>

            {r.status !== "delivered" ? (
              // 1) Abhi delivered nahi hua
              <p className="review-sub" style={{ marginTop: 16 }}>
                You can rate and review our service once your device is delivered.
              </p>
            ) : r.review ? (
              // 2) Pehle hi review de chuka hai: form nahi, sirf message
              <div className="review-box">
                <h3>You have already rated this repair</h3>
                <div className="stars" aria-label={`${r.review.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map(n => (
                    <span key={n} className={`star static${n <= r.review.rating ? " on" : ""}`}>★</span>
                  ))}
                </div>
                {r.review.comment && <p className="review-text">“{r.review.comment}”</p>}
                <p className="review-sub">Thank you for your feedback!</p>
              </div>
            ) : (
              // 3) Delivered hai aur review baaki hai: form dikhao
              <ReviewBox
                key={r.ticket}
                ticket={r.ticket}
                phone={lookup.phone}
                existing={null}
              />
            )}
          </div>
        )}
      </div>
    </>
  );
}