import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const navLinks = [
  { to: "/", label: "Home", ocid: "nav.home.link" },
  { to: "/products", label: "Products", ocid: "nav.products.link" },
  { to: "/flavors", label: "Flavors", ocid: "nav.flavors.link" },
  { to: "/about", label: "About", ocid: "nav.about.link" },
  { to: "/contact", label: "Contact", ocid: "nav.contact.link" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass" : "bg-transparent"}`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span
            className="text-3xl"
            style={{ filter: "drop-shadow(0 0 8px oklch(58% 0.22 250 / 0.8))" }}
          >
            ♞
          </span>
          <span
            className="font-display text-2xl tracking-widest"
            style={{ textShadow: "0 0 20px oklch(58% 0.22 250 / 0.5)" }}
          >
            KNIGHT
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                data-ocid={link.ocid}
                className={`font-heading font-semibold text-sm tracking-widest uppercase transition-all duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-200 ${
                  currentPath === link.to
                    ? "text-primary after:w-full"
                    : "text-muted-foreground hover:text-foreground after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/products"
          className="hidden md:flex btn-knight px-5 py-2 text-sm rounded"
        >
          Shop Now
        </Link>

        <button
          type="button"
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div
            className={`w-6 h-0.5 bg-current transition-all duration-200 mb-1.5 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <div
            className={`w-6 h-0.5 bg-current transition-all duration-200 mb-1.5 ${mobileOpen ? "opacity-0" : ""}`}
          />
          <div
            className={`w-6 h-0.5 bg-current transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-border/30 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  data-ocid={link.ocid}
                  className={`font-heading text-sm tracking-widest uppercase ${currentPath === link.to ? "text-primary" : "text-muted-foreground"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
