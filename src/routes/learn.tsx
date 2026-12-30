import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, TrendingUp, Shield, HeartPulse, PiggyBank, Layers, Sparkles, CheckCircle2, HelpCircle, ArrowRight, Clock, Users, Award } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import learnHero from "@/assets/learn-hero.jpg";
import learnMf from "@/assets/learn-mf.jpg";
import learnTerm from "@/assets/learn-term.jpg";
import learnHealth from "@/assets/learn-health.jpg";
import learnCompound from "@/assets/learn-compound.jpg";
import learnFamily from "@/assets/learn-family.jpg";
import learnHospital from "@/assets/learn-hospital.jpg";

export const Route = createFileRoute("/learn")({
  head: () => ({
    meta: [
      { title: "Learn — FINCASER SRI" },
      { name: "description", content: "Knowledge hub on mutual funds, term life insurance and health insurance — explained simply." },
      { property: "og:title", content: "Learn — FINCASER SRI" },
      { property: "og:description", content: "Personal finance, simply explained." },
    ],
  }),
  component: LearnPage,
});

const mfFaqs = [
  { q: "What is the minimum amount to start a SIP?", a: "Most mutual fund schemes allow SIPs starting from as low as ₹500 per month. You can step it up gradually as your income grows using a Step-Up SIP facility." },
  { q: "Can I stop or pause my SIP anytime?", a: "Yes. SIPs are completely flexible — you can pause, modify or stop them online without any penalty. However, stopping during market falls is usually the worst time, since that's when your SIP buys the most units." },
  { q: "Are mutual fund returns guaranteed?", a: "No. Returns depend on market performance and the underlying assets. Equity funds can swing in the short term but historically deliver 10–12% over long periods. Debt funds are steadier but lower-return." },
  { q: "What is NAV and does a low NAV mean a cheaper fund?", a: "NAV (Net Asset Value) is just the per-unit price of a fund. A ₹10 NAV is not 'cheaper' than a ₹500 NAV — what matters is the percentage return, not the absolute NAV." },
  { q: "How are mutual funds different from stocks?", a: "Buying a stock means owning one company. A mutual fund owns dozens of stocks/bonds picked by a professional manager — giving you instant diversification and lower single-stock risk." },
  { q: "What is an exit load?", a: "An exit load is a small fee (often 1%) charged if you redeem equity fund units within a year. Beyond that period, redemptions are usually free of exit load." },
];

const termFaqs = [
  { q: "At what age should I buy term insurance?", a: "As early as possible — ideally in your 20s or early 30s. Premiums are locked at entry age, so buying young saves you lakhs over the policy term and avoids the risk of being denied later due to health issues." },
  { q: "Is a term plan really required if I have employer life cover?", a: "Yes. Employer cover ends the day you leave the job and is usually only 1–3× your salary — far below the 15–20× you actually need. A personal term plan ensures uninterrupted protection." },
  { q: "What happens if I outlive the policy?", a: "In a pure term plan, you pay nothing more and receive no maturity amount — that's exactly why premiums are so low. Some 'return of premium' variants refund premiums but cost 2–3× more, which usually isn't worth it." },
  { q: "Can NRIs buy term insurance in India?", a: "Yes. Most leading insurers offer term plans to NRIs with similar premiums. Medical tests can be done in your country of residence through approved diagnostic centres." },
  { q: "Are term insurance premiums tax-deductible?", a: "Yes. Premiums qualify for deduction under Section 80C up to ₹1.5 lakh, and the death benefit is fully tax-free under Section 10(10D)." },
  { q: "What is claim settlement ratio and why does it matter?", a: "It's the percentage of claims an insurer settled in a year. Choose insurers with a 98%+ ratio over 3–5 consecutive years — this signals reliability when your family actually needs the payout." },
];

