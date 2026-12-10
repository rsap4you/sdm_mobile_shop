"use client";
import { useState } from "react";
import { STATUSES } from "@/lib/shop";
import { API } from "@/lib/api";
import HowItWorks from "@/components/HowItWorks";

const TRACK_STEPS = [
  { title: "Enter Ticket Number", text: "Type the ticket number (SDM-XXXXX) you received when you booked your repair.", img: "/track/step1.svg" },
  { title: "Verify Phone", text: "Enter the phone number used during booking to keep your repair details private.", img: "/track/step2.svg" },
  { title: "See Live Status", text: "Check which stage your device is in, from received to repaired.", img: "/track/step3.svg" },
  { title: "Collect Your Device", text: "Once it's ready, we'll let you know. Test it first and pay after you're happy.", img: "/track/step4.svg" },
];

export default function Track() {
  const [r, setR] = useState<any>(null);
  const [err, setErr] = useState("");

  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setR(null);
    const q = new URLSearchParams(Object.fromEntries(new FormData(e.currentTarget)) as any);
    const res = await fetch(API + "/repairs?" + q);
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
          </div>
        )}
      </div>

      
    </>
  );
}