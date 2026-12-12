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
      <section>
        <h2>Visit the shop</h2>
        <h3>Shop Time : 10:00 Am - 8:00 Pm</h3>
        <p>📍 {SHOP.address}</p>
        <div className="row">
          <a
            className="btn alt"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            🗺️ Open in Maps
          </a>
          <a className="btn alt" href={"tel:" + SHOP.phone}>
            📞 Call {SHOP.owner}
          </a>
          <a className="btn alt" href={"tel:" + SHOP.phone2}>
            📞 Call {SHOP.owner2}
          </a>
        </div>
      </section>
    </div>
  );
}