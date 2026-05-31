import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Leaf } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const heroNav = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-3 rounded-full px-4 sm:px-5 lg:px-6 py-3 transition-all duration-500 ${
            heroNav
              ? "border border-cream/15 bg-[oklch(0.18_0.02_150/0.92)] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              : scrolled
                ? "glass shadow-[0_10px_40px_-20px_rgba(0,0,0,0.25)]"
                : "border border-border/60 bg-background/95 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.2)] backdrop-blur-md"
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-2 group shrink">
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                heroNav ? "bg-gold text-[oklch(0.18_0.02_150)]" : "gradient-forest text-primary-foreground"
              }`}
            >
              <Leaf className="h-4 w-4" />
            </span>
            <span
              className={`font-display text-[11px] sm:text-xs lg:text-sm leading-tight tracking-tight ${
                heroNav ? "text-cream" : "text-foreground"
              }`}
            >
              <span className="block sm:inline">D GOWDA&apos;S</span>{" "}
              <span className={heroNav ? "text-gold" : "text-accent"}>FARMING VENTURES</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{
                  className: heroNav ? "text-gold" : "text-primary",
                }}
                inactiveProps={{
                  className: heroNav
                    ? "text-cream/85 hover:text-cream"
                    : "text-foreground/70 hover:text-foreground",
                }}
                className="px-2.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-transform hover:scale-[1.03] ${
                heroNav
                  ? "bg-gold text-[oklch(0.18_0.02_150)]"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className={`xl:hidden grid h-10 w-10 place-items-center rounded-full ${
                heroNav ? "bg-white/10 text-cream" : "glass"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div
            className={`xl:hidden mt-2 rounded-3xl p-3 animate-fade-in ${
              heroNav
                ? "border border-cream/15 bg-[oklch(0.18_0.02_150/0.96)] backdrop-blur-xl"
                : "glass"
            }`}
          >
            <div className="flex flex-col">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`px-4 py-3 text-sm font-medium rounded-2xl ${
                    heroNav ? "text-cream hover:bg-white/10" : "hover:bg-secondary"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                className={`mt-2 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium ${
                  heroNav
                    ? "bg-gold text-[oklch(0.18_0.02_150)]"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