const healthFaqs = [
  { q: "Isn't my employer's health cover enough?", a: "No. It vanishes if you change jobs, retire or are laid off — often when you need it most. Always maintain a separate personal policy to preserve continuity and waiting-period credits." },
  { q: "What is a super top-up policy?", a: "A super top-up kicks in once your base policy's sum insured is exhausted. For example, a ₹5 lakh base + ₹45 lakh super top-up gives you ₹50 lakh total cover at a fraction of the cost of a single ₹50 lakh policy." },
  { q: "What does 'cashless hospitalisation' mean?", a: "If you're admitted to a network hospital, the insurer settles the bill directly with the hospital — you don't pay upfront. Always check that hospitals near your home and workplace are on the network list." },
  { q: "Are pre-existing diseases covered immediately?", a: "Most policies have a 2–4 year waiting period for conditions like diabetes, hypertension or thyroid. Buying young — while you're healthy — lets this clock run out before you actually need to claim." },
  { q: "What is 'restoration benefit'?", a: "If you exhaust your sum insured during the year, the insurer restores it back to the original amount — useful for families where multiple members might claim in the same year." },
  { q: "Are health insurance premiums tax-deductible?", a: "Yes. Section 80D allows up to ₹25,000 for self/family and an additional ₹50,000 for senior-citizen parents — making health insurance one of the most tax-efficient protection tools." },
];

const mfPassages = [
  { title: "What is a mutual fund?", body: "A mutual fund pools money from many investors and invests it in a professionally managed basket of stocks, bonds, or other securities. Each investor owns units that represent a proportional share of the fund. Instead of picking individual securities, you delegate research, selection and rebalancing to an experienced fund manager — at a fraction of the cost of doing it yourself." },
  { title: "How a SIP works", body: "A Systematic Investment Plan (SIP) lets you invest a fixed amount every month into a chosen scheme. Because markets move up and down, the same amount buys more units when prices fall and fewer when they rise — a process called rupee-cost averaging. Combined with the power of compounding, even modest monthly contributions can grow into a substantial corpus over 10–20 years." },
  { title: "Equity vs debt vs hybrid", body: "Equity funds invest mainly in stocks and aim for long-term growth — best for goals 5+ years away. Debt funds invest in bonds and money-market instruments, offering steadier returns with lower volatility — suitable for short-to-medium term goals. Hybrid funds blend both, giving you a one-fund balanced exposure. Your right mix depends on your goal horizon, risk appetite and existing portfolio." },
  { title: "Direct vs Regular plans", body: "Direct plans skip the distributor commission, so the expense ratio is lower — but you receive no guidance, review or behavioural coaching. Regular plans cost slightly more but include the support of an AMFI-certified distributor who helps you choose suitable schemes, rebalance, stay disciplined in volatile markets and align investments to actual life goals." },
  { title: "Taxation snapshot", body: "Equity funds held for more than 12 months attract Long-Term Capital Gains tax at 12.5% on gains above ₹1.25 lakh per year. Holdings under 12 months are taxed at 20% (STCG). Debt funds bought after 1 April 2023 are taxed at slab rate. ELSS qualifies for Section 80C deductions up to ₹1.5 lakh with a 3-year lock-in." },
  { title: "Common mistakes to avoid", body: "Stopping SIPs during market falls, chasing last year's top-performing scheme, over-diversifying into 15+ funds, ignoring asset allocation, withdrawing equity money for short-term needs, and confusing NAV with stock price are the most frequent errors. A disciplined, goal-linked plan — not predictions — compounds wealth." },
];

const termPassages = [
  { title: "What term insurance actually is", body: "A term plan is the purest, cheapest form of life insurance. You pay a small annual premium and your nominee receives a large lump-sum (the sum assured) if you pass away during the policy term. There is no maturity benefit — and that's exactly why it's affordable. Term insurance is income replacement for your family, not an investment product." },
  { title: "How much cover do you really need?", body: "A practical rule: 15–20 times your current annual income, plus all outstanding loans, plus future big-ticket goals like children's education and a spouse's retirement corpus. For a 30-year-old earning ₹12 lakh per year with a ₹50 lakh home loan, that often translates to ₹2–2.5 crore cover — at just ₹12,000–₹18,000 per year." },
  { title: "How long should the term be?", body: "Cover yourself until the age you expect to be financially independent — usually 60 to 65, when your dependents no longer rely on your income and your retirement corpus is in place. Buying for a longer term locks in today's lower premium for life." },
  { title: "Term plan vs ULIP vs endowment", body: "ULIPs and endowment policies bundle insurance with investment, but typically deliver weak returns (4–6%) and inadequate cover. The smarter approach is to keep them separate: take a pure term plan for protection, and invest the difference in mutual funds for long-term growth." },
  { title: "Riders worth considering", body: "Critical Illness rider pays a lump sum on diagnosis of major illnesses. Accidental Death Benefit doubles the payout in case of accidental death. Waiver of Premium ensures future premiums are waived if you become disabled. Add riders thoughtfully to expand protection at marginal cost." },
  { title: "Disclosure and claim settlement", body: "The single biggest reason term claims get rejected is non-disclosure. Always disclose pre-existing conditions, smoking, alcohol use and family medical history truthfully, and choose insurers with consistently high claim settlement ratios (98%+) over the last 3–5 years." },
];

