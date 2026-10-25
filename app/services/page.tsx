import type { Metadata } from "next";
import Link from "next/link";
import { brands, company, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential, commercial, and industrial landscaping, irrigation, and grounds care in Pasco, Hillsborough, Pinellas, and Hernando counties.",
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-navy">Services</h1>
      <p className="mt-4 max-w-2xl text-muted">
        {company.name} designs, installs, and maintains every common landscape system —
        turf, beds, trees, irrigation, and drainage — for homes, businesses, and industrial
        facilities.
      </p>

      <div className="mt-12 grid gap-8">
        {services.map((service) => (
          <article
            id={service.slug}
            key={service.slug}
            className="scroll-mt-24 rounded-2xl border border-black/8 bg-white p-8"
          >
            <h2 className="text-2xl font-semibold text-navy">{service.title}</h2>
            <p className="mt-2 text-muted">{service.summary}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm">
              {service.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-2xl bg-navy p-8 text-white">
        <h2 className="text-2xl font-semibold">All brands, all models</h2>
        <p className="mt-2 text-white/75">
          We are not locked to a single manufacturer. If the unit is still supported, we service it.
          If it is time to replace, we quote multiple brands so you can choose efficiency, warranty,
          and budget.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <span key={brand} className="rounded-full bg-white/10 px-3 py-1 text-sm">
              {brand}
            </span>
          ))}
        </div>
      </section>

      <p className="mt-10 text-sm">
        Ready for a visit?{" "}
        <Link href="/contact" className="font-semibold text-ice-2 hover:underline">
          Schedule service
        </Link>
        .
      </p>
    </main>
  );
}
