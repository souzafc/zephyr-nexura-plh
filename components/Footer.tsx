import Link from "next/link";
import { company, licenses, nav, serviceAreas } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold text-white">{company.name}</p>
          <p className="mt-2 text-sm">{company.legalName}</p>
          <p className="mt-2 text-sm">{company.address}</p>
          <p className="mt-2 text-sm">{company.hours}</p>
          <p className="mt-2 text-sm">
            <a className="text-ice hover:underline" href={company.phoneHref}>
              {company.phone}
            </a>
            <br />
            <a className="text-ice hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">Menu</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">Service areas</p>
          <ul className="mt-3 space-y-2 text-sm">
            {serviceAreas.map((area) => (
              <li key={area.county}>{area.county}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">Licensed with</p>
          <ul className="mt-3 space-y-2 text-sm">
            {licenses.slice(0, 5).map((lic) => (
              <li key={lic.name}>{lic.name}</li>
            ))}
          </ul>
          <Link href="/about" className="mt-3 inline-block text-sm text-ice hover:underline">
            Full licensing details
          </Link>
        </div>
      </div>
      <div className="border-t border-white/15 px-4 py-8 text-center">
        <p className="mx-auto max-w-4xl text-lg font-semibold leading-snug text-white md:text-2xl">
          Fictitious demonstration company for testing purposes only. Not a real contractor. Any resemblance to a real
          company is purely coincidental.
        </p>
        <p className="mt-3 text-base font-medium text-white/80 md:text-lg">
          © {new Date().getFullYear()} {company.name}. · v{company.siteVersion}
        </p>
      </div>
    </footer>
  );
}
