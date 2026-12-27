import { Link } from "react-router-dom";
import { Bus, ShieldCheck, BookOpen } from "lucide-react";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { PROM_FAQS } from "@/data/faqs";

/**
 * /prom-party-bus — prom and formal-dance transport for student groups.
 *
 * Vehicle names, seats and minimums are copied from /fleet; the dry-vehicle
 * policy, hours and lead time from /events. Districts and places named are
 * public facts about the region, not claimed clients or partners.
 */
const PromPartyBus = () => (
  <ServicePageLayout
    slug="prom-party-bus"
    metaTitle="Prom Party Bus Pittsburgh | Dry Party Buses for Prom Groups"
    metaDescription="Prom party bus rental in Pittsburgh for groups of 10 to 30. Every student booking runs dry, with the no-alcohol rule in writing. Call (412) 385-3877 to book."
    breadcrumb="Prom Party Bus"
    badge="Prom and formals"
    h1="Prom Party Bus Rental in Pittsburgh"
    hero="One chauffeur, one vehicle and one set of rules for the whole group: pickup and photos, the ride to the dance, and everyone home at the time parents agreed."
    serviceName="Prom party bus rental"
    serviceDescription="Party bus and limousine rental for proms, formals and graduations in Pittsburgh, PA, run as a dry vehicle with a professional chauffeur."
    intro={{
      heading: "What parents and students should know first",
      body: [
        "Every prom and graduation booking runs as a dry vehicle. There is no alcohol on board, whatever any passenger's age, and the chauffeur can end the trip and bring the group back to the pickup point if that rule is broken. Parents can ask for the policy in writing before anyone pays a deposit.",
        "Pittsburgh prom season runs April through June, and schools across the region hold their proms on a handful of the same Saturdays. Book six to eight weeks ahead, and call as soon as your school announces its date. Most groups book four to five hours.",
        <>
          Parents planning the night can read our{" "}
          <Link to="/blog/prom-transportation-safety" className="text-primary underline">
            prom transportation safety guide
          </Link>
          , and compare every vehicle on the{" "}
          <Link to="/fleet" className="text-primary underline">
            fleet page
          </Link>
          .
        </>,
      ],
    }}
    table={{
      heading: "Which vehicle fits your group",
      caption: "Pitt Party Bus prom vehicles in Pittsburgh, PA, by group size, with seating and rental minimums.",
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
      heading: "Planning the route on prom night",
      items: [
        {
          name: "Pickups across the region",
          text: "Pickups run from home addresses across the Pittsburgh area, from North Allegheny and Pine-Richland in the North Hills to Mt. Lebanon, Upper St. Clair, Peters Township and Bethel Park in the South Hills. One meeting point keeps the route short.",
        },
        {
          name: "Grandview Avenue, Mount Washington",
          text: "The overlooks along Grandview Avenue frame the Downtown skyline and the rivers, which makes them a common stop for group photos before the dance. Add the stop to your booking time.",
        },
        {
          name: "Point State Park, Downtown",
          text: "The fountain at the point where the three rivers meet is another popular photo backdrop. It is an easy stop on the way to a dance held Downtown.",
        },
        {
          name: "Leaving time for traffic",
          text: "South Hills groups heading Downtown usually go through the Liberty Tunnel, which backs up at busy times. Prom nights are busier than a normal Saturday, so leave extra time for anything with a fixed start.",
        },
      ],
      note: "These are public places, not partner venues.",
    }}
    checklist={{
      heading: "What to have ready when you call",
      items: [
        "The prom date, the dance venue and the time the group needs to arrive",
        "How many students will ride",
        "The pickup address, or every address in order if there is more than one",
        "The name and phone number of the parent who is the contact for the night",
      ],
      note: (
        <>
          Call <a href="tel:+14123853877" className="text-primary underline">(412) 385-3877</a> to hold your date.
        </>
      ),
    }}
    faqs={PROM_FAQS}
    faqHeading="Prom party bus questions"
    faqIntro="What Pittsburgh parents and students ask most before booking for prom."
    related={[
      { title: "Our Fleet", description: "Every party bus, mini bus and limo, with seats and photos.", href: "/fleet", icon: Bus },
      { title: "Prom Safety Guide", description: "What parents should ask before booking prom transportation.", href: "/blog/prom-transportation-safety", icon: ShieldCheck },
      { title: "Events We Cover", description: "Weddings, proms, game days and corporate events.", href: "/events", icon: BookOpen },
    ]}
  />
);

export default PromPartyBus;
