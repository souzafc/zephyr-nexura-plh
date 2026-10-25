import type { Metadata } from "next";
import { materials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Materials",
  description:
    "Download the Zephyr Nexura Landscaping capabilities portfolio: the full edition and a shorter extract under 0.5 MB.",
};

export default function MaterialsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-navy">Materials</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Capabilities documents for this fictitious contractor. The full book is the long version.
        The extract keeps the same facts in a file small enough for a 0.5 MB upload limit.
      </p>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {materials.map((item) => (
          <li key={item.file} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-ice-2">{item.format}</p>
            <h2 className="mt-2 text-xl font-semibold text-navy">{item.title}</h2>
            <p className="mt-3 text-sm text-muted">{item.detail}</p>
            <p className="mt-auto pt-4 text-sm font-medium text-navy">
              {item.pages} · {item.size}
            </p>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-2"
            >
              Open {item.format}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
