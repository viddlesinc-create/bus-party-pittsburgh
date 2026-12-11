import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/bethel-park — Bethel Park, South Hills, next to South Park.
 * Places listed are checked public addresses; no testimonial, so the layout
 * shows none.
 */
const BethelPark = () => {
  return (
    <LocationPageLayout
      areaName="Bethel Park"
      areaSlug="bethel-park"
      metaTitle="Party Bus Rental Bethel Park PA | Limos & Party Buses 2-30"
      metaDescription="Party bus and limo rental in Bethel Park, PA, for proms, weddings, birthdays and nights out in Pittsburgh. Home pickups in the South Hills. (412) 385-3877."
      heroDescription="Party buses, mini buses and limos for Bethel Park groups of 2 to 30, picked up at home and driven into Pittsburgh for prom night, a wedding, a game or a night out, then back again."
      landmarks={[
        "Bethel Park High School",
        "South Park (Allegheny County)",
        "South Hills Village",
        "Bethel Park Community Center",
        "Route 19 and Library Road",
        "Liberty Tunnel route into the city",
      ]}
      neighborhoods={[
        "Bethel Park",
        "Upper St. Clair",
        "South Park Township",
        "Library",
        "Castle Shannon",
        "Baldwin",
        "Whitehall",
        "Peters Township",
      ]}
      popularEvents={[
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for Bethel Park High School groups, with the policy in writing for parents.",
        },
        {
          name: "Weddings",
          description: "Wedding party transport and guest shuttles between South Hills homes, hotels and venues.",
        },
        {
          name: "Birthdays and Family Events",
          description: "Pickups around Bethel Park, a stop at South Park or dinner, and everyone home at the end.",
        },
        {
          name: "Game Days",
          description: "Steelers, Pirates and Penguins games without hunting for North Shore or Downtown parking.",
        },
      ]}
      nearbyAreas={[
        { name: "South Hills", slug: "south-hills" },
        { name: "Mt. Lebanon", slug: "mt-lebanon" },
        { name: "Downtown Pittsburgh", slug: "downtown" },
        { name: "South Side", slug: "south-side" },
      ]}
    />
  );
};

export default BethelPark;
