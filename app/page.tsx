import Image from "next/image";
import Link from "next/link";
import {
  brands,
  company,
  licenses,
  materials,
  portfolio,
  reviews,
  serviceAreas,
  services,
} from "@/lib/content";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1800&q=80"
            alt=""
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ice">
            Pasco County · Serving Tampa Bay North
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            Lawns, planting, and irrigation for homes, businesses, and industrial sites.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">{company.tagline}</p>
          <p className="mt-3 max-w-2xl text-white/70">
            Sales and service on every major turf, plant, and irrigation brand. Residential, commercial,
            and industrial work across Pasco, Hillsborough, Pinellas, and Hernando counties.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-ice px-5 py-3 text-sm font-semibold text-navy hover:bg-ice-2"
            >
              Request service
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              View services
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.slug} className="rounded-2xl border border-black/8 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-navy">{service.title}</h2>
            <p className="mt-2 text-sm text-muted">{service.summary}</p>
            <Link href="/services" className="mt-4 inline-block text-sm font-semibold text-ice-2 hover:underline">
              All {service.title.toLowerCase()} work
            </Link>
          </article>
        ))}
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold text-navy">Where we work</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Headquartered in {company.hqCity}. We dispatch daily through four counties.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area) => (
              <div key={area.county} className="rounded-xl bg-background p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-ice-2">{area.role}</p>
                <h3 className="mt-1 font-semibold text-navy">{area.county}</h3>
                <p className="mt-2 text-sm text-muted">{area.cities}</p>
              </div>
            ))}
          </div>
          <Link href="/service-areas" className="mt-6 inline-block text-sm font-semibold text-ice-2 hover:underline">
            County-by-county coverage
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold text-navy">Every major landscape brand</h2>
        <p className="mt-2 max-w-2xl text-muted">
          We specify, install, and service all models — from premium irrigation controllers to
          value-line mowers and Florida-friendly plant palettes.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <span
              key={brand}
              className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm text-navy"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold">Licensed with the agencies that matter</h2>
          <p className="mt-2 max-w-2xl text-white/70">
            Permits, pesticide credentials, and crew certifications are in place before we roll a truck.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {licenses.slice(0, 4).map((lic) => (
              <li key={lic.name} className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="font-medium">{lic.name}</p>
                <p className="mt-2 text-sm text-white/65">{lic.id}</p>
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-6 inline-block text-sm font-semibold text-ice hover:underline">
            See every license and membership
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-navy">Recent work</h2>
            <p className="mt-2 text-muted">A sample of fictitious jobs across the four-county area.</p>
          </div>
          <Link href="/portfolio" className="hidden text-sm font-semibold text-ice-2 hover:underline sm:inline">
            Full portfolio
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {portfolio.slice(0, 3).map((job) => (
            <article key={job.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative h-44">
                <Image src={job.image} alt="" fill className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-ice-2">{job.sector}</p>
                <h3 className="mt-1 font-semibold text-navy">{job.title}</h3>
                <p className="mt-2 text-sm text-muted">{job.location}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/portfolio" className="mt-6 inline-block text-sm font-semibold text-ice-2 hover:underline sm:hidden">
          Full portfolio
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-semibold text-navy">Materials</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Download the capabilities portfolio. The shorter file stays under a 0.5 MB limit.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {materials.map((item) => (
              <article key={item.file} className="flex flex-col rounded-2xl border border-black/8 bg-white p-6">
                <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.detail}</p>
                <p className="mt-auto pt-4 text-sm font-medium text-navy">
                  {item.pages} · {item.size}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-ice-2 hover:underline"
                >
                  Open {item.format}
                </a>
              </article>
            ))}
          </div>
          <Link href="/materials" className="mt-6 inline-block text-sm font-semibold text-ice-2 hover:underline">
            Materials page
          </Link>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold text-navy">Satisfied customers</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <blockquote key={review.name} className="rounded-2xl border border-black/8 p-6">
                <p className="text-sm text-foreground">“{review.quote}”</p>
                <footer className="mt-4 text-sm font-semibold text-navy">
                  {review.name}
                  <span className="block font-normal text-muted">{review.place}</span>
                </footer>
              </blockquote>
            ))}
          </div>
          <Link href="/reviews" className="mt-6 inline-block text-sm font-semibold text-ice-2 hover:underline">
            More reviews
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl bg-navy px-6 py-12 text-center text-white md:px-12">
          <h2 className="text-2xl font-semibold">Need a quote or an emergency dispatch?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            Call {company.phone} or send the contact form. We answer from {company.hqCity} and cover
            Pasco, Hillsborough, Pinellas, and Hernando.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={company.phoneHref}
              className="rounded-full bg-ice px-5 py-3 text-sm font-semibold text-navy hover:bg-ice-2"
            >
              Call now
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Contact form
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
