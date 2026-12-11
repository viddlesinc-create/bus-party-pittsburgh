import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/sewickley — Sewickley and the Quaker Valley communities along the Ohio River.
 * Places listed are checked public addresses; no testimonial, so the layout
 * shows none.
 */
const Sewickley = () => {
  return (
    <LocationPageLayout
      areaName="Sewickley"
      areaSlug="sewickley"
      metaTitle="Party Bus Rental Sewickley PA | Limos & Party Buses for 2-30"
      metaDescription="Party bus and limo rental in Sewickley, PA, for proms, weddings and nights out in Pittsburgh. Pickups in the village and Sewickley Heights. Call (412) 385-3877."
      heroDescription="Party buses, mini buses and limos for Sewickley groups of 2 to 30, picked up at home or in the village and driven along the Ohio River into Pittsburgh, or across the bridge to the airport."
      landmarks={[
        "Quaker Valley High School",
        "Beaver Street in Sewickley Village",
        "Sewickley Heights Borough Park",
        "Sewickley Bridge to Moon Township",
        "Ohio River Boulevard (Route 65)",
        "North Shore stadiums on the way into the city",
      ]}
      neighborhoods={[
        "Sewickley",
        "Sewickley Heights",
        "Edgeworth",
        "Osborne",
        "Glen Osborne",
        "Leetsdale",
        "Bell Acres",
        "Aleppo Township",
      ]}
      popularEvents={[
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for Quaker Valley groups, with the policy in writing for parents.",
        },
        {
          name: "Weddings",
          description: "Wedding party transport and guest shuttles, with smaller vehicles for narrow or hilly venue roads.",
        },
        {
          name: "Dinner in the Village",
          description: "Start with dinner on Beaver Street, then head into the city, with the bus meeting the group nearby.",
        },
        {
          name: "Game Days",
          description: "Ohio River Boulevard leads toward the North Shore, so Steelers and Pirates games are a short ride.",
        },
      ]}
      nearbyAreas={[
        { name: "Moon and Robinson", slug: "moon-robinson" },
        { name: "Cranberry Township", slug: "cranberry" },
        { name: "North Hills", slug: "north-hills" },
        { name: "Downtown Pittsburgh", slug: "downtown" },
      ]}
    />
  );
};

export default Sewickley;
