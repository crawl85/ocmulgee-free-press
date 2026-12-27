"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SearchOverlay from "@/components/SearchOverlay";
import type { SearchItem } from "@/lib/search";

type NavChild = { label: string; href: string; hint: string };
type NavItem = { label: string; href?: string; children?: NavChild[] };

const NAV: NavItem[] = [
  { label: "Local", href: "/local" },
  {
    label: "Investigations",
    children: [
      {
        label: "Accountability",
        href: "/accountability",
        hint: "Government conduct and public oversight",
      },
      {
        label: "FLOCK Watch",
        href: "/flock-watch",
        hint: "License-plate readers and surveillance",
      },
    ],
  },
  { label: "Records", href: "/records" },
  { label: "Calendar", href: "/civic-calendar" },
  {
    label: "Resources",
    children: [
      {
        label: "Citizen Resources",
        href: "/citizen-resources",
        hint: "Guides, templates and request tools",
      },
      {
        label: "Know Your Rights",
        href: "/know-your-rights",
        hint: "Field guide for police encounters",
      },
      {
        label: "About",
        href: "/about",
        hint: "Mission, standards and contact",
      },
    ],
  },
];

function normalize(pathname: string | null) {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Header({
  searchIndex,
  articleSections,
}: {
  searchIndex: SearchItem[];
  articleSections: Record<string, string>;
}) {
  const pathname = normalize(usePathname());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const activeLabel = (() => {
    if (pathname.startsWith("/articles/")) {
      const slug = pathname.split("/")[2] || "";
      const section = articleSections[slug] || "";
      return section === "FLOCK Watch" || section === "Accountability"
        ? "Investigations"
        : "Local";
    }
    if (pathname === "/accountability" || pathname === "/flock-watch") {
      return "Investigations";
    }
    if (pathname === "/local") return "Local";
    if (pathname === "/records") return "Records";
    if (pathname === "/civic-calendar") return "Calendar";
    if (
      [
        "/citizen-resources",
        "/know-your-rights",
        "/about",
        "/authors",
        "/editorial-standards",
        "/corrections",
        "/contact",
      ].some((path) => pathname === path || pathname.startsWith(`${path}/`))
    ) {
      return "Resources";
    }
    return "";
  })();

  function closeDrawer(refocus = true) {
    setDrawerOpen(false);
    if (refocus) {
      window.setTimeout(() => menuButtonRef.current?.focus(), 30);
    }
  }

  // Lock page scroll and handle Escape / focus trap while an overlay is open.
  useEffect(() => {
    if (!drawerOpen && !searchOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (searchOpen) setSearchOpen(false);
        else if (drawerOpen) {
          setDrawerOpen(false);
          window.setTimeout(() => menuButtonRef.current?.focus(), 30);
        }
        return;
      }
      if (event.key === "Tab" && drawerOpen && !searchOpen && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen, searchOpen]);

  useEffect(() => {
    if (drawerOpen) {
      const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [drawerOpen]);

  // Close any open dropdown when the user clicks outside of it.
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && !target.closest(".nav-group")) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu]);

  return (
    <header className="site-header">
      <div className="shell topbar">
        <Link
          href="/"
          className="brand"
          aria-label="The Ocmulgee Free Press home"
        >
          <Image
            src="/images/ocmulgee-free-press-logo.webp"
            alt="The Ocmulgee Free Press"
            className="brand-logo"
            width={820}
            height={273}
            priority
            unoptimized
          />
        </Link>

        <nav className="topnav" aria-label="Main navigation">
          {NAV.map((item) =>
            item.children ? (
              <div
                className={`nav-group ${openMenu === item.label ? "is-open" : ""}`}
                key={item.label}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpenMenu(item.label);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") {
                    setOpenMenu((current) =>
                      current === item.label ? null : current
                    );
                  }
                }}
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null
                    )
                  ) {
                    setOpenMenu((current) =>
                      current === item.label ? null : current
                    );
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setOpenMenu(null);
                }}
              >
                <button
                  type="button"
                  className={`nav-link ${
                    activeLabel === item.label ? "is-active" : ""
                  }`}
                  aria-expanded={openMenu === item.label}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenMenu(openMenu === item.label ? null : item.label)
                  }
                >
                  {item.label}
                  <span className="nav-caret" aria-hidden="true">
                    ▾
                  </span>
                </button>
                <div className="nav-menu" role="group" aria-label={item.label}>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={`nav-menu-link ${
                        pathname === child.href ? "is-current" : ""
                      }`}
                      onClick={() => setOpenMenu(null)}
                    >
                      <strong>{child.label}</strong>
                      <span>{child.hint}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className={`nav-link ${
                  activeLabel === item.label ? "is-active" : ""
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={() => setSearchOpen(true)}
            aria-label="Search stories, records and guides"
          >
            <SearchIcon />
            <span>Search</span>
          </button>
          <Link href="/contact" className="tip-button">
            Send a tip
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav"
            onClick={() => setDrawerOpen(true)}
          >
            <span>Menu</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className={`drawer-backdrop ${drawerOpen ? "is-visible" : ""}`}
        onClick={() => closeDrawer()}
        aria-hidden="true"
      />

      <div
        id="mobile-nav"
        ref={drawerRef}
        className={`mobile-drawer ${drawerOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!drawerOpen}
      >
        <div className="drawer-head">
          <span className="drawer-title">Menu</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="drawer-close"
            onClick={() => closeDrawer()}
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>

        <button
          type="button"
          className="drawer-search"
          onClick={() => {
            setDrawerOpen(false);
            setSearchOpen(true);
          }}
        >
          <SearchIcon />
          <span>Search stories, records and guides</span>
        </button>

        <nav className="drawer-nav" aria-label="Mobile navigation">
          <Link href="/local" onClick={() => closeDrawer(false)}>
            Local
          </Link>
          <Link href="/records" onClick={() => closeDrawer(false)}>
            Open Records
          </Link>
          <Link href="/civic-calendar" onClick={() => closeDrawer(false)}>
            Civic Calendar
          </Link>

          <p className="drawer-label">Investigations</p>
          <Link href="/accountability" onClick={() => closeDrawer(false)}>
            Accountability
          </Link>
          <Link href="/flock-watch" onClick={() => closeDrawer(false)}>
            FLOCK Watch
          </Link>

          <p className="drawer-label">Resources</p>
          <Link href="/citizen-resources" onClick={() => closeDrawer(false)}>
            Citizen Resources
          </Link>
          <Link href="/know-your-rights" onClick={() => closeDrawer(false)}>
            Know Your Rights
          </Link>

          <p className="drawer-label">Newsroom</p>
          <Link href="/about" onClick={() => closeDrawer(false)}>
            About
          </Link>
          <Link href="/editorial-standards" onClick={() => closeDrawer(false)}>
            Editorial Standards
          </Link>
          <Link href="/corrections" onClick={() => closeDrawer(false)}>
            Corrections
          </Link>
          <Link href="/contact" onClick={() => closeDrawer(false)}>
            Contact &amp; tips
          </Link>
        </nav>

        <Link
          className="drawer-tip"
          href="/contact"
          onClick={() => closeDrawer(false)}
        >
          Send a confidential tip <span aria-hidden="true">→</span>
        </Link>
      </div>

      {searchOpen ? (
        <SearchOverlay
          items={searchIndex}
          open
          onClose={() => setSearchOpen(false)}
        />
      ) : null}
    </header>
  );
}
