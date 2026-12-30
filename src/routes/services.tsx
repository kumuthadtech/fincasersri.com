import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, PiggyBank, Briefcase, Layers, Compass, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import invHero from "@/assets/inv-hero.jpg";
import invMutualFunds from "@/assets/inv-mutual-funds.jpg";
import invPms from "@/assets/inv-pms.jpg";
import invAif from "@/assets/inv-aif.jpg";
import invRisk from "@/assets/inv-risk.jpg";
import invPlanning from "@/assets/inv-planning.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Investments — FINCASER SRI" },
      { name: "description", content: "AMFI registered mutual fund distribution, PMS, AIF, risk mitigation and complete financial planning — personalized to you." },
      { property: "og:title", content: "Investments — FINCASER SRI" },
      { property: "og:description", content: "Pillars of a complete AMFI registered mutual fund distributions." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: PiggyBank,
    image: invMutualFunds,
    title: "Mutual Funds (Regular)",
    tag: "AMFI Registered Mutual Fund Distribution",
    highlight: true,
    desc: "AMFI registered mutual fund distribution for long-term investing through SIPs and goal-based portfolios.",
    bullets: ["AMFI registered distributor", "SIP & lumpsum", "Goal-based investing", "Long-term focus"],
  },
  {
    icon: Briefcase,
    image: invPms,
    title: "Portfolio Management Services",
    desc: "Premium discretionary strategies for high-net-worth investors.",
    bullets: ["Curated strategies", "HNI focus", "Active management"],
  },
  {
    icon: Layers,
    image: invAif,
    title: "Alternative Investment Funds",
    desc: "Advanced wealth building beyond traditional asset classes.",
    bullets: ["Diversification", "Sophisticated strategies", "Wealth preservation"],
  },
  {
    icon: Shield,
    image: invRisk,
    title: "Risk Mitigation",
    desc: "Term life insurance and health insurance — chosen for your family, not for a quota.",
    bullets: ["Term life insurance", "Health insurance", "Side-by-side comparison", "Question-based plan finder"],
  },
  {
    icon: Compass,
    image: invPlanning,
    title: "Complete Financial Planning",
    desc: "Bring it all together — retirement, taxes, and life goals on one map.",
    bullets: ["Retirement planning", "Tax planning", "Goal-based planning"],
  },
];

function ServicesPage() {
  return (
    <SiteLayout>
      {/* Rich hero with image */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-soft/70 via-background to-gold/15" />
        <div className="absolute -z-10 -top-20 -left-20 h-[420px] w-[420px] rounded-full bg-gold/25 blur-3xl" />
        <div className="absolute -z-10 -bottom-24 -right-20 h-[460px] w-[460px] rounded-full bg-primary/20 blur-3xl" />
        <div className="container-x grid md:grid-cols-12 gap-10 items-center pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/30 px-3 py-1 text-xs font-semibold text-gold-foreground">
              <Sparkles className="h-3.5 w-3.5" /> Investments · Royal Emerald Standard
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05] text-foreground">
              Pillars of a <br />
              <span className="text-gold-gradient">complete financial life.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              From AMFI registered mutual fund distribution to advanced wealth strategies — every investment is shaped around you, your family and your goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 transition">
                Find your ideal plan <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#pillars" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/40 transition">
                Explore the pillars
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["AMFI registered", "25 years experience", "CFP-led distribution services"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-6">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/30 via-gold/30 to-primary-soft blur-2xl" />
              <div className="card-soft overflow-hidden p-0 ring-1 ring-gold/40">
                <img src={invHero} alt="Royal emerald investment growth" width={1920} height={896} className="h-auto w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shloka */}
      <section className="pt-2 md:pt-6">
        <div className="container-x">
          <div className="shloka-card text-center">
            <p className="eyebrow mb-4" style={{ color: "var(--color-gold)" }}>Bhagavad Gita · 2.47</p>
            <p className="font-display text-xl md:text-3xl leading-snug text-gold-gradient whitespace-pre-line">
              {"“You have a right to perform your prescribed duties,\nbut you are not entitled to the fruits of your actions.”"}
            </p>
          </div>
        </div>
      </section>

      {/* Pillars grid */}
      <section id="pillars" className="section">
        <div className="container-x">
          <div className="max-w-2xl mb-10">
            <div className="eyebrow mb-3">The pillars</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Investments, designed around you.</h2>
          </div>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc, bullets, tag, highlight, image }) => (
              <article
                key={title}
                className={`group relative card-soft overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-elevated ${
                  highlight ? "ring-2 ring-gold/60 shadow-elevated" : "ring-1 ring-border"
                }`}
              >
                {/* Image header */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={image}
                    alt={title}
                    width={1280}
                    height={896}
                    loading="lazy"
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background/95 text-primary shadow-md ring-1 ring-gold/40">
                    <Icon className="h-5 w-5" />
                  </span>
                  {tag && (
                    <span className="absolute top-3 right-3 text-[11px] font-bold uppercase tracking-wider text-gold-foreground bg-gold/90 px-2.5 py-1 rounded-md shadow">
                      {tag}
                    </span>
                  )}
                  {highlight && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary-foreground bg-primary/90 px-2.5 py-1 rounded-md backdrop-blur-sm">
                      <Sparkles className="h-3 w-3 text-gold" /> Featured
                    </span>
                  )}
                </div>

                <div className={`p-6 ${highlight ? "bg-gradient-to-br from-gold/10 via-background to-primary-soft/40" : ""}`}>
                  <h3 className="text-xl font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                  <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                    {bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-br from-primary to-gold shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="rounded-2xl bg-gradient-to-br from-primary via-[oklch(0.36_0.12_158)] to-[oklch(0.32_0.09_160)] p-10 md:p-14 text-primary-foreground shadow-elevated relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
                Ready to put your money to work — the right way?
              </h2>
              <p className="mt-3 max-w-xl opacity-90">
                A no-pressure conversation. We'll listen first, then build the plan around you.
              </p>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-gold-foreground shadow-md hover:opacity-90 transition">
                Talk to a Distributor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
