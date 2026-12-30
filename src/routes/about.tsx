import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Briefcase, Award } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — FINCASER SRI" },
      { name: "description", content: "Led by A. Govind, CFP — with management studies and 25 years in mutual fund distribution and complete financial services." },
      { property: "og:title", content: "About — FINCASER SRI" },
      { property: "og:description", content: "An AMFI registered mutual fund distributions built on experience and trust." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About"
        title="Built on experience. Driven by trust."
        subtitle="FINCASER SRI is an AMFI registered mutual fund distributions — combining deep market experience with a calm, client-first approach."
      />
      <section className="section">
        <div className="container-x grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6 text-muted-foreground">
            <p>
              FINCASER SRI was established with a single belief: financial distribution services should be
              built around the client, not the product. As an AMFI registered mutual fund distributions,
              we help families and individuals make confident decisions across insurance, investments
              and long-term planning.
            </p>
            <p>
              Though FINCASER SRI as a brand is six months young, it stands on a foundation
              of decades of independent practice and thousands of personalized conversations.
            </p>
            <h3 className="pt-4 text-xl font-semibold text-foreground">Managing Partner</h3>
            <p>
              <span className="font-semibold text-foreground">A. Govind, CFP</span> leads
              FINCASER SRI. Previously operating independently under the name <span className="italic">Govind.A</span>,
              he brings 25 years of mutual fund distribution experience and a deeply
              personalized approach to every client engagement.
            </p>
          </div>
          <aside className="space-y-4">
            {[
              { icon: GraduationCap, title: "B.Com Graduate", desc: "Foundation in commerce and finance." },
              { icon: Award, title: "Management Studies", desc: "Advanced studies in business management." },
              { icon: Award, title: "Certified Financial Planner", desc: "CFP — globally recognized planning credential." },
              { icon: Briefcase, title: "25 Years Experience", desc: "In mutual fund distribution & distribution services." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-soft p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h4 className="mt-4 font-semibold text-foreground">{title}</h4>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </aside>
        </div>
      </section>
      <section className="section border-t border-border bg-primary-soft/30">
        <div className="container-x max-w-4xl">
          <div className="eyebrow mb-4">Our Name</div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">The Story Behind Our Name</h2>
          <div className="mt-6 space-y-5 text-muted-foreground">
            <p>
              FINCASER SRI is a name that reflects both our professional expertise and the values
              that guide our journey.
            </p>
            <p>
              <span className="font-semibold text-foreground">FINCASER</span> is derived from{" "}
              <span className="font-semibold text-foreground">FIN</span>ancial{" "}
              <span className="font-semibold text-foreground">CA</span>pital{" "}
              <span className="font-semibold text-foreground">SER</span>vices, representing our
              commitment to delivering comprehensive financial solutions, strategic capital
              management, and trusted advisory services. It embodies our vision of helping
              individuals, families, and businesses build, preserve, and grow their wealth with
              confidence.
            </p>
            <p>
              The addition of <span className="font-semibold text-foreground">SRI</span> adds a
              deeper dimension to our identity. In Indian tradition, Sri is associated with
              prosperity, abundance, and well-being, and is often linked to Goddess Lakshmi, the
              revered symbol of wealth and financial prosperity. In a business context, Sri
              reflects our aspiration to create lasting value, financial growth, and sustainable
              success for our clients.
            </p>
            <p>
              Together, <span className="font-semibold text-foreground">FINCASER SRI</span>{" "}
              represents the perfect blend of professional financial expertise and the timeless
              principles of prosperity, trust, and growth.
            </p>
            <p className="text-foreground font-medium italic">
              FINCASER SRI — Empowering Financial Growth, Inspired by Prosperity, Driven by Trust. ✨
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
