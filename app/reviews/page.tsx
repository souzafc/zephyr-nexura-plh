import type { Metadata } from "next";
import { reviews } from "@/lib/content";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Fictitious customer reviews for Zephyr Nexura Landscaping across the Tampa Bay North region.",
};

export default function ReviewsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-navy">Satisfied customers</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Homeowners, shop owners, and facility managers from Pasco, Hillsborough, Pinellas, and
        Hernando. Quotes on this page are fictional for the demo.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <blockquote key={review.name} className="rounded-2xl border border-black/8 bg-white p-6">
            <p className="text-foreground">“{review.quote}”</p>
            <footer className="mt-4 text-sm font-semibold text-navy">
              {review.name}
              <span className="block font-normal text-muted">{review.place}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </main>
  );
}
