import { Link } from "react-router-dom";
import { Bus, BookOpen, CalendarDays } from "lucide-react";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { BACHELOR_FAQS } from "@/data/faqs";

/**
 * /bachelor-party-bus — bachelor and bachelorette party transport.
 *
 * Vehicle names, seats and minimums repeat /fleet; the BYOB rule, stop allowance
 * and booking lead time repeat /faqs, /terms and the /events table. Neighborhoods
 * named are public places, not partner venues.
 */
const BachelorPartyBus = () => (
  <ServicePageLayout
    slug="bachelor-party-bus"
    metaTitle="Bachelor & Bachelorette Party Bus Pittsburgh | BYOB 21+"
    metaDescription="Bachelor and bachelorette party bus rental in Pittsburgh for groups of 10 to 30. BYOB for guests 21+, three stops included. Call (412) 385-3877 to book."
    breadcrumb="Bachelor & Bachelorette Party Bus"
    badge="Bachelor and bachelorette"
    h1="Bachelor and Bachelorette Party Bus in Pittsburgh"
    hero="The whole group on one bus for the whole night: pickup, dinner, the bars or a show, and back to the hotel without anyone driving or splitting rideshares."
    serviceName="Bachelor and bachelorette party bus rental"
    serviceDescription="Party bus and limousine rental for bachelor and bachelorette parties in Pittsburgh, PA, with a professional chauffeur and BYOB for passengers 21 and over."
    intro={{
      heading: "How a bachelor or bachelorette night works on the bus",
      body: [
        "Passengers 21 and over may bring their own drinks. We supply ice, cups and cooler space, we do not sell alcohol, and the chauffeur checks IDs. If anyone in the group is under 21, the whole vehicle runs dry. Open containers stay on the bus, so the drinking happens between stops.",
        "Up to three stops are included, and extra stops are added to your written quote. Most groups book five to six hours and reserve four to eight weeks ahead, earlier for Saturdays in wedding season.",
        <>
          For route ideas across the South Side, the Strip District and Lawrenceville, read our{" "}
          <Link to="/blog/bachelor-bachelorette-ideas" className="text-primary underline">
            bachelor and bachelorette party guide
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
      caption: "Pitt Party Bus vehicles for bachelor and bachelorette parties in Pittsburgh, PA, by group size, with seating and rental minimums.",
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
      note: "Seat counts are firm. If the group is close to a limit, book one size up.",
    }}
    places={{
      heading: "Where Pittsburgh groups usually go",
      items: [
        {
          name: "East Carson Street, South Side",
          text: "The long run of bars and restaurants on East Carson Street makes it easy to hit several places with one drop-off and one pickup.",
        },
        {
          name: "Strip District and Lawrenceville",
          text: "Both neighborhoods sit close together along the Allegheny River, so a route can start in one and finish in the other without much driving.",
        },
        {
          name: "Grandview Avenue, Mount Washington",
          text: "The overlooks along Grandview Avenue face the Downtown skyline and the rivers. It is a common photo stop before dinner. Add the stop to your booking time.",
        },
        {
          name: "Rivers Casino, North Shore",
          text: "The casino on the North Shore is open around the clock, which makes it a late stop for groups that want to keep going after the bars.",
        },
      ],
      note: "These are public places, not partner venues.",
    }}
    checklist={{
      heading: "What to have ready when you call",
      items: [
        "The date and the time the night starts",
        "How many people will ride, and whether anyone is under 21",
        "The pickup address, and the hotel or rental for the end of the night",
        "The stops you have in mind, in order",
      ],
      note: (
        <>
          Call <a href="tel:+14123853877" className="text-primary underline">(412) 385-3877</a> to hold your date.
        </>
      ),
    }}
    faqs={BACHELOR_FAQS}
    faqHeading="Bachelor and bachelorette party bus questions"
    faqIntro="What Pittsburgh groups ask most before booking a party bus for the big night."
    related={[
      { title: "Our Fleet", description: "Every party bus, mini bus and limo, with seats and photos.", href: "/fleet", icon: Bus },
      { title: "Bachelorette Route Ideas", description: "Neighborhood routes for a Pittsburgh bachelor or bachelorette night.", href: "/blog/bachelor-bachelorette-ideas", icon: BookOpen },
      { title: "Wedding Party Bus", description: "Transport for the wedding day itself, from the party to the guests.", href: "/wedding-party-bus", icon: CalendarDays },
    ]}
  />
);

export default BachelorPartyBus;
