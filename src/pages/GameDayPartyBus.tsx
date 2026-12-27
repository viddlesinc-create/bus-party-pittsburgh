import { Link } from "react-router-dom";
import { Bus, BookOpen, Music } from "lucide-react";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { GAME_DAY_FAQS } from "@/data/faqs";

/**
 * /game-day-party-bus — group transport to Steelers, Penguins, Pirates and Pitt games.
 *
 * Vehicle names, seats and minimums repeat /fleet; BYOB and booking length repeat
 * /faqs and the /events table. Venue names and addresses are public facts, not
 * claimed partnerships.
 */
const GameDayPartyBus = () => (
  <ServicePageLayout
    slug="game-day-party-bus"
    metaTitle="Game Day Party Bus Pittsburgh | Steelers, Penguins, Pirates"
    metaDescription="Game day party bus to Acrisure Stadium, PNC Park and PPG Paints Arena. Ride to Steelers, Pirates and Penguins games together. Call (412) 385-3877 today."
    breadcrumb="Game Day Party Bus"
    badge="Game days"
    h1="Game Day Party Bus to Steelers, Penguins and Pirates Games"
    hero="The group rides in together, nobody hunts for parking or drives home after the game, and the chauffeur is waiting when the crowd lets out."
    serviceName="Game day party bus rental"
    serviceDescription="Party bus and limousine rental for groups going to Steelers, Penguins, Pirates and Pitt games in Pittsburgh, PA, with a professional chauffeur and BYOB for passengers 21 and over."
    intro={{
      heading: "How a game-day booking works",
      body: [
        "The booking runs from the first pickup until the last person is home, including the time the chauffeur waits during the game. Most groups book four to five hours and reserve two to four weeks ahead, sooner for a Steelers home game or a playoff date.",
        "Passengers 21 and over may bring their own drinks for the ride, and we supply ice, cups and cooler space. Open containers stay on the bus. If anyone on board is under 21, the whole vehicle runs dry.",
        <>
          For the season's other big dates, see our{" "}
          <Link to="/blog/top-events-pittsburgh" className="text-primary underline">
            guide to Pittsburgh's top events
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
      heading: "Where the teams play",
      caption: "Pittsburgh sports venues that Pitt Party Bus groups travel to, with the teams that play there and their neighborhoods.",
      columns: ["Venue", "Teams", "Neighborhood", "Address"],
      rows: [
        ["Acrisure Stadium", "Steelers, Pitt football", "North Shore", "100 Art Rooney Ave"],
        ["PNC Park", "Pirates", "North Shore", "115 Federal St"],
        ["PPG Paints Arena", "Penguins", "Lower Hill", "1001 Fifth Ave"],
        ["Petersen Events Center", "Pitt basketball", "Oakland", "3719 Terrace St"],
      ],
      note: "Each venue sets its own rules for where buses stop and wait. Ask us about yours when you book.",
    }}
    places={{
      heading: "Planning around game-day traffic",
      items: [
        {
          name: "North Shore games",
          text: "Acrisure Stadium and PNC Park sit next to each other on the North Shore, so traffic builds across the bridges and along the riverfront before and after a game. Leave more time than a normal trip.",
        },
        {
          name: "Penguins at PPG Paints Arena",
          text: "The arena sits on the edge of Downtown, and weeknight puck drops overlap with the evening rush. Pick a pickup time that allows for both.",
        },
        {
          name: "Agree the pickup point",
          text: "Before anyone gets off, agree where the bus will meet the group and who will call the chauffeur. Crowds leave every exit at once after the final whistle.",
        },
        {
          name: "Leave slack on the way home",
          text: "Overtime, extra innings and a sellout crowd all slow the exit. Booking an extra hour up front removes the risk, since an extension on the night depends on the vehicle being free.",
        },
      ],
      note: "Venues are listed as places our groups go, not as partners.",
    }}
    checklist={{
      heading: "What to have ready when you call",
      items: [
        "The game, the date and the start time",
        "How many people will ride, and whether anyone is under 21",
        "The pickup address, or every address in order",
        "Where the group wants to be dropped off after the game",
      ],
      note: (
        <>
          Call <a href="tel:+14123853877" className="text-primary underline">(412) 385-3877</a> as soon as you have tickets.
        </>
      ),
    }}
    faqs={GAME_DAY_FAQS}
    faqHeading="Game day party bus questions"
    faqIntro="What Pittsburgh fans ask most before booking a bus to the game."
    related={[
      { title: "Our Fleet", description: "Every party bus, mini bus and limo, with seats and photos.", href: "/fleet", icon: Bus },
      { title: "Concert Party Bus", description: "The same setup for shows at Star Lake, PPG Paints Arena and Stage AE.", href: "/concert-party-bus-rental", icon: Music },
      { title: "Top Pittsburgh Events", description: "The year's biggest dates to book a bus for.", href: "/blog/top-events-pittsburgh", icon: BookOpen },
    ]}
  />
);

export default GameDayPartyBus;
