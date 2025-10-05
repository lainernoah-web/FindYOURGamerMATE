import React, { useState } from "react";

// FindYourGamer - Single-file React landing page
// - TailwindCSS utility classes used for styling
// - Minimal, extendable UI: hero, search, filters, results grid, profile cards, footer
// Drop into any React app (CRA, Vite, Next.js). This file is self-contained and easy to expand.

const mockProfiles = [
  { id: 1, name: "Luca", games: ["Valorant", "CS2"], region: "EU", rating: 4.8 },
  { id: 2, name: "Maya", games: ["League of Legends", "Valorant"], region: "NA", rating: 4.6 },
  { id: 3, name: "Kai", games: ["Minecraft", "Among Us"], region: "EU", rating: 4.2 },
  { id: 4, name: "Zoe", games: ["Fortnite", "Apex"], region: "AS", rating: 4.9 },
];

export default function FindYourGamer() {
  const [query, setQuery] = useState("");
  const [gameFilter, setGameFilter] = useState("");
  const [regionFilter, setRegionFilter] = useState("");

  const filtered = mockProfiles.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
    const matchesGame = gameFilter ? p.games.includes(gameFilter) : true;
    const matchesRegion = regionFilter ? p.region === regionFilter : true;
    return matchesQuery && matchesGame && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-900 flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-6 md:px-12 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-extrabold">FG</div>
            <div className="font-bold text-xl">FindYourGamer</div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm opacity-80">
            <a className="hover:underline cursor-pointer">Home</a>
            <a className="hover:underline cursor-pointer">How it works</a>
            <a className="hover:underline cursor-pointer">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Find playmates fast — <span className="text-indigo-600">join, match, play</span></h1>
            <p className="mt-4 text-slate-600">Search players by game, region or skill level. Create a short profile, filter players and invite them to your lobby.</p>

            <div className="mt-6 flex gap-3 flex-col sm:flex-row">
              <input
                aria-label="Search players by name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full sm:w-auto flex-1 rounded-lg border border-slate-200 px-4 py-3 shadow-sm"
                placeholder="Search by name"
              />

              <select value={gameFilter} onChange={(e) => setGameFilter(e.target.value)} className="rounded-lg border px-3 py-3 shadow-sm">
                <option value="">All games</option>
                <option>Valorant</option>
                <option>CS2</option>
                <option>League of Legends</option>
                <option>Minecraft</option>
                <option>Fortnite</option>
              </select>

              <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)} className="rounded-lg border px-3 py-3 shadow-sm">
                <option value="">All regions</option>
                <option value="EU">EU</option>
                <option value="NA">NA</option>
                <option value="AS">AS</option>
              </select>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button className="px-5 py-3 bg-indigo-600 text-white rounded-lg font-semibold shadow hover:opacity-95">Start Matching</button>
              <button className="px-5 py-3 border rounded-lg">Create profile</button>
            </div>

            <div className="mt-6 text-sm text-slate-500">Tip: Use filters to find players who play your favorite game and are in the same region.</div>
          </div>

          {/* Placeholder illustration / empty state */}
          <div className="hidden md:flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl border border-dashed border-slate-200 p-8 text-center">
              <div className="text-slate-400">Illustration or screenshots go here</div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="max-w-7xl mx-auto px-6 pb-12">
          <h2 className="text-xl font-semibold mb-4">Player results</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.length === 0 ? (
              <div className="col-span-full rounded-lg border border-dashed border-slate-200 p-8 text-center text-slate-500">Keine Spieler gefunden.</div>
            ) : (
              filtered.map((p) => (
                <div key={p.id} className="rounded-2xl p-4 bg-white shadow-sm border">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">{p.name.charAt(0)}</div>
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-sm text-slate-500">{p.games.join(" • ")}</div>
                    </div>
                    <div className="ml-auto text-sm text-slate-500">{p.region}</div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-slate-600">Rating: {p.rating}</div>
                    <div className="flex gap-2">
                      <button className="px-3 py-2 rounded-lg border text-sm">Invite</button>
                      <button className="px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm">Profile</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-3">
          <div>© {new Date().getFullYear()} FindYourGamer</div>
          <div className="flex gap-4">
            <a className="hover:underline cursor-pointer">Privacy</a>
            <a className="hover:underline cursor-pointer">Terms</a>
            <a className="hover:underline cursor-pointer">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
