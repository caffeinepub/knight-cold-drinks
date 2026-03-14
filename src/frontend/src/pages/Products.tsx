import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Droplets, Leaf, X, Zap } from "lucide-react";
import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

interface Product {
  id: number;
  name: string;
  subtitle: string;
  type: string;
  img: string;
  color: string;
  glowColor: string;
  badgeColor: string;
  desc: string;
  longDesc: string;
  caffeine: string;
  size: string;
  sugar: string;
  ingredients: string[];
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Knight Volt",
    subtitle: "Electric Blue",
    type: "Energy",
    img: "/assets/generated/knight-volt.dim_400x500.png",
    color: "from-blue-950 to-blue-900/30",
    glowColor: "oklch(58% 0.22 250 / 0.6)",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    desc: "A high-voltage surge of blue raspberry and citrus, engineered to electrify your focus.",
    longDesc:
      "Knight Volt is the flagship energy formula. Fusing electric blue raspberry with sharp citrus notes, it delivers an immediate sensory charge followed by sustained focus. No crash. No compromise. Just pure, controlled voltage.",
    caffeine: "80mg",
    size: "355ml",
    sugar: "0g",
    ingredients: [
      "Carbonated Water",
      "Natural Flavors",
      "Citric Acid",
      "Caffeine (80mg)",
      "B-Vitamins",
      "L-Theanine",
      "Electrolytes",
    ],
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
    desc: "Cold-brewed precision with an arctic mint finish. Clarity in every drop.",
    longDesc:
      "Knight Frost is cold-brew at its most refined. Slowly brewed for 18 hours at near-freezing temperatures, then infused with pure arctic mint extract. The result is unmatched clarity — clean, cool, and intensely refreshing.",
    caffeine: "80mg",
    size: "355ml",
    sugar: "0g",
    ingredients: [
      "Cold-Brewed Water",
      "Natural Mint Extract",
      "Citric Acid",
      "Caffeine (80mg)",
      "Magnesium",
      "Zinc",
    ],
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
    desc: "The darkest cola ever formulated. Deep, complex, unapologetically bold.",
    longDesc:
      "Knight Dark redefines cola. We spent two years perfecting the formula — 23 natural botanicals, roasted vanilla extract, and deep caramel notes, all without a single gram of sugar. It's not just a cola. It's a statement.",
    caffeine: "80mg",
    size: "355ml",
    sugar: "0g",
    ingredients: [
      "Carbonated Water",
      "Caramel Color",
      "Natural Cola Flavor",
      "Vanilla Extract",
      "23 Botanical Extracts",
      "Caffeine (80mg)",
      "Phosphoric Acid",
    ],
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
    desc: "A shadowy blend of dark berries. Complex, mysterious, dangerously good.",
    longDesc:
      "Knight Shadow blends blackberry, dark cherry, and açaí into something genuinely addictive. The layered berry profile evolves from fruity to tart to deep, finishing with subtle floral notes.",
    caffeine: "80mg",
    size: "355ml",
    sugar: "0g",
    ingredients: [
      "Carbonated Water",
      "Blackberry Extract",
      "Dark Cherry Concentrate",
      "Açaí Berry Extract",
      "Citric Acid",
      "Caffeine (80mg)",
      "Antioxidants",
    ],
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
    desc: "A venomous citrus strike. Sharp, fast, and relentlessly refreshing.",
    longDesc:
      "Knight Venom hits first and hits hard. A precision-blended strike of Meyer lemon, blood orange, and green lime zest. Aggressively carbonated for maximum impact. The citrus that punches back.",
    caffeine: "80mg",
    size: "355ml",
    sugar: "0g",
    ingredients: [
      "Carbonated Water",
      "Meyer Lemon Extract",
      "Blood Orange Concentrate",
      "Lime Zest Extract",
      "Citric Acid",
      "Caffeine (80mg)",
      "Vitamin C",
    ],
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
    desc: "Liquid fire in a can. Cinnamon heat that builds with every sip.",
    longDesc:
      "Knight Blaze is not for the faint of heart. Ceylon cinnamon extract, capsaicin-infused spice blend, and warming ginger combine for a heat that builds gradually, peaks intensely, then lingers.",
    caffeine: "80mg",
    size: "355ml",
    sugar: "0g",
    ingredients: [
      "Carbonated Water",
      "Ceylon Cinnamon Extract",
      "Capsaicin Infusion",
      "Ginger Root Extract",
      "Natural Spice Blend",
      "Caffeine (80mg)",
      "Citric Acid",
    ],
  },
];

