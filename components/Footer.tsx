
import Link from "next/link";
import { SHOP } from "@/lib/shop";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer>
      <div className="w cols">
        <div>
          <b>{SHOP.name}</b>
          <p>
            Mobile repair and accessories in Vatva, Ahmedabad, for Samsung,
            Oppo, OnePlus, Vivo, Mi and Apple.
          </p>
        </div>

        <div>
          <b>Pages</b>
           <Link href="/second-hand-mobile">Second Hand Mobiles</Link>
          <Link href="/repair">Book a repair</Link>
          <Link href="/track">Track repair</Link>
          <Link href="/accessories">Accessories</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact us</Link>
        </div>

        <div>
          <b>Visit or call</b>
          <h3>Shop Time: 10:00 AM - 8:00 PM</h3>
          <p>{SHOP.address}</p>
          <a href={"tel:" + SHOP.phone}>
            {SHOP.phone} / {SHOP.phone2}
          </a>
            <h3 className="mt-5 mb-3">Follow us</h3>
          <SocialLinks />
        </div>
      </div>

      <div className="w copy">
        © {new Date().getFullYear()} {SHOP.name}. All rights reserved.
      </div>
    </footer>
  );
}

