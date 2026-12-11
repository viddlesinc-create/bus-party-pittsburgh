import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/wexford — restored Dec 2026 (it ranked on page one as a WordPress
 * URL and was being 301ed to /locations/north-hills). Places listed are
 * checked public addresses; no testimonial, so the layout shows none.
 */
const Wexford = () => {
  return (
    <LocationPageLayout
      areaName="Wexford"
      areaSlug="wexford"
      metaTitle="Party Bus Rental Wexford PA | Limos & Party Buses for 2-30"
      metaDescription="Party bus and limo rental in Wexford, PA, for proms, weddings and nights out in Pittsburgh. Pickups across Wexford, Pine and McCandless. Call (412) 385-3877."
      heroDescription="Party buses, mini buses and limos for Wexford groups of 2 to 30, picked up at home and driven into Pittsburgh for a concert, a game, a wedding or prom night, then back again."
      landmarks={[
        "North Allegheny Senior High School",
        "Wexford Plaza on Perry Highway",
        "Franklin Village on Wexford Bayne Road",
        "Pine Community Center",
        "North Park and North Park Lodge",
        "Perry Highway (US 19)",
      ]}
      neighborhoods={[
        "Wexford",
        "Pine Township",
        "McCandless",
        "Franklin Park",
        "Marshall Township",
        "Bradford Woods",
        "Richland Township",
        "Allison Park",
      ]}
      popularEvents={[
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for North Allegheny and Pine-Richland groups, with the policy in writing for parents.",
        },
        {
          name: "Weddings",
          description: "Wedding party transport and guest shuttles between North Hills homes, hotels and venues such as North Park Lodge.",
        },
        {
          name: "Nights Out in the City",
          description: "Pickup in Wexford, then the Strip District, the South Side or a Downtown show, and a ride home at the end.",
        },
        {
          name: "Game Days",
          description: "Steelers, Pirates and Penguins games without hunting for North Shore or Downtown parking.",
        },
      ]}
      nearbyAreas={[
        { name: "North Hills", slug: "north-hills" },
        { name: "Downtown Pittsburgh", slug: "downtown" },
        { name: "Mt. Lebanon", slug: "mt-lebanon" },
        { name: "Cranberry Township", slug: "cranberry" },
      ]}
    />
  );
};

export default Wexford;
