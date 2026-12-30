import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, TrendingUp, LineChart, Compass, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import investmentsHero from "@/assets/investments-hero.jpg";
import mutualFundsImg from "@/assets/mutual-funds.jpg";
import wealthPlanningImg from "@/assets/wealth-planning.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FINCASER SRI — Your Money. Designed Around You." },
      { name: "description", content: "An AMFI registered mutual fund distributions offering term life and health insurance, mutual funds, PMS, AIF and complete financial planning." },
      { property: "og:title", content: "FINCASER SRI — Your Money. Designed Around You." },
      { property: "og:description", content: "A trusted AMFI registered mutual fund distributions in Chennai." },
    ],
  }),
  component: Home,
});

const services = [
  { icon: Shield, title: "Protect", desc: "Term life and health insurance plans.", tint: "from-primary-soft to-background" },
  { icon: TrendingUp, title: "Invest", desc: "Mutual funds for long-term goals.", tint: "from-gold/30 to-background" },
  { icon: LineChart, title: "Grow", desc: "Mutual funds, PMS and AIF for serious wealth creation.", tint: "from-primary-soft to-gold/20" },
  { icon: Compass, title: "Plan", desc: "Retirement, tax and goal-based planning.", tint: "from-gold/20 to-primary-soft/60" },
];

const steps = [
  { n: "01", title: "Understand You", desc: "We start with your goals, income and risk profile — not a product pitch." },
  { n: "02", title: "Customize Your Plan", desc: "A personalized blueprint across protection, investments and planning." },
  { n: "03", title: "Grow & Track", desc: "Ongoing reviews so your plan keeps pace with your life." },
];

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-soft/70 via-background to-background" />
        <div className="absolute -z-10 right-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-gold/20 blur-3xl" />
        <div className="container-x pt-20 pb-24 md:pt-28 md:pb-32 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <div className="eyebrow mb-5">AMFI Registered Mutual Fund Distributions Firm</div>
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] text-foreground">
              Your Financial Life,<br />
              <span className="text-primary">Designed Around You.</span>
            </h1>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-primary">
              AMFI Registered MF Distributions
            </p>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Insurance, investments and planning — all tailored to your needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md hover:opacity-90 transition">
                Start Your Financial Plan <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/40 transition">
                Explore Investments
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              {["25 years of experience", "Clear, jargon-free distribution services"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 via-gold/20 to-primary-soft blur-2xl" />
              <div className="card-soft overflow-hidden p-0">
                <img
                  src={investmentsHero}
                  alt="Emerald and gold financial growth illustration"
                  width={1280}
                  height={896}
                  className="h-auto w-full object-cover"
                />
                <div className="p-6 bg-gradient-to-r from-primary-soft/60 to-gold/20">
                  <p className="eyebrow mb-1">Your plan, on one page</p>
                  <p className="text-sm text-muted-foreground">Protection · Investments · Goals — built around you.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section">
        <div className="container-x">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3">What we do</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Four pillars of a complete financial life</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, desc, tint }) => (
              <div key={title} className={`card-soft p-6 bg-gradient-to-br ${tint}`}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-muted/40 border-y border-border">
        <div className="container-x">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3">How it works</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Three calm steps to clarity</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="card-soft p-7">
                <span className="text-sm font-semibold text-gold-foreground bg-gold/40 px-2.5 py-1 rounded-md">{s.n}</span>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual showcase */}
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl shadow-elevated">
            <img
              src={mutualFundsImg}
              alt="Mutual fund growth — emerald sapling rising from gold coins"
              width={1024}
              height={768}
              loading="lazy"
              className="h-72 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            <div className="absolute bottom-0 p-6 text-primary-foreground">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">AMFI Registered Mutual Fund Distribution</p>
              <h3 className="mt-2 text-2xl font-bold">Mutual Funds that grow with you</h3>
              <p className="mt-1 text-sm opacity-90">SIPs, lumpsum and goal-based portfolios.</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl shadow-elevated">
            <img
              src={wealthPlanningImg}
              alt="Wealth protection shield with growing chart"
              width={1024}
              height={768}
              loading="lazy"
              className="h-72 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.32_0.09_160)]/85 via-primary/20 to-transparent" />
            <div className="absolute bottom-0 p-6 text-primary-foreground">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Risk Mitigation</p>
              <h3 className="mt-2 text-2xl font-bold">Protect what matters</h3>
              <p className="mt-1 text-sm opacity-90">Term life & health insurance, chosen for your family.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy — Sahadeva */}
      <section className="section bg-gradient-to-br from-primary-soft/60 via-background to-gold/15 border-y border-border">
        <div className="container-x grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-4">
            <div className="eyebrow mb-3">Our Philosophy</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Truth above <span className="text-primary">transaction.</span>
            </h2>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/30 px-3 py-1 text-xs font-semibold text-gold-foreground">
              Inspired by Sahadeva
            </div>
          </div>
          <div className="md:col-span-8">
            <figure className="relative card-soft p-8 md:p-10">
              <span className="absolute -top-4 left-6 font-display text-6xl leading-none text-primary/30 select-none">“</span>
              <blockquote className="space-y-5 text-foreground/90">
                <p className="italic text-base md:text-lg leading-relaxed">
                  In the epic Mahabharata, Sahadeva was known not just for his wisdom, but for his
                  unwavering dharma. It is said that even if an adversary sought his
                  counsel, he would offer the truth without hesitation — because for him,
                  knowledge was not a weapon to be withheld, but a responsibility to be upheld.
                </p>
                <p className="text-base md:text-lg leading-relaxed">
                  At <span className="font-semibold text-primary">FINCASER SRI</span>, this
                  principle quietly guides our work. We believe that financial clarity
                  should never be conditional, and that the right guidance must remain
                  honest, unbiased, and accessible — regardless of circumstance. In every
                  interaction, we strive to uphold this discipline:{" "}
                  <span className="font-semibold">to serve with integrity, to advise with
                  transparency, and to place truth above transaction.</span>
                </p>
              </blockquote>
              <div className="mt-6 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            </figure>
          </div>
        </div>
      </section>

      {/* Sanskrit shloka */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="shloka-card text-center">
            <p className="eyebrow mb-4" style={{ color: "var(--color-gold)" }}>Bhagavad Gita · 2.50</p>
            <p className="font-display text-2xl md:text-4xl leading-tight text-gold-gradient">
              “Treat pleasure and pain, gain and loss, victory and defeat alike.”
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="eyebrow mb-3">Why FINCASER SRI</div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Quiet confidence. Built on experience.
            </h2>
            <p className="mt-5 text-muted-foreground">
              FINCASER SRI is led by A. Govind, CFP — a professionally run AMFI registered
              mutual fund distributions and financial product distributions, with
              25 years serving families through mutual funds and complete financial
              planning. Every plan is built around the person, not the product.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: "25", v: "Years of experience" },
              { k: "100%", v: "Personalized plans" },
              { k: "6", v: "Service categories" },
              { k: "1:1", v: "Distributor relationship" },
            ].map((s) => (
              <div key={s.v} className="card-soft p-6">
                <p className="text-3xl font-bold text-primary">{s.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.32_0.09_160)] p-10 md:p-14 text-primary-foreground shadow-elevated">
            <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
              Ready to design your financial life?
            </h2>
            <p className="mt-3 max-w-xl opacity-90">
              Book a no-pressure conversation. We'll listen first, then build a plan around you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-primary hover:opacity-90 transition">
                Talk to a Distributor
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition">
                Get Started Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
