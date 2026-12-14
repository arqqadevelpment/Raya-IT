"use client";

// First row of the header: Career, Contact Us and a site search, on the same glass bar as the main menu.

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Search } from "lucide-react";
import { allPages } from "@/lib/site-map";
import { careersUrl } from "@/content/top-bar";

// Every routable page is searchable by its title, its menu group and its section names.
const searchable = allPages
  .filter((p) => p.path !== "/media-center/blog") // hidden page (sitemap rule)
  .map((p) => ({
    path: p.path,
    title: p.title,
    group: p.groupTitle,
    text: [p.title, p.groupTitle, ...p.sections].join(" ").toLowerCase(),
  }));

function find(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const inTitle = (title: string) => words.every((w) => title.toLowerCase().includes(w));
  return searchable
    .filter((p) => words.every((w) => p.text.includes(w)))
    .sort((a, b) => Number(inTitle(b.title)) - Number(inTitle(a.title)))
    .slice(0, 6);
}

function SiteSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const results = find(query);
  const show = open && query.trim().length > 0;

  // Clear the box whenever the route changes (adjust state during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setQuery("");
    setOpen(false);
  }

  const go = (path: string) => {
    setOpen(false);
    setQuery("");
    router.push(path);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const hit = results[active] ?? results[0];
    if (hit) go(hit.path);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && results.length) {
      e.preventDefault();
      setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((active + step + results.length) % results.length);
    }
  };

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      className="relative min-w-0 max-w-60 flex-1 sm:w-60 sm:flex-none"
    >
      <input
        type="search"
        role="combobox"
        aria-label="Search the site"
        aria-expanded={show}
        aria-controls="site-search-results"
        aria-activedescendant={show && results[active] ? `site-search-${active}` : undefined}
        autoComplete="off"
        placeholder="Search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        className="h-7 w-full border-b border-white/30 bg-transparent pr-8 text-sm text-white outline-none placeholder:text-white/70 focus:border-sky [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-0 top-0 grid size-7 place-items-center text-white/70 hover:text-white"
      >
        <Search size={16} aria-hidden="true" />
      </button>

      {show && (
        <ul
          id="site-search-results"
          role="listbox"
          className="absolute right-0 top-full mt-2 w-full overflow-hidden rounded-xl border border-mist bg-white py-1 text-left shadow-[0_20px_50px_-20px_rgba(0,10,61,0.45)] sm:w-80"
        >
          {results.map((r, i) => (
            <li key={r.path} id={`site-search-${i}`} role="option" aria-selected={i === active}>
              <Link
                href={r.path}
                tabIndex={-1}
                onClick={() => setOpen(false)}
                onMouseEnter={() => setActive(i)}
                className={`block px-4 py-2 ${i === active ? "bg-surface" : ""}`}
              >
                <span className="block text-sm font-semibold text-navy">{r.title}</span>
                <span className="block text-xs text-ink/55">{r.group}</span>
              </Link>
            </li>
          ))}
          {results.length === 0 && (
            <li role="option" aria-selected="false" className="px-4 py-2 text-sm text-ink/60">
              No pages found.
            </li>
          )}
        </ul>
      )}
    </form>
  );
}

const linkCls =
  "whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-white/70 transition-colors hover:text-white";

export default function TopBar() {
  return (
    <div className="relative z-[60] h-12 border-b border-white/15">
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-4 px-5 sm:px-8 lg:px-16 min-[1440px]:px-8">
        <div className="flex items-center gap-4 sm:gap-6">
          <a href={careersUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
            Career<span className="sr-only"> (opens in new tab)</span>
          </a>
          <Link href="/contact" className={linkCls}>
            Contact Us
          </Link>
        </div>
        <SiteSearch />
      </div>
    </div>
  );
}
