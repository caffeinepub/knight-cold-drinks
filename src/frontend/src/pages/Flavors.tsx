import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

const ALL_FLAVORS = [
  {
    id: 1,
    name: "Knight Volt",
    subtitle: "Electric Blue",
    type: "Energy",
    img: "/assets/generated/knight-volt.dim_400x500.png",
    color: "from-blue-950 to-blue-900/30",
    glowColor: "oklch(58% 0.22 250 / 0.5)",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    desc: "High-voltage surge of blue raspberry and citrus.",
    profile: ["Sweet", "Citrus", "Energizing"],
  },
  {
    id: 2,
    name: "Knight Frost",
    subtitle: "Arctic Mint",
    type: "Cold Brew",
    img: "/assets/generated/knight-frost.dim_400x500.png",
    color: "from-slate-950 to-cyan-900/20",
    glowColor: "oklch(80% 0.12 200 / 0.5)",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    desc: "Cold-brewed precision with an arctic mint finish.",
    profile: ["Cool", "Minty", "Refreshing"],
  },
  {
    id: 3,
    name: "Knight Dark",
    subtitle: "Dark Cola",
    type: "Cola",
    img: "/assets/generated/knight-dark.dim_400x500.png",
    color: "from-stone-950 to-stone-900/30",
    glowColor: "oklch(30% 0.01 0 / 0.8)",
    badgeColor: "bg-stone-500/20 text-stone-300 border-stone-500/30",
    desc: "The darkest cola ever formulated. Deep and complex.",
    profile: ["Bold", "Deep", "Complex"],
  },
  {
    id: 4,
    name: "Knight Shadow",
    subtitle: "Berry Blast",
    type: "Berry",
    img: "/assets/generated/knight-shadow.dim_400x500.png",
    color: "from-purple-950 to-purple-900/30",
    glowColor: "oklch(50% 0.22 300 / 0.6)",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    desc: "A shadowy blend of dark berries. Complex and mysterious.",
    profile: ["Sweet", "Dark", "Floral"],
  },
  {
    id: 5,
    name: "Knight Venom",
    subtitle: "Citrus Strike",
    type: "Citrus",
    img: "/assets/generated/knight-venom.dim_400x500.png",
    color: "from-lime-950 to-yellow-900/20",
    glowColor: "oklch(75% 0.2 130 / 0.5)",
    badgeColor: "bg-lime-500/20 text-lime-300 border-lime-500/30",
    desc: "Sharp, fast, and relentlessly refreshing citrus strike.",
    profile: ["Sharp", "Tart", "Citrus"],
  },
  {
    id: 6,
    name: "Knight Blaze",
    subtitle: "Cinnamon Fire",
    type: "Spicy",
    img: "/assets/generated/knight-blaze.dim_400x500.png",
    color: "from-red-950 to-orange-900/20",
    glowColor: "oklch(55% 0.22 40 / 0.6)",
    badgeColor: "bg-red-500/20 text-red-300 border-red-500/30",
    desc: "Liquid fire in a can. Cinnamon heat that builds.",
    profile: ["Hot", "Spicy", "Warming"],
  },
];

const FILTERS = [
  "All",
  "Energy",
  "Cola",
  "Berry",
  "Citrus",
  "Cold Brew",
  "Spicy",
];

export default function Flavors() {
  const [activeFilter, setActiveFilter] = useState("All");
  const revealRef = useReveal();
  const filtered =
    activeFilter === "All"
      ? ALL_FLAVORS
      : ALL_FLAVORS.filter((f) => f.type === activeFilter);

  return (
    <div className="page-enter" ref={revealRef}>
      <section
        className="relative pt-32 pb-20 px-6 text-center"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(20% 0.08 255 / 0.4) 0%, oklch(11% 0.02 255) 70%)",
        }}
      >
        <span className="font-heading text-xs tracking-[0.4em] uppercase text-primary mb-4 block animate-slide-up">
          ♞ Flavor Library
        </span>
        <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none animate-slide-up-delay-1">
          FLAVORS
        </h1>
        <p className="animate-slide-up-delay-2 text-muted-foreground mt-4 max-w-lg mx-auto">
          Every formula engineered to perfection. Find your weapon.
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      <section className="py-10 px-6 sticky top-16 z-30 glass border-b border-border/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {FILTERS.map((type) => (
              <button
                type="button"
                key={type}
                data-ocid="flavors.filter.tab"
                onClick={() => setActiveFilter(type)}
                className={`font-heading text-sm tracking-widest uppercase px-5 py-2 rounded transition-all duration-200 ${
                  activeFilter === type
                    ? "bg-primary text-primary-foreground"
                    : "glass-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div
              data-ocid="flavors.empty_state"
              className="text-center py-20 text-muted-foreground"
            >
              <span className="text-5xl mb-4 block">♞</span>
              <p className="font-heading text-xl tracking-widest">
                NO FLAVORS FOUND
              </p>
              <p className="text-sm mt-2">Try a different filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((flavor, i) => (
                <div
                  key={flavor.id}
                  data-ocid={`flavors.item.${i + 1}`}
                  className={`reveal reveal-delay-${(i % 3) + 1} product-card glass-card rounded overflow-hidden group`}
                >
                  <div
                    className={`bg-gradient-to-b ${flavor.color} relative overflow-hidden`}
                    style={{ height: "260px" }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 100%, ${flavor.glowColor}, transparent 70%)`,
                      }}
                    />
                    <img
                      src={flavor.img}
                      alt={flavor.name}
                      className="absolute inset-0 w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                      style={{
                        filter: `drop-shadow(0 0 20px ${flavor.glowColor})`,
                      }}
                    />
                    <Badge
                      className={`absolute top-4 right-4 text-xs font-heading tracking-wider ${flavor.badgeColor} border`}
                    >
                      {flavor.type}
                    </Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl">{flavor.name}</h3>
                    <p className="text-primary text-sm font-heading tracking-widest mb-2">
                      {flavor.subtitle}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {flavor.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {flavor.profile.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
