import Link from "next/link";
import Image from "next/image";
import SocialLinks from "@/components/SocialLinks";
import { SHOP, ISSUES, ISSUE_ICONS, BRANDS, BRAND_ICONS } from "@/lib/shop";
import { FaWhatsapp } from "react-icons/fa6";
import { FaScrewdriverWrench } from "react-icons/fa6";
import BannerSlider from "@/components/BannerSlider";
import TodaysOffers from "@/components/Offers";
import OurServices from "@/components/OurServices";
import RatingSummary from "@/components/RatingSummary";
export default function Home() {
  const mapsUrl =
    "https://maps.google.com/?q=" +
    encodeURIComponent(SHOP.name + " Vatva Ahmedabad");
const MapIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
    <path d="M15 5.764v15" />
    <path d="M9 3.236v15" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
  return (
    <div className="w">
    <BannerSlider />
    <OurServices />
    <TodaysOffers/>
      {/* HERO */}
      <div className="hero">
        <div>
          <h1>Cracked screen? Dead battery? We fix it.</h1>
          <p className="sub">
            Repairs for every major phone brand, plus cases, chargers and glass,
            at {SHOP.name} in Vatva.
          </p>
          <div className="row">
            <Link className="btn btn-ico" href="/repair">
              <FaScrewdriverWrench size={18} />
              Book a repair
            </Link>
            <a
              className="btn btn-ico btn-wa"
              href={SHOP.wa}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp size={22} />
              Whatsapp
              <span className="hidden sm:inline">{SHOP.phone}</span>
            </a>
          </div>
        </div>

        <Image
          className="mx-auto max-w-[280px] md:max-w-full"
          src="/logo.svg"
          alt="SDM Mobile Repair logo"
          width={600}
          height={600}
          priority
          sizes="(max-width: 768px) 280px, 40vw"
        />
      </div>
       {/* <BannerSlider /> */}

      {/* SERVICES */}
      <section>
        <h2>All types trusted repair work here</h2>
        <div className="grid">
          {ISSUES.filter((i) => i !== "Other").map((i) => (
            <div className="card" key={i}>
              <span className="mr-2">{ISSUE_ICONS[i]}</span>
              {i}
            </div>
          ))}
        </div>
      </section>

      {/* BRANDS */}
<section className="brand-section ">
  <div className="brand-heading">
    <span className="grad-text">Our Trusted Brands</span>
    <h2>Brands We Service</h2>
    <p>
      We repair smartphones from all major mobile brands.
    </p>
  </div>

  <div className="brands">
    {BRANDS.filter((b) => b !== "Other").map((b) => (
      <div key={b} className="brand-item">
        <img
          src={BRAND_ICONS[b]}
          alt={`${b} logo`}
          className="brand-logo"
          loading="lazy"
        />
      </div>
    ))}
  </div>
</section>
<RatingSummary/>
      {/* VISIT */}
    <section className="visit">
  <h2>Visit the shop</h2>

  <div className="visit-card">
    <div className="visit-info">
      <div className="visit-row">
        <span className="visit-ico"><ClockIcon /></span>
        <div>
          <p className="visit-label">Shop timings</p>
          <p className="visit-text">10:00 AM - 8:00 PM</p>
        </div>
      </div>

      <div className="visit-row">
        <span className="visit-ico"><PinIcon /></span>
        <div>
          <p className="visit-label">Address</p>
          <p className="visit-text">{SHOP.address}</p>
        </div>
      </div>
    </div>

    <div className="visit-actions">
      <a
        className="btn visit-btn"
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MapIcon /> Get Direction
      </a>
      <a className="btn alt visit-btn" href={"tel:" + SHOP.phone}>
        <PhoneIcon /> {SHOP.owner}
      </a>
      <a className="btn alt visit-btn" href={"tel:" + SHOP.phone2}>
        <PhoneIcon /> {SHOP.owner2}
      </a>
    </div>
  </div>
</section>
    </div>
  );
}