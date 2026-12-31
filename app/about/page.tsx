import type { Metadata } from "next";
import { company, licenses } from "@/lib/content";

export const metadata: Metadata = {
  title: "Licensing & About",
  description:
    "About Zephyr Nexura PLH and the principal licenses, certifications, and memberships we hold in Florida.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-navy">Licensing & about</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {company.legalName} has operated from {company.hqCity} since {company.founded}. We are a
        locally based contractor serving Hillsborough, Pinellas, and Hernando in addition to
        Pasco. This site is a fictitious demonstration — license numbers below are placeholders.
      </p>

      <section className="mt-10 rounded-2xl bg-white p-8">
        <h2 className="text-2xl font-semibold text-navy">Principal licenses and memberships</h2>
        <p className="mt-2 text-muted">
          This demonstration combines illustrative credentials for plumbing, HVAC,
          landscaping, irrigation, and plant-care quality. No real credentials are claimed.
        </p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {licenses.map((lic) => (
            <li key={lic.name} className="rounded-xl border border-black/8 p-5">
              <h3 className="font-semibold text-navy">{lic.name}</h3>
              <p className="mt-1 text-sm text-ice-2">{lic.id}</p>
              <p className="mt-2 text-sm text-muted">{lic.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 text-sm text-muted">
        <p>
          Shop and office: {company.address}. Hours: {company.hours}. Fully insured for
          residential, commercial, and industrial work.
        </p>
      </section>
    </main>
  );
}
