// Server-only route component map. Imported exclusively by entry-server.tsx,
// so none of these static imports reach the client bundle (code splitting on
// the client is untouched). renderToString cannot wait for React.lazy — lazy
// routes prerender as their Suspense fallback — so prerendering must use
// eagerly-imported components for every route.
import { ComponentType } from "react";

import Index from "./pages/Index";
import Fleet from "./pages/Fleet";
import WeddingPartyBus from "./pages/WeddingPartyBus";
import PromPartyBus from "./pages/PromPartyBus";
import BachelorPartyBus from "./pages/BachelorPartyBus";
import BirthdayPartyBus from "./pages/BirthdayPartyBus";
import GameDayPartyBus from "./pages/GameDayPartyBus";
import ConcertPartyBusRental from "./pages/ConcertPartyBusRental";
import LimoBusRental from "./pages/LimoBusRental";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Events from "./pages/Events";
import Locations from "./pages/Locations";
import NorthHills from "./pages/locations/NorthHills";
import Wexford from "./pages/locations/Wexford";
import MtLebanon from "./pages/locations/MtLebanon";
import Cranberry from "./pages/locations/Cranberry";
import Monroeville from "./pages/locations/Monroeville";
import BethelPark from "./pages/locations/BethelPark";
import MoonRobinson from "./pages/locations/MoonRobinson";
import Sewickley from "./pages/locations/Sewickley";
import SouthHills from "./pages/locations/SouthHills";
import Downtown from "./pages/locations/Downtown";
import SouthSide from "./pages/locations/SouthSide";
import Oakland from "./pages/locations/Oakland";
import Pricing from "./pages/Pricing";
import FAQs from "./pages/FAQs";
import Blog from "./pages/Blog";
import Testimonials from "./pages/Testimonials";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import PartyBusPricingGuide from "./pages/blog/PartyBusPricingGuide";
import TopEventsPittsburgh from "./pages/blog/TopEventsPittsburgh";
import PartyBusVsLimo from "./pages/blog/PartyBusVsLimo";
import BachelorBacheloretteIdeas from "./pages/blog/BachelorBacheloretteIdeas";
import WeddingTransportation from "./pages/blog/WeddingTransportation";
import CorporateEventTransportation from "./pages/blog/CorporateEventTransportation";
import ConcertPartyBus from "./pages/blog/ConcertPartyBus";
import PromTransportationSafety from "./pages/blog/PromTransportationSafety";
import PartyBusSafetyTips from "./pages/blog/PartyBusSafetyTips";
import AccuratePartyBusEstimate from "./pages/blog/AccuratePartyBusEstimate";
import PartyBusesNearMe from "./pages/blog/PartyBusesNearMe";

export const eagerComponents: Record<string, ComponentType> = {
  "/": Index,
  "/fleet": Fleet,
  "/limo-bus-rental": LimoBusRental,
  "/contact": Contact,
  "/about": About,
  "/events": Events,
  "/wedding-party-bus": WeddingPartyBus,
  "/prom-party-bus": PromPartyBus,
  "/bachelor-party-bus": BachelorPartyBus,
  "/birthday-party-bus": BirthdayPartyBus,
  "/game-day-party-bus": GameDayPartyBus,
  "/concert-party-bus-rental": ConcertPartyBusRental,
  "/locations": Locations,
  "/locations/north-hills": NorthHills,
  "/locations/wexford": Wexford,
  "/locations/mt-lebanon": MtLebanon,
  "/locations/cranberry": Cranberry,
  "/locations/monroeville": Monroeville,
  "/locations/bethel-park": BethelPark,
  "/locations/moon-robinson": MoonRobinson,
  "/locations/sewickley": Sewickley,
  "/locations/south-hills": SouthHills,
  "/locations/downtown": Downtown,
  "/locations/south-side": SouthSide,
  "/locations/oakland": Oakland,
  "/pricing": Pricing,
  "/faqs": FAQs,
  "/blog": Blog,
  "/blog/party-bus-pricing-guide": PartyBusPricingGuide,
  "/blog/top-events-pittsburgh": TopEventsPittsburgh,
  "/blog/party-bus-vs-limo": PartyBusVsLimo,
  "/blog/bachelor-bachelorette-ideas": BachelorBacheloretteIdeas,
  "/blog/wedding-transportation": WeddingTransportation,
  "/blog/corporate-event-transportation": CorporateEventTransportation,
  "/blog/concert-party-bus": ConcertPartyBus,
  "/blog/prom-transportation-safety": PromTransportationSafety,
  "/blog/party-bus-safety-tips": PartyBusSafetyTips,
  "/blog/accurate-party-bus-estimate": AccuratePartyBusEstimate,
  "/blog/party-buses-near-me": PartyBusesNearMe,
  "/testimonials": Testimonials,
  "/privacy": Privacy,
  "/terms": Terms,
  "*": NotFound,
};
