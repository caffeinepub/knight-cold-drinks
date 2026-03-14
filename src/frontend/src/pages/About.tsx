import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const VALUES = [
  {
    icon: "⚡",
    title: "BOLDNESS",
    desc: "We don't make drinks for the meek. Every formula is a declaration — bold, uncompromising, and unapologetically intense. We push every flavor to its absolute limit.",
  },
  {
    icon: "💧",
    title: "PURITY",
    desc: "Zero sugar. Zero artificial preservatives. No shortcuts. We source the finest natural ingredients and refuse to dilute our formulas with anything that doesn't serve a purpose.",
  },
  {
    icon: "🔬",
    title: "INNOVATION",
    desc: "We're obsessed with what's next. Our R&D team iterates relentlessly, testing hundreds of formulas for every one that reaches a can. Only the best earns the Knight name.",
  },
];

const CHESS_CELLS = [
  "cell-0",
  "cell-1",
  "cell-2",
  "cell-3",
  "cell-4",
  "cell-5",
  "cell-6",
  "cell-7",
  "cell-8",
  "cell-9",
  "cell-10",
  "cell-11",
  "cell-12",
  "cell-13",
  "cell-14",
  "cell-15",
];

export default function About() {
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
          ♞ Our Identity
        </span>
        <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none animate-slide-up-delay-1">
          OUR STORY
        </h1>
        <p className="animate-slide-up-delay-2 text-muted-foreground mt-4 max-w-lg mx-auto">
          Born from a refusal to accept mediocrity. Built for those who play to
          win.
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <div className="divider-blue mb-6" />
              <h2 className="font-display text-5xl md:text-6xl mb-8 leading-tight">
                BORN IN 2023.
                <br />
                <span className="text-gradient">BUILT TO LAST.</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Knight began with a single question: why do energy drinks all
                  taste the same? Two founders, a lab in Brooklyn, and an
                  obsession with flavor precision — that's where it started.
                </p>
                <p>
                  We spent 18 months developing our core formulas before a
                  single can left the building. We tested over 300 variations of
                  Knight Volt alone. When we finally released in Q1 2023, we
                  sold out in 72 hours.
                </p>
                <p>
                  Today, Knight is stocked in over 2,400 locations across North
                  America. But the obsession hasn't changed. We still taste
                  every batch. We still reject anything that doesn't meet our
                  standard.
                </p>
              </div>
            </div>
            <div className="reveal reveal-delay-2 flex justify-center">
              <div className="relative">
                <div
                  className="w-72 h-72 grid grid-cols-4 gap-0 rounded overflow-hidden"
                  style={{ boxShadow: "0 0 60px oklch(58% 0.22 250 / 0.3)" }}
                >
                  {CHESS_CELLS.map((id, i) => (
                    <div
                      key={id}
                      className="aspect-square"
                      style={{
                        background:
                          (Math.floor(i / 4) + i) % 2 === 0
                            ? "oklch(18% 0.04 255)"
                            : "oklch(13% 0.025 255)",
                      }}
                    />
                  ))}
                </div>
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ textShadow: "0 0 40px oklch(58% 0.22 250 / 0.8)" }}
                >
                  <span className="text-8xl">♞</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-24 px-6"
        style={{ background: "oklch(13% 0.025 255)" }}
      >
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="divider-blue mx-auto mb-6" />
          <h2 className="font-display text-4xl md:text-5xl mb-8">
            OUR MISSION
          </h2>
          <blockquote
            className="font-display text-3xl md:text-4xl leading-tight text-gradient"
            style={{ textShadow: "none" }}
          >
            “To craft cold drinks so precise, so bold, and so pure that every
            sip is an act of intent — not habit.”
          </blockquote>
          <p className="text-muted-foreground mt-8 max-w-lg mx-auto">
            We exist to disrupt the cold drink category. To prove that zero
            sugar can mean maximum flavor.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <div className="divider-blue mx-auto mb-6" />
            <h2 className="font-display text-5xl md:text-6xl">OUR VALUES</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((val, i) => (
              <div
                key={val.title}
                className={`reveal reveal-delay-${i + 1} glass-card rounded p-8`}
              >
                <div className="text-4xl mb-4">{val.icon}</div>
                <div className="divider-blue mb-4" />
                <h3 className="font-heading text-xl tracking-widest mb-3">
                  {val.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-24 px-6"
        style={{
          background:
            "linear-gradient(135deg, oklch(18% 0.06 255) 0%, oklch(13% 0.04 255) 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-3xl mx-auto mb-8">
            ♞
          </div>
          <blockquote className="font-display text-3xl md:text-4xl leading-tight mb-6">
            “I was tired of drinking things that tasted like compromise. So we
            built something that doesn't.”
          </blockquote>
          <p className="text-primary font-heading tracking-widest text-sm">
            — MARCUS KNIGHT, CO-FOUNDER &amp; CEO
          </p>
        </div>
      </section>

      <section className="py-20 px-6 text-center reveal">
        <h2 className="font-display text-4xl md:text-5xl mb-6">
          READY TO JOIN THE MOVEMENT?
        </h2>
        <Link
          to="/products"
          className="btn-knight px-10 py-4 text-base rounded gap-2"
        >
          SHOP THE LINEUP <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
