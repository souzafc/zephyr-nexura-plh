import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request plumbing, HVAC, or landscaping service from Zephyr Nexura PLH in Port Nexura, Florida (fictitious).",
};

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-navy">Contact</h1>
        <p className="mt-4 text-muted">
          Call, email, or use the form. Emergency dispatch runs overnight; non-emergency
          appointments book during shop hours.
        </p>
        <ul className="mt-8 space-y-3 text-sm">
          <li>
            <span className="font-semibold text-navy">Phone: </span>
            <a className="text-ice-2 hover:underline" href={company.phoneHref}>
              {company.phone}
            </a>
          </li>
          <li>
            <span className="font-semibold text-navy">Email: </span>
            <a className="text-ice-2 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </li>
          <li>
            <span className="font-semibold text-navy">Office: </span>
            {company.address}
          </li>
          <li>
            <span className="font-semibold text-navy">Hours: </span>
            {company.hours}
          </li>
        </ul>
      </div>
      <ContactForm />
    </main>
  );
}