const healthPassages = [
  { title: "Why health insurance matters", body: "A single hospitalisation in a private hospital can easily run into ₹3–10 lakh. Without cover, that cost comes straight out of your savings or investments — derailing years of disciplined planning. A good health policy turns an unpredictable medical shock into a predictable annual premium." },
  { title: "Individual vs family floater", body: "Individual policies cover one person with their own sum insured. Family floater policies share a single sum across all members — usually cheaper for young families. As parents age, a separate senior-citizen policy is often more economical and more comprehensive than including them in the family floater." },
  { title: "How much cover is enough?", body: "In a metro city, ₹10 lakh is now considered the realistic minimum for a family. Many advisors recommend a ₹5 lakh base policy combined with a ₹25–50 lakh super top-up, which kicks in after the base is exhausted — delivering very high coverage at a surprisingly low total premium." },
  { title: "Key features to compare", body: "Look beyond price. Compare room-rent caps, pre/post-hospitalisation cover, waiting periods, sub-limits, co-pay clauses, day-care coverage, restoration benefits, no-claim bonus, and the network of cashless hospitals near you. Two policies at the same premium can offer very different real-world protection." },
  { title: "Pre-existing diseases & waiting periods", body: "Most policies impose a 2–4 year waiting period before pre-existing conditions like diabetes, hypertension or thyroid are covered. Buying young — while you're healthy — lets this clock run out before you actually need to claim." },
  { title: "Don't rely only on employer cover", body: "Group health insurance from your employer disappears the day you switch jobs, take a sabbatical, lose the job, or retire — often the moment you need it most. Always maintain a personal policy to preserve continuity and waiting-period credits for life." },
];

const topics = [
  { icon: PiggyBank, label: "Mutual Funds", anchor: "#mutual-funds", count: "6 topics + FAQs" },
  { icon: Shield, label: "Term Life", anchor: "#term-life", count: "6 topics + FAQs" },
  { icon: HeartPulse, label: "Health Insurance", anchor: "#health-insurance", count: "6 topics + FAQs" },
];

