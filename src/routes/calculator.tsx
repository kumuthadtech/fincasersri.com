import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calculator, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "SIP Calculator — FINCASER SRI" },
      { name: "description", content: "Plan your wealth journey with our SIP calculator. Estimate future value of your monthly investments instantly." },
      { property: "og:title", content: "SIP Calculator — FINCASER SRI" },
      { property: "og:description", content: "Estimate the future value of your SIP investments." },
    ],
  }),
  component: CalculatorPage,
});

function formatINR(n: number) {
  if (!isFinite(n)) return "₹0";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(n));
}

function CalculatorPage() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);

  const { future, invested, gains } = useMemo(() => {
    const n = years * 12;
    const i = rate / 100 / 12;
    const fv = i === 0 ? monthly * n : monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const inv = monthly * n;
    return { future: fv, invested: inv, gains: fv - inv };
  }, [monthly, years, rate]);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-soft/70 via-background to-gold/15" />
        <div className="absolute -z-10 -top-20 -left-20 h-[420px] w-[420px] rounded-full bg-gold/25 blur-3xl" />
        <div className="absolute -z-10 -bottom-24 -right-20 h-[460px] w-[460px] rounded-full bg-primary/20 blur-3xl" />
        <div className="container-x pt-16 pb-10 md:pt-24 md:pb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold/30 px-3 py-1 text-xs font-semibold text-gold-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Plan smarter · Invest disciplined
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05] text-foreground">
            SIP <span className="text-gold-gradient">Calculator</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            See how a disciplined monthly SIP can compound into long-term wealth. Adjust the inputs to model your own plan.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x grid gap-8 lg:grid-cols-5">
          {/* Inputs */}
          <div className="lg:col-span-3 card-soft p-6 md:p-8 ring-1 ring-gold/40">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Calculator className="h-5 w-5" />
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">Your monthly plan</h2>
            </div>

            <Field
              label="Monthly investment"
              value={`₹${monthly.toLocaleString("en-IN")}`}
              min={500}
              max={200000}
              step={500}
              v={monthly}
              onChange={setMonthly}
            />
            <Field
              label="Investment period"
              value={`${years} years`}
              min={1}
              max={40}
              step={1}
              v={years}
              onChange={setYears}
            />
            <Field
              label="Expected return rate (p.a.)"
              value={`${rate}%`}
              min={1}
              max={25}
              step={0.5}
              v={rate}
              onChange={setRate}
            />

            <p className="mt-6 text-xs text-muted-foreground">
              * Projections are illustrative. Mutual fund investments are subject to market risks. Read all scheme related documents carefully.
            </p>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            <div className="card-soft p-6 md:p-8 bg-gradient-to-br from-primary via-[oklch(0.36_0.12_158)] to-[oklch(0.32_0.09_160)] text-primary-foreground relative overflow-hidden">
              <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-gold/30 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-90">
                  <TrendingUp className="h-4 w-4 text-gold" /> Projected value
                </div>
                <div className="mt-2 text-4xl md:text-5xl font-bold text-gold-gradient">{formatINR(future)}</div>
                <div className="mt-6 space-y-3 text-sm">
                  <Row label="Total invested" value={formatINR(invested)} />
                  <Row label="Estimated gains" value={formatINR(gains)} highlight />
                  <Row label="Wealth multiple" value={`${(future / invested).toFixed(2)}x`} />
                </div>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground shadow-md hover:opacity-90 transition"
                >
                  Start your SIP <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, value, min, max, step, v, onChange }: { label: string; value: string; min: number; max: number; step: number; v: number; onChange: (n: number) => void }) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold text-foreground">{label}</label>
        <span className="text-sm font-bold text-primary">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-gold)]"
      />
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
      />
    </div>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between border-t border-primary-foreground/15 pt-3">
      <span className="opacity-90">{label}</span>
      <span className={`font-bold ${highlight ? "text-gold" : ""}`}>{value}</span>
    </div>
  );
}
