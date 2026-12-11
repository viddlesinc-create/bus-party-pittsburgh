import { MetaTags } from "@/components/MetaTags";
import { LastUpdated } from "@/components/LastUpdated";
import { ComparisonTable } from "@/components/ComparisonTable";
import { StructuredData, serviceSchema, breadcrumbSchema } from "@/components/StructuredData";
import { FAQSection } from "@/components/FAQSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { PRICING_FAQS } from "@/data/faqs";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InternalLinkCTA } from "@/components/InternalLinkCTA";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Receipt,
  Clock,
  Users,
  Calendar,
  CheckCircle,
  Phone,
  Calculator,
  Star,
  Shield,
  Info
} from "lucide-react";

const Pricing = () => {
  const pricingTiers = [
    {
      name: "Ford Mini Party Bus (12 or 14)",
      minimumHours: 3,
      popular: false,
      features: [
        "Professional chauffeur",
        "Sound system",
        "LED lighting",
        "Leather seating",
        "Insurance included"
      ],
      bestFor: "Small groups, short trips"
    },
    {
      name: "Denali SUV Limo (up to 14)",
      minimumHours: 3,
      popular: false,
      features: [
        "Professional chauffeur",
        "Sound system with Bluetooth",
        "LED accent lighting",
        "Premium leather seating",
        "Climate control"
      ],
      bestFor: "Formal arrivals, smaller groups"
    },
    {
      name: "Party Bus (22, 24 or 26)",
      minimumHours: 4,
      popular: true,
      features: [
        "Professional chauffeur",
        "Premium sound system",
        "LED lighting",
        "Climate control",
        "Tinted windows"
      ],
      bestFor: "Weddings, corporate events"
    },
    {
      name: "Large Party Bus (28 or 30)",
      minimumHours: 4,
      popular: false,
      features: [
        "Professional chauffeur",
        "Sound system with Bluetooth",
        "LED lighting",
        "Largest interior space",
        "Climate control"
      ],
      bestFor: "Large groups, special celebrations"
    }
  ];

  const additionalServices = [
    { service: "Red carpet service", price: "Complimentary" },
    { service: "Up to 3 stops", price: "Included" },
    { service: "Decorations setup", price: "Quoted on request" },
    { service: "Extra stops (beyond 3)", price: "Quoted on request" },
    { service: "Extended waiting time", price: "Quoted on request" },
    { service: "Airport pickup/drop-off", price: "Quoted on request" },
    { service: "Gratuity", price: "Not included; 18-20% customary" }
  ];

  const priceFactors = [
    {
      icon: Clock,
      title: "Duration",
      description: "Most rentals have 3-4 hour minimums. Total cost scales with the hours you book."
    },
    {
      icon: Calendar,
      title: "Date & Time", 
      description: "Friday and Saturday nights, prom season and wedding season are in highest demand."
    },
    {
      icon: Users,
      title: "Group Size",
      description: "Vehicle size sets the base rate, so match the bus to your real headcount."
    },
    {
      icon: Receipt,
      title: "Distance",
      description: "Local trips within Pittsburgh area included. Long-distance may have fuel surcharges."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <MetaTags 
        title="Party Bus Prices Pittsburgh | What Sets Your Hourly Rate"
        description="What sets the cost of a party bus in Pittsburgh: vehicle size, date, hours, rental minimums and what the rate includes. Call for a free, no-obligation quote."
        canonical="/pricing"
      />
      <StructuredData data={serviceSchema({
        name: "Party Bus Rental Pricing",
        description: "Party bus rental in Pittsburgh, quoted by vehicle size, date and hours"
      })} />
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Pricing", url: "/pricing" }]} />
        <LastUpdated />
      </div>
      
      {/* Hero Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Pittsburgh Party Bus Pricing — How Your Quote Is Built
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
            How much does a party bus cost in Pittsburgh? It depends on the vehicle, the date and the hours you need,
            so every booking gets its own free, no-obligation quote. All <Link to="/fleet" className="text-white hover:underline font-semibold">vehicles</Link> include 
            professional chauffeurs, insurance, and amenities. We serve 
            all <Link to="/locations" className="text-white hover:underline font-semibold">Pittsburgh areas</Link> for 
            any <Link to="/events" className="text-white hover:underline font-semibold">event type</Link>. 
            Read our <Link to="/blog/party-bus-pricing-guide" className="text-white hover:underline font-semibold">complete pricing guide</Link> to 
            understand cost factors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="xl" className="shadow-glow">
              <Calculator className="mr-2 h-5 w-5" />
              Get Instant Quote
            </Button>
            <Button variant="outline" size="xl" className="bg-primary-foreground/10 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground backdrop-blur-sm">
              <Phone className="mr-2 h-5 w-5" />
              Call (412) 385-3877
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-border shadow-luxury">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Get Your Free Estimate</CardTitle>
              <CardDescription className="text-lg">
                Fill out the details below for an instant pricing estimate
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="event-date">Event Date</Label>
                    <Input id="event-date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="start-time">Start Time</Label>
                    <Input id="start-time" type="time" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (hours)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 hours</SelectItem>
                        <SelectItem value="4">4 hours</SelectItem>
                        <SelectItem value="5">5 hours</SelectItem>
                        <SelectItem value="6">6 hours</SelectItem>
                        <SelectItem value="8">8 hours</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="passengers">Number of Passengers</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select group size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2-6">2-6 passengers</SelectItem>
                        <SelectItem value="7-14">7-14 passengers</SelectItem>
                        <SelectItem value="15-23">15-23 passengers</SelectItem>
                        <SelectItem value="24-26">24-26 passengers</SelectItem>
                        <SelectItem value="27-30">27-30 passengers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="event-type">Event Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wedding">Wedding</SelectItem>
                        <SelectItem value="prom">Prom</SelectItem>
                        <SelectItem value="bachelor">Bachelor/Bachelorette</SelectItem>
                        <SelectItem value="birthday">Birthday Party</SelectItem>
                        <SelectItem value="corporate">Corporate Event</SelectItem>
                        <SelectItem value="concert">Concert/Sports</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(412) 555-0123" />
                  </div>
                </div>
              </div>
              <Button variant="hero" size="lg" className="w-full">
                <Calculator className="mr-2 h-5 w-5" />
                Calculate My Estimate
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Pricing Structure
            </h2>
            <p className="text-xl text-muted-foreground">
              Four vehicle sizes, each with its own rental minimum. Call or request a quote for your rate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className="border-border shadow-card-custom hover:shadow-party transition-all duration-300 relative">
                {tier.popular && (
                  <Badge className="absolute -top-2 left-4 bg-accent text-accent-foreground font-semibold z-10">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  <div className="text-2xl font-bold text-accent">Call for Quote</div>
                  <CardDescription>rate set by date and hours</CardDescription>
                  <div className="text-sm text-muted-foreground">
                    {tier.minimumHours} hour minimum
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="text-sm font-medium text-center text-muted-foreground">
                    {tier.bestFor}
                  </div>
                  
                  <ul className="space-y-2">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="h-3 w-3 mr-2 text-accent flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button variant="outline" size="sm" className="w-full bg-background/50 border-2">
                    Select This Option
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Price Factors */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Affects Your Price?
            </h2>
            <p className="text-xl text-muted-foreground">
              Understanding the factors that influence your party bus rental cost
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {priceFactors.map((factor, index) => (
              <Card key={index} className="text-center border-border shadow-card-custom">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                    <factor.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{factor.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{factor.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Additional Services & Fees
            </h2>
            <p className="text-xl text-muted-foreground">
              Optional extras, priced in your written quote before you book
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-border shadow-card-custom">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {additionalServices.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-b-0">
                      <span className="font-medium">{item.service}</span>
                      <span className="text-accent font-semibold">{item.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 bg-background">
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
                  Your quote is confirmed in writing before you book, with every charge listed.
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
                <CardTitle>Free Estimates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  All quotes are completely free with no obligation. Get multiple options to choose from.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <ExperienceSection page="pricing" heading="How we quote" />

      <FAQSection
        faqs={PRICING_FAQS}
        heading="Frequently asked pricing questions"
        intro="Common questions about party bus rental costs in Pittsburgh."
        className="bg-muted/50"
      />

      {/* Related Blog Posts Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Learn More About Party Bus Pricing
            </h2>
            <p className="text-xl text-muted-foreground">
              Guides to help you understand what goes into a party bus quote
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/blog/party-bus-pricing-guide" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">Complete Party Bus Pricing Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">What affects party bus rental costs in Pittsburgh, and how to plan a booking that fits your budget.</p>
                </CardContent>
              </Card>
            </Link>
            <Link to="/blog/accurate-party-bus-estimate" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">How to Get an Accurate Estimate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Tips for getting accurate party bus quotes. Know what information to provide and questions to ask.</p>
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

      {/* Quick Links Section */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Plan Your Perfect Event</h2>
            <p className="text-muted-foreground">Explore everything you need for memorable transportation</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Link to="/fleet" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">View Fleet →</h3>
                <p className="text-sm text-muted-foreground">Browse our luxury vehicles</p>
              </div>
            </Link>
            <Link to="/events" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">Event Types →</h3>
                <p className="text-sm text-muted-foreground">See what we specialize in</p>
              </div>
            </Link>
            <Link to="/blog/party-bus-pricing-guide" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">Pricing Guide →</h3>
                <p className="text-sm text-muted-foreground">What affects your cost</p>
              </div>
            </Link>
            <Link to="/faqs" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">Have Questions? →</h3>
                <p className="text-sm text-muted-foreground">View common FAQs</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <InternalLinkCTA 
        title="Ready for Your Free Quote?"
        description="Tell us your date, group size and stops, and we will put together a written quote. No pressure and no obligation."
        primaryLink={{ text: "Get Quote Online", href: "/contact" }}
        secondaryLink={{ text: "Call (412) 385-3877", href: "tel:4123853877" }}
        bgClass="bg-accent"
      />

      {/* Real table markup for the tiers rendered as cards above — built from
          pricingTiers. It deliberately states no dollar amounts: rates are
          quoted per booking (see BUSINESS_INFO.priceRange). */}
      <section className="py-14 bg-muted/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Vehicle options at a glance</h2>
          <ComparisonTable
            caption="Pitt Party Bus vehicle options in Pittsburgh, PA, by size and rental minimum."
            columns={["Vehicle", "Minimum hours", "Best for", "Pricing"]}
            rows={pricingTiers.map((t) => [
              t.name,
              `${t.minimumHours} hours`,
              t.bestFor,
              "Quoted per booking",
            ])}
          />
          <p className="text-sm text-muted-foreground mt-4">
            Every quote includes the chauffeur, fuel, tolls and insurance. Gratuity is
            not included; 18&ndash;20% is customary.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;