function LearnPage() {
  return (
    <SiteLayout>
      {/* Editorial hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-soft/70 via-background to-gold/15" />
        <div className="absolute -z-10 -top-20 -left-20 h-[420px] w-[420px] rounded-full bg-gold/25 blur-3xl" />
        <div className="absolute -z-10 -bottom-24 -right-20 h-[460px] w-[460px] rounded-full bg-primary/20 blur-3xl" />
        <div className="container-x grid md:grid-cols-12 gap-10 items-center pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/30 px-3 py-1 text-xs font-semibold text-gold-foreground">
              <BookOpen className="h-3.5 w-3.5" /> Knowledge Hub
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05] text-foreground">
              Learn the language of <span className="text-gold-gradient">money.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              A calm, jargon-free library on mutual funds, term life and health insurance — written so you can make confident, lifelong financial decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {topics.map((t) => (
                <a key={t.label} href={t.anchor} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary transition">
                  <t.icon className="h-4 w-4 text-primary" /> {t.label}
                </a>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              <Stat icon={Layers} value="18+" label="Guides" />
              <Stat icon={HelpCircle} value="18" label="FAQs" />
              <Stat icon={Clock} value="2 min" label="Avg read" />
            </div>
          </div>
          <div className="md:col-span-6">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/30 via-gold/30 to-primary-soft blur-2xl" />
              <div className="card-soft overflow-hidden p-0 ring-1 ring-gold/40">
                <img src={learnHero} alt="Learning compounds wealth" width={1600} height={896} className="h-auto w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topic browser cards */}
      <section className="pt-2">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { icon: PiggyBank, image: learnMf, title: "Mutual Funds", desc: "SIPs, compounding, fund types and tax — the fundamentals every investor must know.", anchor: "#mutual-funds" },
            { icon: Shield, image: learnTerm, title: "Term Life Insurance", desc: "Pure protection that costs little and means everything when your family needs it.", anchor: "#term-life" },
            { icon: HeartPulse, image: learnHealth, title: "Health Insurance", desc: "Cover, top-ups, waiting periods, cashless networks — built around real medical costs.", anchor: "#health-insurance" },
          ].map(({ icon: Icon, image, title, desc, anchor }) => (
            <a key={title} href={anchor} className="group card-soft overflow-hidden p-0 ring-1 ring-border hover:ring-gold/50 transition">
              <div className="relative h-44 overflow-hidden">
                <img src={image} alt={title} width={1280} height={896} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-background/95 text-primary shadow-md ring-1 ring-gold/40">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Start reading <ArrowRight className="h-4 w-4" /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* MUTUAL FUNDS */}
      <SectionHeader id="mutual-funds" icon={PiggyBank} title="Mutual Funds, demystified" image={learnMf} caption="Pooled, professionally managed, diversified — built for long-term wealth." />
      <section className="section pt-10">
        <div className="container-x">
          <FactStrip
            items={[
              { icon: TrendingUp, value: "10–12%", label: "Historical long-term equity CAGR" },
              { icon: Users, value: "₹500", label: "Minimum SIP" },
              { icon: Clock, value: "10–20 yr", label: "Ideal horizon" },
              { icon: Award, value: "AMFI", label: "Regulated distribution services" },
            ]}
          />
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {mfPassages.map((p) => <Passage key={p.title} {...p} />)}
          </div>
          <FeatureBanner image={learnCompound} eyebrow="Compounding" title="Small steps, monumental results." body="₹10,000 invested monthly at 12% for 20 years grows to nearly ₹1 crore — of which over ₹76 lakh is pure compounding." />
          <FaqBlock title="Mutual Fund FAQs" items={mfFaqs} />
        </div>
      </section>

      {/* TERM LIFE */}
      <SectionHeader id="term-life" icon={Shield} title="Term Life Insurance, the right way" image={learnTerm} caption="Pure income replacement for your family — affordable, simple, essential." />
      <section className="section pt-10">
        <div className="container-x">
          <FactStrip
            items={[
              { icon: Shield, value: "15–20×", label: "Income to cover" },
              { icon: Clock, value: "Age 60–65", label: "Cover until" },
              { icon: Award, value: "80C / 10(10D)", label: "Tax benefits" },
            ]}
          />
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {termPassages.map((p) => <Passage key={p.title} {...p} />)}
          </div>
          <FeatureBanner image={learnFamily} eyebrow="Protection" title="A shield for the people who depend on you." body="A ₹2 crore cover for a healthy 30-year-old can cost less than ₹40 a day — yet it can secure your family's lifestyle for decades." />
          <FaqBlock title="Term Life FAQs" items={termFaqs} />
        </div>
      </section>

      {/* HEALTH INSURANCE */}
      <SectionHeader id="health-insurance" icon={HeartPulse} title="Health Insurance essentials" image={learnHealth} caption="Turn unpredictable medical bills into a small, predictable annual premium." />
      <section className="section pt-10">
        <div className="container-x">
          <FactStrip
            items={[
              { icon: HeartPulse, value: "₹10 L+", label: "Recommended cover" },
              { icon: Layers, value: "Base + Top-up", label: "Smart structure" },
              { icon: Clock, value: "2–4 yrs", label: "PED waiting" },
              { icon: Award, value: "80D", label: "Tax deduction" },
            ]}
          />
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {healthPassages.map((p) => <Passage key={p.title} {...p} />)}
          </div>
          <FeatureBanner image={learnHospital} eyebrow="Cashless care" title="Hospitalised? You shouldn't be paying upfront." body="With a network hospital, the insurer settles bills directly — so your focus stays on recovery, not paperwork." />
          <FaqBlock title="Health Insurance FAQs" items={healthFaqs} />
        </div>
      </section>

      {/* Yearly checklist */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="rounded-2xl bg-gradient-to-br from-primary-soft/60 via-background to-gold/15 p-8 md:p-12 ring-1 ring-gold/30">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-gold)" }}>
              <Sparkles className="h-4 w-4" /> A simple yearly checklist
            </div>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-foreground">Six things to review every year</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2 text-sm text-foreground/85">
              {[
                "Are your SIPs aligned to current goals?",
                "Is your term cover at least 15× your income?",
                "Has your family health cover kept pace with hospital costs?",
                "Have you used your ₹1.5 lakh 80C deduction efficiently?",
                "Is your emergency fund equal to 6 months of expenses?",
                "Is your nominee information updated everywhere?",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition">
              Get a personal review <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Clock; value: string; label: string }) {
  return (
    <div className="rounded-xl bg-card/70 ring-1 ring-border p-3">
      <Icon className="h-4 w-4 text-gold" />
      <div className="mt-1 text-lg font-bold text-foreground leading-none">{value}</div>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function SectionHeader({ id, icon: Icon, title, image, caption }: { id: string; icon: typeof Shield; title: string; image: string; caption: string }) {
  return (
    <section id={id} className="pt-16 md:pt-20 scroll-mt-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl ring-1 ring-gold/40 shadow-elevated">
          <img src={image} alt={title} width={1280} height={896} loading="lazy" className="h-56 md:h-72 w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 md:px-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-foreground">
                <Icon className="h-3.5 w-3.5" /> Knowledge Hub
              </div>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-primary-foreground leading-tight">{title}</h2>
              <p className="mt-3 text-sm md:text-base text-primary-foreground/90 max-w-xl">{caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FactStrip({ items }: { items: { icon: typeof Clock; value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((it) => (
        <div key={it.label} className="card-soft p-5 text-center bg-gradient-to-br from-background to-primary-soft/30">
          <it.icon className="h-5 w-5 text-gold mx-auto" />
          <div className="mt-2 text-2xl font-bold text-gold-gradient">{it.value}</div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{it.label}</div>
        </div>
      ))}
    </div>
  );
}

function FeatureBanner({ image, eyebrow, title, body }: { image: string; eyebrow: string; title: string; body: string }) {
  return (
    <div className="mt-12 grid md:grid-cols-2 gap-0 overflow-hidden rounded-2xl ring-1 ring-gold/30 shadow-elevated">
      <div className="relative h-56 md:h-auto">
        <img src={image} alt={title} width={1280} height={896} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="p-7 md:p-10 bg-gradient-to-br from-primary via-[oklch(0.36_0.12_158)] to-[oklch(0.32_0.09_160)] text-primary-foreground relative overflow-hidden">
        <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-gold/30 blur-3xl" />
        <div className="relative">
          <div className="text-xs font-bold uppercase tracking-widest text-gold">{eyebrow}</div>
          <h3 className="mt-2 text-2xl md:text-3xl font-bold">{title}</h3>
          <p className="mt-3 text-sm md:text-base opacity-90 leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
}

function Passage({ title, body }: { title: string; body: string }) {
  return (
    <article className="card-soft p-6 md:p-7 ring-1 ring-border hover:ring-gold/40 transition">
      <div className="flex items-center gap-2 mb-2">
        <Layers className="h-4 w-4 text-gold" />
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </article>
  );
}

function FaqBlock({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <div className="mt-12 card-soft p-6 md:p-8 ring-1 ring-gold/30 bg-gradient-to-br from-background via-background to-primary-soft/30">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold/20 text-primary">
          <HelpCircle className="h-4 w-4" />
        </span>
        <h3 className="text-xl md:text-2xl font-bold text-foreground">{title}</h3>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {items.map((item, idx) => (
          <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-border/70">
            <AccordionTrigger className="text-base font-semibold text-foreground hover:no-underline hover:text-primary">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
