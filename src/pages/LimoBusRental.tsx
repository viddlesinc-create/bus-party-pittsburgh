import { Link } from "react-router-dom";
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
import { LIMO_BUS_FAQS } from "@/data/faqs";
import { CheckCircle, Phone, Bus, Heart, Receipt } from "lucide-react";

/**
 * /limo-bus-rental — the page for "limo bus" and "limo rental" searches.
 *
 * Every vehicle name, capacity and rental minimum on this page is copied from
 * /fleet (src/pages/Fleet.tsx). Nothing here may introduce a capacity, price,
 * review count, rating or year that the fleet page does not already state.
 * Venues named below are public Pittsburgh landmarks, not claimed partners.
 */

const LIMO_VEHICLES: [string, string, string, string][] = [
  ["30 Passenger Party Bus", "26-30 passengers", "4 hours", "Large weddings, milestone birthdays"],
  ["28 Passenger Party Bus", "24-28 passengers", "4 hours", "Weddings, proms, corporate nights out"],
  ["26 Passenger Party Bus", "20-26 passengers", "4 hours", "Bachelor and bachelorette parties"],
  ["24 Passenger Party Bus", "18-24 passengers", "4 hours", "Prom groups, birthday parties"],
  ["22 Passenger Party Bus", "14-22 passengers", "4 hours", "Mid-size groups, game days"],
  ["14 Passenger Ford Mini Party Bus", "14 passengers", "3 hours", "Smaller groups that still want a bus"],
  ["12 Passenger Ford Mini Party Bus", "12 passengers", "3 hours", "Small prom groups, dinners out"],
  ["Denali SUV Limo", "10-14 passengers", "3 hours", "Formal arrivals, VIP nights"],
  ["Lincoln Town Car", "2-6 passengers", "Quoted per trip", "Couples, airport runs, wedding getaways"],
];

const PITTSBURGH_TRIPS = [
  {
    name: "Game days on the North Shore",
    text: "Acrisure Stadium and PNC Park sit side by side on the North Shore, and parking there fills early on Steelers and Pirates game days. A limo bus drops the group at the gate and is waiting when the crowd lets out.",
  },
  {
    name: "Concerts and Penguins games",
    text: "PPG Paints Arena is in the Lower Hill, a short ride from Downtown hotels. Book the bus for the full night so you are not hunting for a ride home after the encore.",
  },
  {
    name: "Bar nights in the Strip District and South Side",
    text: "The Strip District and East Carson Street on the South Side are Pittsburgh's best-known bar districts, a short ride apart. One booking covers every stop on the list, so nobody has to drive.",
  },
  {
    name: "Weddings and proms",
    text: "Wedding parties use a limo bus to move between the hotel, the ceremony, photos and the reception. Prom groups use one so a single chauffeur handles every pickup and the ride home.",
  },
];

