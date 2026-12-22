"use client";

// First row of the header: social icons on the left; Career, Contact Us and a search icon on the right, on the same glass bar as the main menu.

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Search } from "lucide-react";
import { allPages } from "@/lib/site-map";
import { careersUrl, socialLinks } from "@/content/top-bar";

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
  const [expanded, setExpanded] = useState(false); // icon only until clicked
  const [active, setActive] = useState(0);
  const results = find(query);
  const show = open && query.trim().length > 0;

  // Clear the box whenever the route changes (adjust state during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setQuery("");
    setOpen(false);
    setExpanded(false);
  }

  const collapse = () => {
    setOpen(false);
    setExpanded(false);
    setQuery("");
  };

  const go = (path: string) => {
    collapse();
    router.push(path);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const hit = results[active] ?? results[0];
    if (hit) go(hit.path);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return collapse();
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
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && collapse()}
      className={`relative h-7 transition-[width] duration-300 ease-out motion-reduce:transition-none ${
        expanded ? "w-44 sm:w-60" : "w-7"
      }`}
    >
      {expanded && (
        <input
          autoFocus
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
      )}
      <button
        type="button"
        aria-label={expanded ? "Submit search" : "Open search"}
        aria-expanded={expanded}
        // Keep focus in the field, so blur does not close it before the click lands.
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          if (!expanded) return setExpanded(true);
          const hit = results[active] ?? results[0];
          if (hit) go(hit.path);
          else if (!query.trim()) collapse();
        }}
        className="absolute right-0 top-0 grid size-7 place-items-center text-white transition-colors hover:text-sky"
      >
        <Search size={18} aria-hidden="true" />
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
                onClick={collapse}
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

// Brand marks (lucide does not ship these), drawn on a 24px grid.
const socialPaths: Record<(typeof socialLinks)[number]["name"], string> = {
  Facebook:
    "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.94 2 14.64 2 11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5Z",
  LinkedIn:
    "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
  X: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
  Instagram:
    "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  YouTube:
    "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3L10 15Z",
};

const linkCls =
  "whitespace-nowrap text-[11px] font-semibold max-[359px]:text-[10px] uppercase sm:text-xs sm:tracking-wide text-white transition-colors hover:text-sky";

export default function TopBar() {
  return (
    <div className="relative z-[60] h-12 border-b border-white/15">
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-4 px-5 max-[359px]:gap-2 sm:px-8 lg:px-16 min-[1440px]:px-8">
        <ul className="-ml-1 flex shrink-0 items-center sm:-ml-1.5 sm:gap-2">
          {socialLinks.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} (opens in new tab)`}
                className="grid size-6 place-items-center text-white transition-colors hover:text-sky sm:size-7"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
                  <path d={socialPaths[name]} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        {/* On phones the two links make room for the search field while it is open. */}
        <div className="group flex items-center gap-3 max-[359px]:gap-2 sm:gap-6">
          <a
            href={careersUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkCls} max-sm:group-has-[input]:hidden`}
          >
            Career<span className="sr-only"> (opens in new tab)</span>
          </a>
          <Link href="/contact" className={`${linkCls} max-sm:group-has-[input]:hidden`}>
            Contact Us
          </Link>
          <SiteSearch />
        </div>
      </div>
    </div>
  );
}
