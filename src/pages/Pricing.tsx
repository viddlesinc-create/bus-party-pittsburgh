import { MetaTags } from "@/components/MetaTags";
import { LastUpdated } from "@/components/LastUpdated";
import { ComparisonTable } from "@/components/ComparisonTable";
import { StructuredData, serviceSchema } from "@/components/StructuredData";
import { FAQSection } from "@/components/FAQSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { PRICING_FAQS } from "@/data/faqs";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InternalLinkCTA } from "@/components/InternalLinkCTA";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Clock,
  Users,
  Calendar,
  MapPin,
  CheckCircle,
  Phone,
  FileText,
  Star,
  Shield,
  Info
} from "lucide-react";

/*
 * /pricing is kept as a URL because it already ranks, but the page states no
 * prices of any kind (owner's rule, Dec 2026): no dollar figures, hourly
 * rates, rate comparisons between vehicles, tip percentages, surcharges,
 * fee tables or discounts. It is the quote-request page. Vehicle names and
 * capacities must match /fleet, which matches redcarpet.limo.
 */
const Pricing = () => {
  const vehicleOptions = [
    { name: "Ford Mini Party Bus", seats: "12 or 14", minimumHours: 3, bestFor: "Small groups, short trips" },
    { name: "Denali SUV Limo", seats: "Up to 14", minimumHours: 3, bestFor: "Formal arrivals, smaller groups" },
    { name: "Party Bus", seats: "22, 24 or 26", minimumHours: 4, bestFor: "Weddings, proms, corporate events" },
    { name: "Large Party Bus", seats: "28 or 30", minimumHours: 4, bestFor: "Large groups, special celebrations" }
  ];

  const quoteDetails = [
    {
      icon: Calendar,
      title: "Date & Times",
      description: "Your date, start time and end time. Prom season, wedding season and Saturday nights book up first."
    },
    {
      icon: Users,
      title: "Headcount",
      description: "Everyone who will ride. Your real headcount decides which vehicle fits."
    },
    {
      icon: MapPin,
      title: "Route",
      description: "Pickup address, every stop in order and where the night ends. Up to three stops are included."
    },
    {
      icon: Clock,
      title: "Hours",
      description: "Mini buses and the Denali have a 3-hour minimum, party buses 4 hours. Most nights run four to six."
    }
  ];

  const included = [
    "Professional chauffeur",
    "Fuel, tolls and insurance",
    "Sound system and LED lighting",
    "Ice, cups, cooler space and bottled water",
    "Red carpet service",
    "Up to three stops"
  ];

  return (
    <div className="min-h-screen bg-background">
      <MetaTags
        title="Get a Party Bus Quote in Pittsburgh | Free & Written"
        description="Request a free, written party bus quote in Pittsburgh. Tell us your date, headcount and stops and we quote that exact trip. Call (412) 385-3877."
        canonical="/pricing"
      />
      <StructuredData data={serviceSchema({
        name: "Party Bus Rental Quotes",
        description: "Free written quotes for party bus rental in Pittsburgh, built on your date, vehicle and hours"
      })} />
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Get a Quote", url: "/pricing" }]} />
        <LastUpdated />
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Get a Free Party Bus Quote in Pittsburgh
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
            Every Pitt Party Bus booking is quoted individually, in writing, for your exact date, vehicle and hours.
            We do not publish prices on the site. Tell us about your trip and we will put together your quote. All{" "}
            <Link to="/fleet" className="text-white hover:underline font-semibold">vehicles</Link> come with a
            professional chauffeur, and we serve
            all <Link to="/locations" className="text-white hover:underline font-semibold">Pittsburgh areas</Link> for
            any <Link to="/events" className="text-white hover:underline font-semibold">event type</Link>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="accent" size="xl" className="shadow-glow">
              <Link to="/contact">
                <FileText className="mr-2 h-5 w-5" />
                Request a Quote Online
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="bg-primary-foreground/10 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground backdrop-blur-sm">
              <a href="tel:+14123853877">
                <Phone className="mr-2 h-5 w-5" />
                Call (412) 385-3877
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* What we need for your quote */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Need for Your Quote
            </h2>
            <p className="text-xl text-muted-foreground">
              Four details and we can quote your exact trip
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quoteDetails.map((item, index) => (
              <Card key={index} className="text-center border-border shadow-card-custom">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                    <item.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{item.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle options */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Vehicle Options at a Glance
            </h2>
            <p className="text-xl text-muted-foreground">
              Pick the size that fits your group, then ask for a quote. See every vehicle on the{" "}
              <Link to="/fleet" className="text-accent hover:underline font-semibold">fleet page</Link>.
            </p>
          </div>
          <ComparisonTable
            caption="Pitt Party Bus vehicle options in Pittsburgh, PA, by size and rental minimum."
            columns={["Vehicle", "Seats", "Minimum hours", "Best for"]}
            rows={vehicleOptions.map((v) => [v.name, v.seats, `${v.minimumHours} hours`, v.bestFor])}
          />
        </div>
      </section>

      {/* Included */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Every Booking Includes
            </h2>
            <p className="text-xl text-muted-foreground">
              Optional extras, such as decorations, are listed in your written quote if you want them
            </p>
          </div>
          <Card className="border-border shadow-card-custom">
            <CardContent className="p-6">
              <ul className="grid sm:grid-cols-2 gap-3">
                {included.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How we quote */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-border shadow-card-custom">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Written Quotes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Your quote is confirmed in writing before you book, with everything included listed.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border shadow-card-custom">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                  <Star className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Right-Sized Vehicle</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We recommend the vehicle that fits your real headcount, not the biggest one available.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-border shadow-card-custom">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                  <Info className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Free, No Obligation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every quote is free, with no obligation to book.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <ExperienceSection page="pricing" heading="How we quote" />

      <FAQSection
        faqs={PRICING_FAQS}
        heading="Questions about quotes"
        intro="How party bus quotes work at Pitt Party Bus in Pittsburgh."
        className="bg-muted/50"
      />

      {/* Related guides */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Planning Guides
            </h2>
            <p className="text-xl text-muted-foreground">
              Guides to help you plan your trip and get an accurate quote
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/blog/party-bus-pricing-guide" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">How Party Bus Quotes Work</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">What decides your quote in Pittsburgh, what every booking includes and how to plan.</p>
                </CardContent>
              </Card>
            </Link>
            <Link to="/blog/accurate-party-bus-estimate" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">How to Get an Accurate Quote</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">What information to provide and which questions to ask before you book.</p>
                </CardContent>
              </Card>
            </Link>
            <Link to="/blog/party-bus-vs-limo" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">Party Bus vs Limo: Which Fits Your Group</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Compare party buses and limousines by capacity, amenities and occasion to find the right fit.</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <InternalLinkCTA
        title="Ready for Your Free Quote?"
        description="Tell us your date, group size and stops, and we will put together a written quote. No pressure and no obligation."
        primaryLink={{ text: "Get Quote Online", href: "/contact" }}
        secondaryLink={{ text: "Call (412) 385-3877", href: "tel:+14123853877" }}
        bgClass="bg-accent"
      />

      <Footer />
    </div>
  );
};

export default Pricing;
