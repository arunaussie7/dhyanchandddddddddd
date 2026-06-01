import { Link } from "@tanstack/react-router";
import { ArrowRight, Home, Hammer, Palette, Trees } from "lucide-react";
import farmhouseImg from "@/assets/farmhouse-estate.jpg";
import { Eyebrow } from "@/components/Section";

const highlights = [
  {
    icon: Palette,
    title: "Design & planning",
    text: "Layouts, materials and estate views shaped around how you want to live on the land.",
  },
  {
    icon: Hammer,
    title: "Build & upgrade",
    text: "We transform an existing house or shell into a comfortable farmhouse ready for seasons on the estate.",
  },
  {
    icon: Trees,
    title: "Estate integration",
    text: "Pool decks, lawns, access roads and plantation surroundings planned as one cohesive stay experience.",
  },
];

type Props = {
  variant?: "home" | "services";
};

export function FarmhouseHighlight({ variant = "home" }: Props) {
  const isHome = variant === "home";

  return (
    <section
      id="farmhouse-design"
      className={
        isHome
          ? "relative overflow-hidden"
          : "section-band section-dark overflow-hidden"
      }
    >
      <div
        className={
          isHome
            ? "mx-auto max-w-7xl px-6 py-20 lg:py-24"
            : "mx-auto max-w-7xl px-6 py-24 lg:py-32"
        }
      >
        <div
          className={`reveal overflow-hidden rounded-[2rem] border-2 border-gold/50 shadow-[var(--shadow-gold)] ${
            isHome ? "gradient-forest" : "premium-dark-card bg-[oklch(0.2_0.025_150)]"
          }`}
        >
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-full overflow-hidden">
              <img
                src={farmhouseImg}
                alt="Farmhouse with pool and lawn on a managed agricultural estate"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                width={1024}
                height={760}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.18_0.02_150/0.75)] via-transparent to-[oklch(0.18_0.02_150/0.2)] lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[oklch(0.18_0.02_150/0.55)]" />
              <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-[10px] font-medium tracking-[0.22em] uppercase text-[oklch(0.18_0.02_150)]">
                <Home className="h-3.5 w-3.5" />
                Specialist add-on
              </div>
            </div>

            <div className={`flex flex-col justify-center p-8 sm:p-10 lg:p-12 ${isHome ? "text-primary-foreground" : "text-cream"}`}>
              <Eyebrow>
                <span className={isHome ? "text-gold" : "text-gold"}>Farmhouse design & build</span>
              </Eyebrow>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] text-balance">
                We will build you a farmhouse to stay in this beautiful estate.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-pretty opacity-90">
                Already have a house on your land? We help you redesign and build it into a proper
                farmhouse — warm living spaces, outdoor decks, pool and lawn areas, and finishes
                that match your plantation so you can stay comfortably while your estate is managed.
              </p>
              <p className="mt-3 text-sm leading-relaxed opacity-75 italic">
                A valued part of our estate services — alongside plantation management, not a standalone business line.
              </p>

              <ul className="mt-8 space-y-4">
                {highlights.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed opacity-80">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/agricultural-inquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-foreground hover:bg-gold transition-colors"
                >
                  Plan your farmhouse <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  hash="farmhouse-design"
                  className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-medium transition-colors ${
                    isHome
                      ? "border-cream/30 text-cream hover:bg-cream/10"
                      : "border-cream/25 text-cream hover:bg-white/10"
                  }`}
                >
                  View on services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
