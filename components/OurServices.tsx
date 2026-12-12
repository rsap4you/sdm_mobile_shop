import Link from "next/link";
import { SERVICES } from "@/lib/services";

export default function OurServices() {
  return (
    <section className="svc">
      <div className="w">
        <h2 className="svc-title">Our Services</h2>

        <div className="svc-grid">
          {SERVICES.filter((s) => s.enabled).map(
            ({ id, label, href, icon: Icon }) => (
              <Link key={id} href={href} className="svc-item">
                <span className="svc-tile">
                  <Icon className="svc-icon" strokeWidth={1.75} />
                </span>
                {label}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}