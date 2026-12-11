import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Phone, LucideIcon } from "lucide-react";
import { MetaTags } from "@/components/MetaTags";
import { LastUpdated } from "@/components/LastUpdated";
import { FAQSection } from "@/components/FAQSection";
import { ComparisonTable } from "@/components/ComparisonTable";
import { StructuredData, serviceSchema } from "@/components/StructuredData";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedServices } from "@/components/RelatedServices";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BUSINESS_INFO } from "@/lib/business-info";
import type { Faq } from "@/data/faqs";

/**
 * Shared layout for occasion pages (/wedding-party-bus, /prom-party-bus).
 *
 * metaTitle and metaDescription must match the entry in src/lib/seo.ts. Vehicle rows
 * must repeat what /fleet states; the layout adds no rating, review or price.
 */
export interface ServicePageProps {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  badge: string;
  h1: string;
  hero: string;
  serviceName: string;
  serviceDescription: string;
  intro: { heading: string; body: ReactNode[] };
  table: { heading: string; caption: string; columns: string[]; rows: string[][]; note?: ReactNode };
  places: { heading: string; items: { name: string; text: string }[]; note?: ReactNode };
  checklist: { heading: string; items: string[]; note?: ReactNode };
  faqs: Faq[];
  faqHeading: string;
  faqIntro: string;
  related: { title: string; description: string; href: string; icon: LucideIcon }[];
}

export function ServicePageLayout(p: ServicePageProps) {
  return (
    <div className="min-h-screen bg-background">
      <MetaTags title={p.metaTitle} description={p.metaDescription} canonical={`/${p.slug}`} />
      <StructuredData data={serviceSchema({ name: p.serviceName, description: p.serviceDescription })} />
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: p.breadcrumb, url: `/${p.slug}` }]} />
        <LastUpdated />
      </div>

      <section className="py-16 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-accent text-accent-foreground mb-4">{p.badge}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">{p.h1}</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">{p.hero}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="xl" className="shadow-glow" asChild>
              <a href={BUSINESS_INFO.phoneTel}>
                <Phone className="mr-2 h-5 w-5" />
                Call {BUSINESS_INFO.phone}
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-primary-foreground/10 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
              asChild
            >
              <Link to="/contact">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-lg leading-relaxed">
          <h2 className="text-3xl font-bold text-foreground">{p.intro.heading}</h2>
          {p.intro.body.map((para, i) => (
            <p key={i} className="text-muted-foreground">{para}</p>
          ))}
        </div>
      </section>

      <section className="py-14 bg-muted/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">{p.table.heading}</h2>
          <ComparisonTable caption={p.table.caption} columns={p.table.columns} rows={p.table.rows} />
          {p.table.note && <p className="text-muted-foreground mt-6">{p.table.note}</p>}
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">{p.places.heading}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {p.places.items.map((item) => (
              <div key={item.name} className="p-6 border border-border rounded-lg">
                <h3 className="font-bold text-lg mb-2">{item.name}</h3>
                <p className="text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
          {p.places.note && <p className="text-muted-foreground mt-6">{p.places.note}</p>}
        </div>
      </section>

      <section className="py-14 bg-muted/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">{p.checklist.heading}</h2>
          <ul className="space-y-3">
            {p.checklist.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {p.checklist.note && <p className="text-muted-foreground mt-6">{p.checklist.note}</p>}
        </div>
      </section>

      <FAQSection faqs={p.faqs} heading={p.faqHeading} intro={p.faqIntro} />

      <RelatedServices title="Plan the rest of the day" services={p.related} />

      <Footer />
    </div>
  );
}

export default ServicePageLayout;
