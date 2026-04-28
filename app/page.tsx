"use client";

import { useState } from "react";
import { useLoadSearch } from "../lib/useLoadSearch"; // adjust path if neededconst loads = [
  {
    tag: "Best Match",
    lane: "Denver, CO → Phoenix, AZ",
    rate: "$2,850",
    equipment: "Reefer",
    pickup: "Today · 3:00 PM",
    score: "94% match"
  },
  {
    tag: "High Urgency",
    lane: "Dallas, TX → Chicago, IL",
    rate: "$3,200",
    equipment: "Dry Van",
    pickup: "Tomorrow · 8:00 AM",
    score: "88% match"
  },
  {
    tag: "Port / TWIC Required",
    lane: "Long Beach, CA → Las Vegas, NV",
    rate: "$1,950",
    equipment: "Power Only",
    pickup: "Today · 6:00 PM",
    score: "TWIC access check"
  }
];

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span>{label}</span>
      <strong className="text-right text-white">{value}</strong>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="text-xl font-bold">FreightSearch.ai</div>
        <div className="hidden gap-6 text-sm text-zinc-400 md:flex">
          <span>Search Loads</span>
          <span>Carrier Tools</span>
          <span>Problem Board</span>
        </div>
        <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-950">
          Join Beta
        </button>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
          AI freight search
        </p>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Search freight across the market in one place.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          FreightSearch.ai helps carriers and brokers find loads, compare lanes,
          flag risk, and move faster without bouncing between disconnected systems.
        </p>

        <div className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="grid gap-4 md:grid-cols-5">
            {["Origin", "Destination", "Equipment", "Pickup Date"].map((item) => (
              <input
                key={item}
                placeholder={item}
                className="rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 outline-none placeholder:text-zinc-600"
              />
            ))}
            <button className="rounded-2xl bg-white px-5 py-4 font-bold text-zinc-950">
              Search Freight
            </button>
          </div>
        </div>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {loads.map((load) => (
            <div key={load.lane} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <div className="mb-4 inline-flex rounded-full bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-300">
                {load.tag}
              </div>
              <h2 className="text-xl font-bold">{load.lane}</h2>

              <div className="mt-5 space-y-3 text-sm text-zinc-400">
                <Row label="Rate" value={load.rate} />
                <Row label="Equipment" value={load.equipment} />
                <Row label="Pickup" value={load.pickup} />
                <Row label="Score" value={load.score} />
              </div>

              <button className="mt-6 w-full rounded-2xl border border-zinc-700 px-4 py-3 font-semibold hover:bg-zinc-800">
                Request Load
              </button>
            </div>
          ))}
        </section>

        <section className="mt-20 rounded-3xl border border-zinc-800 bg-white p-10 text-zinc-950">
          <h2 className="text-3xl font-bold">
            The freight search layer for modern operators.
          </h2>
          <p className="mt-4 max-w-2xl text-zinc-600">
            Start with search. Expand into carrier vetting, TWIC access, tracking,
            problem loads, and automated recovery workflows.
          </p>
        </section>
      </section>
    </main>
  );
}
