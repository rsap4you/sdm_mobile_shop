
import Link from "next/link";
import { SHOP, BRANDS } from "@/lib/shop";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const list = BRANDS.slice(0, 20);
  const brandText =
    list.length > 1
      ? list.slice(0, -1).join(", ") + " and " + list[list.length - 1]
      : list.join("");

  return (
    <footer>
      <div className="w cols">
        <div>
          <b>{SHOP.name}</b>
          <p>
            Mobile repair and accessories in Vatva, Ahmedabad, for {brandText}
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

      <div className="w copy text-center">
        © {new Date().getFullYear()} {SHOP.name}. All rights reserved. Developed By Amarjeet
      </div>
      {/* <div className="w copy">
  © {new Date().getFullYear()} {SHOP.name}. All rights reserved.
   Developed By{" "}
  <a
    href="https://www.instagram.com/amarjeet_0912"
    target="_blank"
    rel="noopener noreferrer"
    className="dev-link"
    translate="no"
  >
    Amarjeet Kumar
  </a>
</div> */}
    </footer>
  );
}

