"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchItem } from "@/lib/search";

const suggestions = ["Flock", "Blight tax", "Open records", "Qualified immunity"];

export default function SearchOverlay({
  items,
  open,
  onClose,
}: {
  items: SearchItem[];
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    const tokens = term.split(/\s+/);
    return items
      .map((item) => {
        const title = item.title.toLowerCase();
        const meta = item.meta.toLowerCase();
        const haystack = `${title} ${meta} ${item.text.toLowerCase()}`;
        if (!tokens.every((token) => haystack.includes(token))) return null;
        const score =
          (title.includes(term) ? 3 : 0) +
          (title.split(/\s+/).some((word) => word.startsWith(tokens[0])) ? 2 : 0) +
          (meta.includes(term) ? 1 : 0);
        return { item, score };
      })
      .filter((entry): entry is { item: SearchItem; score: number } => entry !== null)
      .sort((left, right) => right.score - left.score)
      .slice(0, 10)
      .map((entry) => entry.item);
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="search-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search The Ocmulgee Free Press"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-panel">
        <div className="search-head">
          <p className="search-label">Search stories, records and guides</p>
          <button
            type="button"
            className="search-close"
            onClick={onClose}
            aria-label="Close search"
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>

        <label className="search-field-wrap">
          <span className="visually-hidden">Search</span>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “Flock”, “blight tax” or “audit log”"
            autoComplete="off"
          />
        </label>

        {query.trim() === "" ? (
          <div className="search-suggestions">
            <p>Popular searches</p>
            <div>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setQuery(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <p className="search-empty">
            No matches for “{query.trim()}”. Try fewer words or check the{" "}
            <Link href="/records/" onClick={onClose}>
              Open Records Library
            </Link>
            .
          </p>
        ) : (
          <ul className="search-results">
            {results.map((item) => (
              <li key={`${item.type}-${item.href}-${item.title}`}>
                {item.external ? (
                  <a
                    className="search-result"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                  >
                    <SearchResultBody item={item} />
                  </a>
                ) : (
                  <Link className="search-result" href={item.href} onClick={onClose}>
                    <SearchResultBody item={item} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function SearchResultBody({ item }: { item: SearchItem }) {
  return (
    <>
      <span className="search-result-type">{item.type}</span>
      <span className="search-result-copy">
        <strong>{item.title}</strong>
        <span>{item.meta}</span>
      </span>
      <span className="search-result-arrow" aria-hidden="true">
        →
      </span>
    </>
  );
}
