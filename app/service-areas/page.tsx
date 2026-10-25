import type { Metadata } from "next";
import { company, serviceAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Zephyr Nexura Landscaping is based in Port Nexura (fictitious) and serves Hillsborough, Pinellas, and Hernando counties in Florida.",
};

export default function ServiceAreasPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-navy">Service areas</h1>
      <p className="mt-4 max-w-2xl text-muted">
        We are a Pasco County company. Trucks leave from {company.hqCity} — a made-up shop
        town — and cover the four-county region below for residential, commercial, and
        industrial landscaping.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {serviceAreas.map((area) => (
          <article key={area.county} className="rounded-2xl border border-black/8 bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-ice-2">{area.role}</p>
            <h2 className="mt-1 text-2xl font-semibold text-navy">{area.county}</h2>
            <p className="mt-3 text-muted">{area.cities}</p>
          </article>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted">
        If your property sits just outside these counties, call us. We sometimes take adjacent
        jobs when the schedule allows.
      </p>
    </main>
  );
}