const LimoBusRental = () => {
  return (
    <div className="min-h-screen bg-background">
      <MetaTags
        title="Limo Bus Rental Pittsburgh | Limo Buses for 2-30 Guests"
        description="Limo bus and limousine rental in Pittsburgh for groups of 2 to 30: party buses, mini buses, a Denali SUV limo and a Town Car. Call (412) 385-3877 to book."
        canonical="/limo-bus-rental"
      />
      <StructuredData
        data={serviceSchema({
          name: "Limo bus rental",
          description:
            "Limo bus and limousine rental in Pittsburgh, PA, for groups of 2 to 30 passengers, with a professional chauffeur.",
        })}
      />
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Limo Bus Rental", url: "/limo-bus-rental" }]} />
        <LastUpdated />
      </div>

      {/* Hero */}
      <section className="py-16 bg-hero-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="bg-accent text-accent-foreground mb-4">Limo Buses & Limousines</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Limo Bus Rental in Pittsburgh
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
            Pitt Party Bus rents limo buses, mini party buses and limousines across Pittsburgh for groups
            of 2 to 30. Every booking comes with a chauffeur, and we quote each date by phone.
          </p>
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

      {/* What a limo bus is */}
      <section className="py-14 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-lg leading-relaxed">
          <h2 className="text-3xl font-bold text-foreground">What is a limo bus?</h2>
          <p className="text-muted-foreground">
            A limo bus is a bus fitted out like a limousine inside: seating around the walls instead of rows,
            lighting, a sound system and a bar area, with a chauffeur up front. It carries more people than a
            stretch limo and lets everyone face each other, which is why groups of ten or more usually book
            one instead of two or three cars.
          </p>
          <p className="text-muted-foreground">
            In the Pitt Party Bus fleet, every party bus from 22 to 30 passengers is a limo bus in that sense.
            The 12 and 14 passenger Ford mini party buses cover smaller groups, and the Denali SUV limo and
            Lincoln Town Car cover a formal arrival for a smaller party. If you are deciding between a bus and a
            car, our <Link to="/blog/party-bus-vs-limo" className="text-accent hover:underline">party bus vs
            limo guide</Link> walks through the trade-offs.
          </p>
        </div>
      </section>

      {/* Vehicle table */}
      <section className="py-14 bg-muted/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Limo buses and limousines we rent in Pittsburgh</h2>
          <ComparisonTable
            caption="Pitt Party Bus limo buses and limousines in Pittsburgh, PA, with seating and rental minimums."
            columns={["Vehicle", "Seats", "Rental minimum", "Good for"]}
            rows={LIMO_VEHICLES}
          />
          <p className="text-muted-foreground mt-6">
            Photos and amenities for each vehicle are on the <Link to="/fleet" className="text-accent hover:underline">fleet
            page</Link>. Seats are seated capacity, so a group with winter coats fits more comfortably one size up.
          </p>
        </div>
      </section>

      {/* Pittsburgh trips */}
      <section className="py-14 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Where Pittsburgh groups take a limo bus</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {PITTSBURGH_TRIPS.map((trip) => (
              <div key={trip.name} className="p-6 border border-border rounded-lg">
                <h3 className="font-bold text-lg mb-2">{trip.name}</h3>
                <p className="text-muted-foreground">{trip.text}</p>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-6">
            We pick up across Pittsburgh and Allegheny County. See the{" "}
            <Link to="/locations" className="text-accent hover:underline">areas we serve</Link>, or read about{" "}
            <Link to="/blog/top-events-pittsburgh" className="text-accent hover:underline">Pittsburgh events worth booking a bus for</Link>.
          </p>
        </div>
      </section>

      {/* Booking checklist */}
      <section className="py-14 bg-muted/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">What to have ready when you call</h2>
          <ul className="space-y-3">
            {[
              "Your date and the start and end times you want",
              "The pickup address and every stop, in order",
              "Your headcount, counting anyone who joins partway",
              "The occasion, so we can match the vehicle to it",
              "Whether anyone in the group is under 21",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-6">
            Price depends on the vehicle, the date and the hours booked. Our{" "}
            <Link to="/pricing" className="text-accent hover:underline">pricing page</Link> explains what sets the rate.
          </p>
        </div>
      </section>

      <FAQSection
        faqs={LIMO_BUS_FAQS}
        heading="Limo bus questions"
        intro="What Pittsburgh groups ask us most before booking a limo bus."
      />

      <RelatedServices
        title="Plan the rest of your trip"
        services={[
          {
            title: "Full fleet",
            description: "Photos, seating and amenities for every bus and limousine we run.",
            href: "/fleet",
            icon: Bus,
          },
          {
            title: "Events",
            description: "Weddings, proms, bachelor parties, concerts and game days.",
            href: "/events",
            icon: Heart,
          },
          {
            title: "Pricing",
            description: "What sets the hourly rate and the rental minimum.",
            href: "/pricing",
            icon: Receipt,
          },
        ]}
      />

      <Footer />
    </div>
  );
};

export default LimoBusRental;
