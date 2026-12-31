"use client";

import { FormEvent, useState } from "react";
import { company } from "@/lib/content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="rounded-2xl bg-white p-8 text-navy">
        Thanks. This is a fictitious site, so no ticket was created. In a live shop, dispatch
        would call you back from {company.phone}.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl bg-white p-8">
      <label className="grid gap-1 text-sm">
        Name
        <input required name="name" className="rounded-lg border border-black/15 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Phone
        <input required name="phone" className="rounded-lg border border-black/15 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Email
        <input required type="email" name="email" className="rounded-lg border border-black/15 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        County
        <select name="county" className="rounded-lg border border-black/15 px-3 py-2">
          <option>Pasco</option>
          <option>Hillsborough</option>
          <option>Pinellas</option>
          <option>Hernando</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Service division
        <select required name="division" className="rounded-lg border border-black/15 px-3 py-2">
          <option value="">Choose a division</option>
          <option>Plumbing</option>
          <option>HVAC</option>
          <option>Landscaping</option>
          <option>Multiple divisions</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        How can we help?
        <textarea required name="message" rows={5} className="rounded-lg border border-black/15 px-3 py-2" />
      </label>
      <button
        type="submit"
        className="mt-2 rounded-full bg-ice px-5 py-3 text-sm font-semibold leading-snug text-navy hover:bg-ice-2"
      >
        This company is fictitious
        <span className="mt-0.5 block text-xs font-medium">No request will be sent</span>
      </button>
    </form>
  );
}
