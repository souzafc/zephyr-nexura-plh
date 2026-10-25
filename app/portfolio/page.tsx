import type { Metadata } from "next";
import Image from "next/image";
import { portfolio } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Fictitious Zephyr Nexura Landscaping project examples across Pasco, Hillsborough, Pinellas, and Hernando counties.",
};

export default function PortfolioPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-navy">Portfolio</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Sample jobs that show the mix of work we take: home yards, commercial campuses,
        restaurant patios, warehouses, and multi-family common areas.
      </p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {portfolio.map((job) => (
          <article key={job.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="relative h-56">
              <Image src={job.image} alt="" fill className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ice-2">
                {job.sector} · {job.location}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-navy">{job.title}</h2>
              <p className="mt-3 text-sm text-muted">{job.result}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
