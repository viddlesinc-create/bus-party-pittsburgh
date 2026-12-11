import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/cranberry — Cranberry Township, Butler County, at the I-79 and Turnpike interchange.
 * Places listed are checked public addresses; no testimonial, so the layout
 * shows none.
 */
const Cranberry = () => {
  return (
    <LocationPageLayout
      areaName="Cranberry Township"
      areaSlug="cranberry"
      metaTitle="Party Bus Rental Cranberry Township PA | Limos & Buses 2-30"
      metaDescription="Party bus and limo rental in Cranberry Township, PA, for proms, weddings, game days and nights out in Pittsburgh. Home and hotel pickups. Call (412) 385-3877."
      heroDescription="Party buses, mini buses and limos for Cranberry groups of 2 to 30, picked up at home or at a hotel and driven into Pittsburgh for a game, a concert, a wedding or prom night, then back again."
      landmarks={[
        "Seneca Valley Senior High School",
        "Cranberry Township Municipal Center and Public Library",
        "Cranberry Township Community Park",
        "UPMC Lemieux Sports Complex",
        "Route 19 (Perry Highway)",
        "I-79 and Pennsylvania Turnpike interchange",
      ]}
      neighborhoods={[
        "Cranberry Township",
        "Seven Fields",
        "Mars",
        "Adams Township",
        "Marshall Township",
        "Warrendale",
        "Zelienople",
        "Evans City",
      ]}
      popularEvents={[
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for Seneca Valley groups, with the policy in writing for parents.",
        },
        {
          name: "Game Days",
          description: "Penguins, Steelers and Pirates games without the long drive home or paying for several parking spots.",
        },
        {
          name: "Weddings",
          description: "Wedding party transport, plus guest shuttles from the hotels near the Route 19 and Turnpike interchange.",
        },
        {
          name: "Nights Out in the City",
          description: "Pickup in Cranberry, then the Strip District, the South Side or a Downtown show, and a ride home at the end.",
        },
      ]}
      nearbyAreas={[
        { name: "Wexford", slug: "wexford" },
        { name: "North Hills", slug: "north-hills" },
        { name: "Sewickley", slug: "sewickley" },
        { name: "Downtown Pittsburgh", slug: "downtown" },
      ]}
    />
  );
};

export default Cranberry;
