import { Link } from "@tanstack/react-router";
import { SiInstagram, SiTiktok, SiX, SiYoutube } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="border-t border-border/30 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-3xl"
                style={{
                  filter: "drop-shadow(0 0 8px oklch(58% 0.22 250 / 0.8))",
                }}
              >
                ♞
              </span>
              <span className="font-display text-2xl tracking-widest">
                KNIGHT
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Premium cold drinks engineered for those who refuse to settle.
              Conquer your thirst.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { href: "https://x.com", icon: <SiX size={18} /> },
                {
                  href: "https://instagram.com",
                  icon: <SiInstagram size={18} />,
                },
                { href: "https://youtube.com", icon: <SiYoutube size={18} /> },
                { href: "https://tiktok.com", icon: <SiTiktok size={18} /> },
              ].map(({ href, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-widest uppercase text-foreground mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {[
                ["/", "Home"],
                ["/products", "Products"],
                ["/flavors", "Flavors"],
                ["/about", "About"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to as string}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm tracking-widest uppercase text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hello@knightdrinks.com</li>
              <li>+1 (800) 555-KNIGHT</li>
              <li>New York, NY 10001</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {year} Knight Cold Drinks. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with ❤ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
