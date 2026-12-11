import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/monroeville — Monroeville, east of the city on the Parkway East and Route 22.
 * Places listed are checked public addresses; no testimonial, so the layout
 * shows none.
 */
const Monroeville = () => {
  return (
    <LocationPageLayout
      areaName="Monroeville"
      areaSlug="monroeville"
      metaTitle="Party Bus Rental Monroeville PA | Limos & Party Buses 2-30"
      metaDescription="Party bus and limo rental in Monroeville, PA, for proms, concerts, conventions and nights out in Pittsburgh. Pickups in Monroeville and Plum. (412) 385-3877."
      heroDescription="Party buses, mini buses and limos for Monroeville groups of 2 to 30, from Gateway prom nights to concerts at PPG Paints Arena and convention shuttles, with one chauffeur for the whole trip."
      landmarks={[
        "Gateway High School",
        "Monroeville Mall",
        "Monroeville Convention Center",
        "Monroeville Community Park",
        "Route 22 (William Penn Highway)",
        "Parkway East (I-376) and the Turnpike",
      ]}
      neighborhoods={[
        "Monroeville",
        "Plum",
        "Murrysville",
        "Penn Hills",
        "Wilkins Township",
        "Churchill",
        "Forest Hills",
        "Pitcairn",
      ]}
      popularEvents={[
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for Gateway groups, with the policy in writing for parents.",
        },
        {
          name: "Concerts and Penguins Games",
          description: "The Parkway East runs toward PPG Paints Arena, and the bus waits while you watch.",
        },
        {
          name: "Conventions and Expos",
          description: "Group shuttles between the Monroeville Convention Center, hotels and dinner.",
        },
        {
          name: "Nights Out in the City",
          description: "Pickup in Monroeville, then the South Side, the Strip District or Downtown, and a ride home at the end.",
        },
      ]}
      nearbyAreas={[
        { name: "Downtown Pittsburgh", slug: "downtown" },
        { name: "Oakland", slug: "oakland" },
        { name: "South Side", slug: "south-side" },
        { name: "Bethel Park", slug: "bethel-park" },
      ]}
    />
  );
};

export default Monroeville;
