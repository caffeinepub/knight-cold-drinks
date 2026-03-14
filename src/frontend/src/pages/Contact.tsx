import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";
import { useReveal } from "../hooks/useReveal";

type FormState = "idle" | "loading" | "success" | "error";
interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(name: string, email: string, message: string): Errors {
  const errors: Errors = {};
  if (!name.trim() || name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";
  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter a valid email address.";
  if (!message.trim() || message.trim().length < 10)
    errors.message = "Message must be at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formState, setFormState] = useState<FormState>("idle");
  const revealRef = useReveal();
  const { actor } = useActor();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(name, email, message);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    if (!actor) {
      setFormState("error");
      return;
    }
    setFormState("loading");
    try {
      await actor.submitContact(name.trim(), email.trim(), message.trim());
      setFormState("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (_err) {
      setFormState("error");
    }
  }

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
          ♞ Connect With Us
        </span>
        <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none animate-slide-up-delay-1">
          GET IN TOUCH
        </h1>
        <p className="animate-slide-up-delay-2 text-muted-foreground mt-4 max-w-lg mx-auto">
          Questions, partnerships, press inquiries — we want to hear from you.
        </p>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="reveal">
            <div className="divider-blue mb-6" />
            <h2 className="font-display text-4xl md:text-5xl mb-6">
              LET'S TALK
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Whether you're a retailer interested in stocking Knight, a
              journalist covering the premium drinks space, or just a fan who
              wants to talk shop — drop us a line.
            </p>
            <div className="space-y-6">
              {[
                { label: "Email", val: "hello@knightdrinks.com" },
                { label: "Phone", val: "+1 (800) 555-KNIGHT" },
                {
                  label: "Address",
                  val: "100 Knight Plaza, New York, NY 10001",
                },
                { label: "Hours", val: "Mon–Fri: 9am–6pm EST" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-px self-stretch bg-primary/30 flex-shrink-0" />
                  <div>
                    <p className="font-heading text-xs tracking-widest uppercase text-primary mb-1">
                      {item.label}
                    </p>
                    <p className="text-foreground text-sm">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            {formState === "success" ? (
              <div
                data-ocid="contact.success_state"
                className="glass-card rounded p-10 text-center"
              >
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                <h3 className="font-display text-3xl mb-3">MESSAGE SENT</h3>
                <p className="text-muted-foreground mb-6">
                  We've received your message and will get back to you within 24
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => setFormState("idle")}
                  className="btn-knight px-8 py-3 rounded"
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded p-8 space-y-6"
                noValidate
              >
                {formState === "error" && (
                  <div
                    data-ocid="contact.error_state"
                    className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded p-4 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                    <span>Something went wrong. Please try again.</span>
                  </div>
                )}
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-name"
                    className="font-heading text-xs tracking-widest uppercase text-muted-foreground"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.name.input"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Marcus Knight"
                    className="bg-secondary/50 border-border/40 focus:border-primary h-12 text-base"
                    autoComplete="name"
                  />
                  {errors.name && (
                    <p className="text-destructive text-xs">{errors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-email"
                    className="font-heading text-xs tracking-widest uppercase text-muted-foreground"
                  >
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-email"
                    type="email"
                    data-ocid="contact.email.input"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="bg-secondary/50 border-border/40 focus:border-primary h-12 text-base"
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs">{errors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="contact-message"
                    className="font-heading text-xs tracking-widest uppercase text-muted-foreground"
                  >
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    data-ocid="contact.message.textarea"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="Tell us what's on your mind..."
                    rows={5}
                    className="bg-secondary/50 border-border/40 focus:border-primary text-base resize-none"
                  />
                  {errors.message && (
                    <p className="text-destructive text-xs">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  disabled={formState === "loading"}
                  className="btn-knight w-full py-4 rounded gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formState === "loading" ? (
                    <>
                      <Loader2
                        data-ocid="contact.loading_state"
                        className="w-4 h-4 animate-spin"
                      />
                      SENDING...
                    </>
                  ) : (
                    "SEND MESSAGE"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
