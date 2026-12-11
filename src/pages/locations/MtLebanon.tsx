import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/mt-lebanon — restored Dec 2026 (it was being 301ed to
 * /locations/south-hills). Places listed are checked public addresses; no
 * testimonial, so the layout shows none.
 */
const MtLebanon = () => {
  return (
    <LocationPageLayout
      areaName="Mt. Lebanon"
      areaSlug="mt-lebanon"
      metaTitle="Party Bus Rental Mt. Lebanon PA | Limos & Party Buses"
      metaDescription="Party bus and limo rental in Mt. Lebanon, PA, for proms, weddings and nights out in Pittsburgh. Home pickups and Uptown pickups. Call (412) 385-3877 today."
      heroDescription="Party buses, mini buses and limos for Mt. Lebanon groups of 2 to 30, picked up at home or near Washington Road and driven through the Liberty Tunnel into Pittsburgh, then back again."
      landmarks={[
        "Mt. Lebanon High School on Cochran Road",
        "Uptown Mt. Lebanon on Washington Road",
        "Galleria of Mt. Lebanon",
        "Mt. Lebanon Public Library",
        "Lebanon Shops on Mt. Lebanon Boulevard",
        "Liberty Tunnel route to Downtown",
      ]}
      neighborhoods={[
        "Mt. Lebanon",
        "Dormont",
        "Castle Shannon",
        "Upper St. Clair",
        "Bethel Park",
        "Scott Township",
        "Baldwin",
        "Peters Township",
      ]}
      popularEvents={[
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for Mt. Lebanon and other South Hills schools, with the policy in writing for parents.",
        },
        {
          name: "Weddings",
          description: "Wedding party transport and guest shuttles between South Hills homes, hotels and Pittsburgh venues.",
        },
        {
          name: "Dinner, Then the City",
          description: "Start with dinner Uptown, then the South Side, the Strip District or a Downtown show, and a ride home at the end.",
        },
        {
          name: "Game Days",
          description: "Steelers, Pirates and Penguins games without the Liberty Tunnel drive and North Shore parking.",
        },
      ]}
      nearbyAreas={[
        { name: "South Hills", slug: "south-hills" },
        { name: "Downtown Pittsburgh", slug: "downtown" },
        { name: "Bethel Park", slug: "bethel-park" },
        { name: "Wexford", slug: "wexford" },
      ]}
    />
  );
};

export default MtLebanon;
