import { Link } from "react-router-dom";
import { Bus, Car, BookOpen } from "lucide-react";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { WEDDING_FAQS } from "@/data/faqs";

/**
 * /wedding-party-bus — wedding party transport and guest shuttles.
 *
 * Vehicle names, seats and minimums are copied from /fleet; hours and lead
 * times from the /events table. Places named are public Pittsburgh landmarks,
 * not claimed partners or venues we have worked with.
 */
const WeddingPartyBus = () => (
  <ServicePageLayout
    slug="wedding-party-bus"
    metaTitle="Wedding Party Bus Pittsburgh | Limos & Guest Shuttles"
    metaDescription="Wedding party bus and limo rental in Pittsburgh: buses for the wedding party, a Denali SUV limo, a Town Car getaway and guest shuttles. Call (412) 385-3877."
    breadcrumb="Wedding Party Bus"
    badge="Weddings"
    h1="Wedding Party Bus Rental in Pittsburgh"
    hero="Get the wedding party from the hotel to the ceremony, through photos and on to the reception on one bus, and keep guests moving between the hotel block and the venue with a shuttle."
    serviceName="Wedding party bus rental"
    serviceDescription="Party bus, limousine and guest shuttle rental for weddings in Pittsburgh, PA, with a professional chauffeur."
    intro={{
      heading: "How a wedding day booking works",
      body: [
        "A wedding booking is usually two jobs. The first is the wedding party: the couple and attendants ride together from getting ready to the ceremony, stop for photos, and arrive at the reception on schedule. The second is the guests, who need a way between the hotel block and the venue that does not involve driving after the toast.",
        "Most Pittsburgh weddings book five to six hours for the wedding party, which covers the ceremony, photos running long and the drive to the reception. Guest shuttles typically run four to five hours in loops. Book three to six months ahead, and earlier for a Saturday between May and October.",
        <>
          For a full planning checklist, read our{" "}
          <Link to="/blog/wedding-transportation" className="text-primary underline">
            guide to Pittsburgh wedding transportation
          </Link>
          , or see the whole range of vehicles on the{" "}
          <Link to="/fleet" className="text-primary underline">
            fleet page
          </Link>
          .
        </>,
      ],
    }}
    table={{
      heading: "Wedding vehicles and what each one is for",
      caption: "Pitt Party Bus wedding vehicles in Pittsburgh, PA, with seating, rental minimums and their usual role on the day.",
      columns: ["Vehicle", "Seats", "Rental minimum", "Usual role"],
      rows: [
        ["30 Passenger Party Bus", "26-30 passengers", "4 hours", "Large wedding party with family"],
        ["28 Passenger Party Bus", "24-28 passengers", "4 hours", "Large wedding party"],
        ["26 Passenger Party Bus", "20-26 passengers", "4 hours", "Wedding party and photographer"],
        ["24 Passenger Party Bus", "18-24 passengers", "4 hours", "Wedding party"],
        ["22 Passenger Party Bus", "14-22 passengers", "4 hours", "Smaller wedding party"],
        ["Denali SUV Limo", "Up to 14 passengers", "3 hours", "Bridal party arrival"],
        ["Lincoln Town Car", "Up to 6 passengers", "Quoted per trip", "The couple's getaway"],
        ["23 Passenger Luxury Shuttle", "Up to 23 passengers", "Quoted per booking", "Guest loops from the hotel"],
        ["14 Passenger Shuttle", "Up to 14 passengers", "Quoted per booking", "Smaller guest loops"],
      ],
      note: "Seat counts are firm. Count everyone who rides, including parents, a planner or the photographer.",
    }}
    places={{
      heading: "Pittsburgh stops couples plan around",
      items: [
        {
          name: "Heinz Memorial Chapel, Oakland",
          text: "The chapel on South Bellefield Avenue on Pitt's campus is a well-known ceremony site. Oakland streets are busy and parking is tight, so a bus that drops at the door and waits saves the wedding party a walk in formal wear.",
        },
        {
          name: "Grandview Avenue, Mount Washington",
          text: "The overlooks along Grandview Avenue give the classic view of the Downtown skyline and the rivers. It is a popular photo stop between the ceremony and the reception, and the bus can hold while the photographer works.",
        },
        {
          name: "Point State Park, Downtown",
          text: "The park at the point where the Allegheny and Monongahela meet to form the Ohio is a short ride from Downtown hotels. Fountain and riverfront photos here fit easily into the route to a Downtown reception.",
        },
        {
          name: "Schenley Park and Phipps Conservatory, Oakland",
          text: "Phipps sits at the edge of Schenley Park, and the park's lawns and bridges are a common backdrop for wedding photos. Check permit rules with the site before the day, and we will plan the route around what you confirm.",
        },
      ],
      note: "These are public landmarks, not partner venues. Each stop adds driving and photo time, so add at least half an hour of buffer.",
    }}
    checklist={{
      heading: "What to have ready when you call",
      items: [
        "The wedding date and the times for the ceremony and the reception",
        "How many people ride with the wedding party, and how many guests need the shuttle",
        "Every address: where you get ready, the ceremony, any photo stops, the reception and the hotel block",
        "Whether anyone riding is under 21, since that makes the vehicle dry",
      ],
      note: (
        <>
          Call <a href="tel:+14123853877" className="text-primary underline">(412) 385-3877</a> and we will name the vehicles and hours the day needs.
        </>
      ),
    }}
    faqs={WEDDING_FAQS}
    faqHeading="Wedding transportation questions"
    faqIntro="What Pittsburgh couples ask most before booking a wedding party bus."
    related={[
      { title: "Our Fleet", description: "Every party bus, limo and shuttle, with seats and photos.", href: "/fleet", icon: Bus },
      { title: "Limo Bus Rental", description: "Limo buses and limousines for groups of 2 to 30.", href: "/limo-bus-rental", icon: Car },
      { title: "Wedding Transportation Guide", description: "A planning checklist for the whole wedding day.", href: "/blog/wedding-transportation", icon: BookOpen },
    ]}
  />
);

export default WeddingPartyBus;
