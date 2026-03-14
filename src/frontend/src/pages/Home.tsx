import { Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Star, Zap } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const FEATURED = [
  {
    name: "Knight Volt",
    flavor: "Electric Blue Energy",
    img: "/assets/generated/knight-volt.dim_400x500.png",
    color: "from-blue-950 to-blue-900/30",
    glow: "oklch(58% 0.22 250 / 0.5)",
  },
  {
    name: "Knight Dark",
    flavor: "Dark Cola",
    img: "/assets/generated/knight-dark.dim_400x500.png",
    color: "from-stone-950 to-stone-900/30",
    glow: "oklch(30% 0.01 0 / 0.8)",
  },
  {
    name: "Knight Blaze",
    flavor: "Cinnamon Fire",
    img: "/assets/generated/knight-blaze.dim_400x500.png",
    color: "from-red-950 to-orange-900/20",
    glow: "oklch(55% 0.22 40 / 0.5)",
  },
];

const FEATURES = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: "ENGINEERED QUALITY",
    desc: "Every Knight drink is crafted with precision — zero compromises, zero sugar, maximum impact.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "UNMATCHED BOLDNESS",
    desc: "Flavors so intense they demand your full attention. Not for the timid. Made for the relentless.",
  },
  {
    icon: <Star className="w-8 h-8" />,
    title: "CONSTANT INNOVATION",
    desc: "We never stop pushing the envelope. Each new variant is a statement — Knight stays ahead.",
  },
];

export default function Home() {
  const revealRef = useReveal();
  return (
    <div className="page-enter" ref={revealRef}>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 40%, oklch(20% 0.08 255 / 0.5) 0%, oklch(11% 0.02 255) 70%)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(oklch(58% 0.22 250 / 0.05) 1px, transparent 1px), linear-gradient(90deg, oklch(58% 0.22 250 / 0.05) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
          <div
            className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(58% 0.22 250 / 0.12) 0%, transparent 70%)",
              transform: "translate(20%, -20%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="animate-slide-up">
              <span className="font-heading text-xs tracking-[0.4em] uppercase text-primary mb-4 block">
                ♞ Premium Cold Drinks
              </span>
              <h1
                className="font-display text-[clamp(4rem,10vw,8rem)] leading-none mb-6"
                style={{ textShadow: "0 0 60px oklch(58% 0.22 250 / 0.3)" }}
              >
                CONQUER
                <br />
                <span className="text-gradient">YOUR</span>
                <br />
                THIRST
              </h1>
            </div>
            <p className="animate-slide-up-delay-1 text-lg text-muted-foreground mb-8 max-w-md leading-relaxed">
              Premium cold drinks engineered for the bold. Zero sugar. Maximum
              intensity. Built for those who refuse to settle.
            </p>
            <div className="animate-slide-up-delay-2 flex flex-wrap gap-4">
              <Link
                to="/products"
                data-ocid="hero.primary_button"
                className="btn-knight px-8 py-4 text-base rounded gap-2"
              >
                EXPLORE THE LINEUP <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/flavors"
                className="btn-knight-outline px-8 py-4 text-base rounded"
              >
                ALL FLAVORS
              </Link>
            </div>
            <div className="animate-slide-up-delay-3 flex gap-10 mt-12 pt-8 border-t border-border/30">
              {[
                { val: "6", label: "Flavors" },
                { val: "0g", label: "Sugar" },
                { val: "80mg", label: "Caffeine" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl text-primary">
                    {s.val}
                  </div>
                  <div className="text-xs text-muted-foreground tracking-widest uppercase">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div
              className="animate-float"
              style={{
                filter: "drop-shadow(0 0 40px oklch(58% 0.22 250 / 0.5))",
              }}
            >
              <img
                src="/assets/generated/knight-hero-can.dim_800x1000.png"
                alt="Knight Cold Drinks"
                className="w-full max-w-[400px] lg:max-w-[500px] object-contain animate-fade-in"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-fade-in">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </section>

      {/* Features */}
      <section
        className="py-24 px-6"
        style={{ background: "oklch(13% 0.025 255)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <div className="divider-blue mx-auto mb-6" />
            <h2 className="font-display text-5xl md:text-6xl">WHY KNIGHT</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feat, i) => (
              <div
                key={feat.title}
                className={`reveal reveal-delay-${i + 1} glass-card rounded p-8 text-center`}
              >
                <div className="text-primary mb-4 flex justify-center">
                  {feat.icon}
                </div>
                <div className="divider-blue mx-auto mb-4" />
                <h3 className="font-heading text-xl tracking-widest mb-3">
                  {feat.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12 reveal">
            <div>
              <div className="divider-blue mb-4" />
              <h2 className="font-display text-5xl md:text-6xl">FEATURED</h2>
            </div>
            <Link
              to="/products"
              className="text-primary text-sm font-heading tracking-widest uppercase hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED.map((p, i) => (
              <div
                key={p.name}
                className={`reveal reveal-delay-${i + 1} product-card glass-card rounded overflow-hidden group cursor-pointer`}
              >
                <div
                  className={`bg-gradient-to-b ${p.color} flex justify-center items-center`}
                  style={{ height: "280px" }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-56 object-contain transition-transform duration-500 group-hover:scale-110"
                    style={{ filter: `drop-shadow(0 0 20px ${p.glow})` }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl mb-1">{p.name}</h3>
                  <p className="text-muted-foreground text-sm">{p.flavor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(18% 0.06 255) 0%, oklch(13% 0.04 255) 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, oklch(58% 0.22 250 / 0.1) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-3xl mx-auto text-center relative z-10 reveal">
          <span
            className="text-5xl mb-6 block"
            style={{
              filter: "drop-shadow(0 0 20px oklch(58% 0.22 250 / 0.8))",
            }}
          >
            ♞
          </span>
          <h2 className="font-display text-5xl md:text-7xl mb-6">
            READY TO<span className="text-gradient"> CONQUER?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Six bold flavors. Zero compromises. Pick your weapon.
          </p>
          <Link
            to="/flavors"
            className="btn-knight px-10 py-4 text-base rounded gap-2"
          >
            EXPLORE FLAVORS <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
