import { Link } from "react-router-dom";
import { Bus, BookOpen, Trophy } from "lucide-react";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { CONCERT_FAQS } from "@/data/faqs";

/**
 * /concert-party-bus-rental — group transport to concerts and shows.
 *
 * Kept distinct from /blog/concert-party-bus (the planning guide): this is the
 * booking page and links to the guide. Vehicle rules repeat /fleet and /faqs.
 * Venue names and addresses are public facts, not claimed partnerships.
 */
const ConcertPartyBusRental = () => (
  <ServicePageLayout
    slug="concert-party-bus-rental"
    metaTitle="Concert Party Bus Rental Pittsburgh | Star Lake & PPG Paints"
    metaDescription="Concert party bus rental in Pittsburgh to Star Lake, PPG Paints Arena, Stage AE and Acrisure Stadium. The chauffeur waits for the ride home. Call us today."
    breadcrumb="Concert Party Bus"
    badge="Concerts and shows"
    h1="Concert Party Bus Rental in Pittsburgh"
    hero="Ride to the show together, skip the parking lot, and find the bus waiting when the encore ends, whether the show is in town or out at Star Lake."
    serviceName="Concert party bus rental"
    serviceDescription="Party bus and limousine rental for concerts and shows in the Pittsburgh, PA, area, including The Pavilion at Star Lake, PPG Paints Arena, Stage AE and Acrisure Stadium."
    intro={{
      heading: "How a concert booking works",
      body: [
        "The booking runs from the first pickup until the last person is home, including the time the chauffeur waits during the show. Most shows in town take four to five hours. Star Lake takes longer, because of the drive out to Burgettstown and back.",
        "Passengers 21 and over may bring their own drinks for the ride, and we supply ice, cups and cooler space. If anyone on board is under 21, such as a teen group going to a show, the whole vehicle runs dry. Open containers stay on the bus.",
        <>
          For venue-by-venue planning tips, read our{" "}
          <Link to="/blog/concert-party-bus" className="text-primary underline">
            concert party bus guide
          </Link>
          , and compare vehicles on the{" "}
          <Link to="/fleet" className="text-primary underline">
            fleet page
          </Link>
          .
        </>,
      ],
    }}
    table={{
      heading: "Concert venues our groups go to",
      caption: "Concert venues in the Pittsburgh area that Pitt Party Bus groups travel to, with their locations.",
      columns: ["Venue", "Type", "Location", "Address"],
      rows: [
        ["The Pavilion at Star Lake", "Outdoor amphitheater", "Burgettstown, Washington County", "665 PA-18"],
        ["PPG Paints Arena", "Arena", "Lower Hill, Pittsburgh", "1001 Fifth Ave"],
        ["Acrisure Stadium", "Stadium tours", "North Shore, Pittsburgh", "100 Art Rooney Ave"],
        ["Stage AE", "Indoor and outdoor stage", "North Shore, Pittsburgh", "400 North Shore Dr"],
        ["Petersen Events Center", "Arena", "Oakland, Pittsburgh", "3719 Terrace St"],
        ["UPMC Events Center", "Arena", "Moon Township", "6001 University Blvd"],
      ],
      note: "Each venue sets its own rules for where buses stop and wait. Ask us about yours when you book.",
    }}
    places={{
      heading: "Planning the night",
      items: [
        {
          name: "Shows at Star Lake",
          text: "Star Lake is the farthest of the major venues from the city, west of Pittsburgh in Burgettstown. Tell us it is Star Lake when you call so the quote covers the drive out and back.",
        },
        {
          name: "Downtown theaters",
          text: "Shows at the Benedum Center, Heinz Hall and the Byham Theater in the Cultural District work the same way, often with a dinner stop before the curtain.",
        },
        {
          name: "Agree the pickup point",
          text: "Before anyone gets off, agree where the bus will meet the group and who will call the chauffeur. Phones die and crowds leave every exit at once.",
        },
        {
          name: "Leave slack on the way home",
          text: "Openers, encores and the crowd leaving all take longer than the ticket suggests. Book to the end of the night, not the last song.",
        },
      ],
      note: "Venues are listed as places our groups go, not as partners.",
    }}
    checklist={{
      heading: "What to have ready when you call",
      items: [
        "The artist, the venue, the date and the door time",
        "How many people will ride, and whether anyone is under 21",
        "The pickup address, or every address in order",
        "Any dinner or pregame stop before the show",
      ],
      note: (
        <>
          Call <a href="tel:+14123853877" className="text-primary underline">(412) 385-3877</a> as soon as you have tickets.
        </>
      ),
    }}
    faqs={CONCERT_FAQS}
    faqHeading="Concert party bus questions"
    faqIntro="What Pittsburgh concertgoers ask most before booking a bus to the show."
    related={[
      { title: "Our Fleet", description: "Every party bus, mini bus and limo, with seats and photos.", href: "/fleet", icon: Bus },
      { title: "Concert Planning Guide", description: "Venue drop-off points, timing and what to expect.", href: "/blog/concert-party-bus", icon: BookOpen },
      { title: "Game Day Party Bus", description: "Steelers, Penguins and Pirates games with the same setup.", href: "/game-day-party-bus", icon: Trophy },
    ]}
  />
);

export default ConcertPartyBusRental;
