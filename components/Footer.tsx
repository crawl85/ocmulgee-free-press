import Link from "next/link";
import PreferredSourceButton from "@/components/PreferredSourceButton";
import { site } from "@/lib/content";

export default function Footer() {
  const subscribeHref = `mailto:${site.email}?subject=${encodeURIComponent("Subscribe to newsroom updates")}&body=${encodeURIComponent("Please add me to The Ocmulgee Free Press email updates.\n\nName:\nCity:")}`;

  return (
    <footer className="site-footer">
      <PreferredSourceButton />
      <div className="shell footer-grid">
        <div>
          <div className="footer-brand">The Ocmulgee <span>Free Press</span></div>
          <p>{site.description}</p>
        </div>
        <div>
          <h2>Sections</h2>
          <Link href="/local">Local</Link>
          <Link href="/accountability">Accountability</Link>
          <Link href="/flock-watch">FLOCK Watch</Link>
          <Link href="/records">Open Records</Link>
          <Link href="/civic-calendar">Civic Calendar</Link>
          <Link href="/citizen-resources">Citizen Resources</Link>
          <Link href="/know-your-rights">Know Your Rights</Link>
        </div>
        <div>
          <h2>Newsroom</h2>
          <Link href="/about">About</Link>
          <Link href="/editorial-standards">Editorial Standards</Link>
          <Link href="/corrections">Corrections</Link>
          <Link href="/authors/ocmulgee-free-press">Authors</Link>
          <Link href="/contact">Contact &amp; tips</Link>
        </div>
        <div>
          <h2>Get updates</h2>
          <a href={subscribeHref}>Get stories by email</a>
          <Link href="/contact">Send a confidential tip</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 The Ocmulgee Free Press</span>
        <span>No paywall. No party line. Just the receipts.</span>
      </div>
    </footer>
  );
}