export default function Products() {
  const [selected, setSelected] = useState<Product | null>(null);
  const revealRef = useReveal();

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
          ♞ The Collection
        </span>
        <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none animate-slide-up-delay-1">
          OUR LINEUP
        </h1>
        <p className="animate-slide-up-delay-2 text-muted-foreground mt-4 max-w-lg mx-auto">
          Six distinct formulas. Each one engineered to dominate its category.
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product, i) => (
              <article
                key={product.id}
                data-ocid={`products.item.${product.id}`}
                className={`reveal reveal-delay-${(i % 3) + 1} product-card glass-card rounded overflow-hidden group`}
              >
                <div
                  className={`bg-gradient-to-b ${product.color} relative overflow-hidden`}
                  style={{ height: "280px" }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 50% 100%, ${product.glowColor}, transparent 70%)`,
                    }}
                  />
                  <img
                    src={product.img}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                    style={{
                      filter: `drop-shadow(0 0 20px ${product.glowColor})`,
                    }}
                  />
                  <Badge
                    className={`absolute top-4 right-4 text-xs font-heading tracking-wider ${product.badgeColor} border`}
                  >
                    {product.type}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl">{product.name}</h3>
                  <p className="text-primary text-sm font-heading tracking-widest mb-3">
                    {product.subtitle}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {product.desc}
                  </p>
                  <button
                    type="button"
                    data-ocid={`products.view_button.${product.id}`}
                    onClick={() => setSelected(product)}
                    className="btn-knight-outline w-full py-2.5 text-sm rounded"
                  >
                    VIEW DETAILS
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent
          data-ocid="products.dialog"
          className="max-w-2xl border-border/40 p-0 overflow-hidden bg-card"
        >
          {selected && (
            <>
              <div
                className={`bg-gradient-to-b ${selected.color} flex justify-center items-center py-12 relative`}
              >
                <img
                  src={selected.img}
                  alt={selected.name}
                  className="h-56 object-contain"
                  style={{
                    filter: `drop-shadow(0 0 30px ${selected.glowColor})`,
                  }}
                />
                <Badge
                  className={`absolute top-4 left-4 font-heading tracking-wider ${selected.badgeColor} border`}
                >
                  {selected.type}
                </Badge>
              </div>
              <div className="p-8">
                <DialogHeader>
                  <DialogTitle className="font-display text-3xl">
                    {selected.name}
                  </DialogTitle>
                  <p className="text-primary font-heading tracking-widest text-sm">
                    {selected.subtitle}
                  </p>
                </DialogHeader>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {selected.longDesc}
                </p>
                <div className="grid grid-cols-3 gap-4 mt-6 py-6 border-t border-b border-border/30">
                  {[
                    {
                      icon: <Zap className="w-4 h-4" />,
                      label: "Caffeine",
                      val: selected.caffeine,
                    },
                    {
                      icon: <Droplets className="w-4 h-4" />,
                      label: "Size",
                      val: selected.size,
                    },
                    {
                      icon: <Leaf className="w-4 h-4" />,
                      label: "Sugar",
                      val: selected.sugar,
                    },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-primary flex justify-center mb-1">
                        {s.icon}
                      </div>
                      <div className="font-display text-xl">{s.val}</div>
                      <div className="text-xs text-muted-foreground tracking-widest uppercase">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <h4 className="font-heading text-sm tracking-widest uppercase text-muted-foreground mb-3">
                    Ingredients
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  data-ocid="products.close_button"
                  onClick={() => setSelected(null)}
                  className="btn-knight w-full mt-6 py-3 rounded gap-2"
                >
                  <X className="w-4 h-4" /> CLOSE
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
