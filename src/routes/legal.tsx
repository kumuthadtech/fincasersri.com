import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Legal & Disclaimers — FINCASER SRI" },
      { name: "description", content: "Market risk disclaimer, privacy policy and terms of service for FINCASER SRI." },
      { property: "og:title", content: "Legal & Disclaimers — FINCASER SRI" },
      { property: "og:description", content: "Trust, transparency and clarity." },
    ],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Trust, transparency, clarity." />
      <section className="section">
        <div className="container-x prose prose-neutral max-w-3xl space-y-10">
          <Block title="Market risk disclaimer">
            Investments in securities, mutual funds, PMS and AIF are subject to market
            risks. Past performance is not indicative of future results. Read all
            scheme-related documents carefully before investing. FINCASER SRI acts as a
            distributor of regular mutual fund plans and does not guarantee returns.
          </Block>
          <Block title="Privacy policy">
            We collect only the information needed to provide our financial
            services. Your data is never sold. We use industry-standard safeguards to
            protect your information and only share it where required by law or with
            your explicit consent.
          </Block>
          <Block title="Terms of service">
            By using this website you agree that the content here is for informational
            purposes only and is not investment distribution services. Personalized
            distribution services are provided only after a formal distributor engagement.
          </Block>
        </div>
      </section>
    </SiteLayout>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
      <p className="mt-3 text-muted-foreground leading-relaxed">{children}</p>
    </div>
  );
}
