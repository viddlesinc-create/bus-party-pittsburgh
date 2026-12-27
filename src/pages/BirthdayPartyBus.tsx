import { Link } from "react-router-dom";
import { Bus, ShieldCheck, BookOpen } from "lucide-react";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { BIRTHDAY_FAQS } from "@/data/faqs";

/**
 * /birthday-party-bus — birthday transport, from dry sweet sixteen trips to
 * adult nights out.
 *
 * Vehicle names, seats and minimums repeat /fleet; the dry rule for under-21
 * groups, BYOB, stops and decorations repeat /faqs, /terms and /pricing. Places
 * named are public, not partner venues.
 */
const BirthdayPartyBus = () => (
  <ServicePageLayout
    slug="birthday-party-bus"
    metaTitle="Birthday Party Bus Pittsburgh | Sweet 16 and Adult Parties"
    metaDescription="Birthday party bus rental in Pittsburgh, from dry sweet sixteen trips to adult nights out with BYOB for 21+. Three stops included. Call (412) 385-3877."
    breadcrumb="Birthday Party Bus"
    badge="Birthdays and sweet sixteens"
    h1="Birthday Party Bus Rental in Pittsburgh"
    hero="Pickups, photos, dinner and the party, with everyone riding together and one chauffeur getting the group home at the end of the night."
    serviceName="Birthday party bus rental"
    serviceDescription="Party bus and limousine rental for birthdays and sweet sixteens in Pittsburgh, PA, with a professional chauffeur. Teen groups ride dry; adults 21 and over may bring their own drinks."
    intro={{
      heading: "Two kinds of birthday booking",
      body: [
        "Sweet sixteens and other teen birthdays run as a dry vehicle, with no alcohol on board for anyone, and parents can ask for that rule in writing before paying a deposit. Any group with a passenger under 21 rides dry.",
        "Adult birthdays work like any night out: passengers 21 and over may bring their own drinks, we supply ice, cups and cooler space, and the chauffeur checks IDs. Up to three stops are included either way, and decorations or extra stops are added to your written quote. Most birthday groups book four to five hours.",
        <>
          Parents can read our{" "}
          <Link to="/blog/party-bus-safety-tips" className="text-primary underline">
            party bus safety tips
          </Link>
          , and every vehicle is on the{" "}
          <Link to="/fleet" className="text-primary underline">
            fleet page
          </Link>
          .
        </>,
      ],
    }}
    table={{
      heading: "Which vehicle fits your birthday group",
      caption: "Pitt Party Bus vehicles for birthday parties in Pittsburgh, PA, by group size, with seating and rental minimums.",
      columns: ["Group size", "Vehicle", "Seats", "Rental minimum"],
      rows: [
        ["Up to 12", "12 Passenger Ford Mini Party Bus", "12 passengers", "3 hours"],
        ["Up to 14", "14 Passenger Ford Mini Party Bus", "14 passengers", "3 hours"],
        ["10 to 14", "Denali SUV Limo", "10-14 passengers", "3 hours"],
        ["14 to 22", "22 Passenger Party Bus", "14-22 passengers", "4 hours"],
        ["18 to 24", "24 Passenger Party Bus", "18-24 passengers", "4 hours"],
        ["20 to 26", "26 Passenger Party Bus", "20-26 passengers", "4 hours"],
        ["24 to 28", "28 Passenger Party Bus", "24-28 passengers", "4 hours"],
        ["26 to 30", "30 Passenger Party Bus", "26-30 passengers", "4 hours"],
      ],
      note: "Seat counts are firm. A group of sixteen books a 22 passenger bus, not a 14.",
    }}
    places={{
      heading: "Stops Pittsburgh birthday groups often add",
      items: [
        {
          name: "Grandview Avenue, Mount Washington",
          text: "The overlooks face the Downtown skyline and the rivers, which makes them a favorite photo stop for sweet sixteens and milestone birthdays.",
        },
        {
          name: "Point State Park, Downtown",
          text: "The fountain where the three rivers meet is another easy photo backdrop on the way to dinner Downtown.",
        },
        {
          name: "Station Square, South Shore",
          text: "Across the Monongahela from Downtown, with restaurants and views of the skyline from the riverfront.",
        },
        {
          name: "East Carson Street, South Side",
          text: "For adult birthdays, the bars and restaurants along East Carson Street let a group cover several places with one drop-off.",
        },
      ],
      note: "These are public places, not partner venues.",
    }}
    checklist={{
      heading: "What to have ready when you call",
      items: [
        "The date, and the time the party starts",
        "How many guests will ride, and whether anyone is under 21",
        "The pickup address, and every stop in order",
        "For a teen party, the name and phone number of the parent who is the contact for the night",
      ],
      note: (
        <>
          Call <a href="tel:+14123853877" className="text-primary underline">(412) 385-3877</a> to hold your date.
        </>
      ),
    }}
    faqs={BIRTHDAY_FAQS}
    faqHeading="Birthday party bus questions"
    faqIntro="What Pittsburgh parents and party planners ask most before booking a birthday bus."
    related={[
      { title: "Our Fleet", description: "Every party bus, mini bus and limo, with seats and photos.", href: "/fleet", icon: Bus },
      { title: "Party Bus Safety Tips", description: "What to check before any group rides, teens or adults.", href: "/blog/party-bus-safety-tips", icon: ShieldCheck },
      { title: "Events We Cover", description: "Weddings, proms, game days and corporate events.", href: "/events", icon: BookOpen },
    ]}
  />
);

export default BirthdayPartyBus;
