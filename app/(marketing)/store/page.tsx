"use client";
import React, { useMemo, useState } from "react";

import { motion } from "framer-motion";

type ApiCard = {
  id: string;
  icon?: string;
  title: string;
  namespace: string;
  description: string;
  provider: string;
  usage: string;
  rating: string;
};

const categories = [
  "Social media",
  "AI",
  "Agents",
  "Lead generation",
  "E-commerce",
  "SEO tools",
  "Jobs",
  "MCP servers",
  "News",
  "Real estate",
  "Developer tools",
  "Travel",
  "Videos",
  "Automation",
  "Integrations",
  "Open source",
  "Other",
];

const mockCards: ApiCard[] = [
  {
    id: "maps",
    title: "Google Maps Scraper",
    namespace: "collectx/google-places",
    description:
      "Extract data from Google Maps: reviews, details, images, contacts, hours, locations.",
    provider: "CollectX",
    usage: "198K",
    rating: "★ 4.8 (446)",
  },
  {
    id: "content",
    title: "Website Content Crawler",
    namespace: "collectx/website-content",
    description:
      "Crawl websites and extract text content for AI models, RAG pipelines, and databases.",
    provider: "CollectX",
    usage: "85K",
    rating: "★ 4.6 (109)",
  },
  {
    id: "tiktok",
    title: "TikTok Scraper",
    namespace: "collectx/tiktok",
    description:
      "Extract data from TikTok videos, hashtags, and users via URL or search queries.",
    provider: "CollectX",
    usage: "90K",
    rating: "★ 4.6 (99)",
  },
  {
    id: "instagram",
    title: "Instagram Scraper",
    namespace: "collectx/instagram",
    description:
      "Download posts, profiles, places, hashtags, photos, comments using URLs or queries.",
    provider: "CollectX",
    usage: "145K",
    rating: "★ 4.6 (188)",
  },
  {
    id: "twitter",
    title: "Tweet Scraper V2",
    namespace: "collectx/twitter",
    description:
      "Lightning-fast search and profile scraping with filters; cost-effective at scale.",
    provider: "CollectX",
    usage: "26K",
    rating: "★ 4.1 (108)",
  },
  {
    id: "facebook",
    title: "Facebook Posts Scraper",
    namespace: "collectx/facebook-posts",
    description:
      "Extract hundreds of Facebook posts from pages or profiles with URLs and timestamps.",
    provider: "CollectX",
    usage: "35K",
    rating: "★ 4.6 (69)",
  },
];

export default function StorePage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return mockCards;
    return mockCards.filter(
      (c) => c.title.toLowerCase().includes(q) || c.namespace.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16">
      <div className="text-center mb-8">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl md:text-5xl font-semibold text-gray-900"
        >
          CollectX Store
        </motion.h1>
        <div className="mt-6 mx-auto max-w-xl relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for APIs"
            className="w-full rounded-full border border-black/10 bg-white/80 backdrop-blur px-5 py-3 pr-10 text-gray-700 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button
            key={c}
            className="px-3 py-1.5 text-sm rounded-full border border-black/10 bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            {c}
          </button>
        ))}
      </div>

      {/* Header and utility link */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900">All APIs</h2>
        <a href="#" className="text-sm text-gray-600">View all →</a>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((card) => (
          <div
            key={card.id}
            className="rounded-xl border border-black/10 bg-white shadow-sm p-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-gray-500"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 19h18"/></svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">{card.title}</div>
                <div className="text-xs text-gray-500 font-mono">{card.namespace}</div>
              </div>
            </div>
            <p className="text-sm text-gray-700 mt-3 line-clamp-3">{card.description}</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-gray-800">{card.provider}</span>
              <span className="text-gray-700">{card.usage}</span>
              <span className="text-yellow-600">{card.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}