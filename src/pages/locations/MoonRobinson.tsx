import LocationPageLayout from "@/components/LocationPageLayout";

/**
 * /locations/moon-robinson — Moon and Robinson Townships, west of the city on the Parkway West.
 * Places listed are checked public addresses; no testimonial, so the layout
 * shows none.
 */
const MoonRobinson = () => {
  return (
    <LocationPageLayout
      areaName="Moon and Robinson"
      areaSlug="moon-robinson"
      metaTitle="Party Bus Rental Moon & Robinson Township PA | Airport Rides"
      metaDescription="Party bus and limo rental in Moon and Robinson Township, PA: airport pickups, proms, UPMC Events Center shows and nights out in Pittsburgh. (412) 385-3877."
      heroDescription="Party buses, mini buses and limos for groups of 2 to 30 in Moon and Robinson Township, from Pittsburgh International Airport arrivals to prom nights and shows at the UPMC Events Center."
      landmarks={[
        "Pittsburgh International Airport",
        "Robert Morris University and the UPMC Events Center",
        "Moon Area High School",
        "Montour High School",
        "Robinson Town Centre and The Mall at Robinson",
        "Settlers Ridge",
      ]}
      neighborhoods={[
        "Moon Township",
        "Robinson Township",
        "Coraopolis",
        "Kennedy Township",
        "North Fayette",
        "Crescent Township",
        "Findlay Township",
        "Imperial",
      ]}
      popularEvents={[
        {
          name: "Airport Pickups",
          description: "Group arrivals at Pittsburgh International Airport for weddings, business trips and bachelor weekends.",
        },
        {
          name: "Prom Night",
          description: "Dry-vehicle prom transportation for Moon Area and Montour groups, with the policy in writing for parents.",
        },
        {
          name: "Concerts and Games",
          description: "Shows and Robert Morris games at the UPMC Events Center, or a trip into the city for the Steelers or Penguins.",
        },
        {
          name: "Nights Out in the City",
          description: "Meet near Robinson Town Centre, ride through the Fort Pitt Tunnel, and get dropped home at the end.",
        },
      ]}
      nearbyAreas={[
        { name: "Sewickley", slug: "sewickley" },
        { name: "Downtown Pittsburgh", slug: "downtown" },
        { name: "South Side", slug: "south-side" },
        { name: "Mt. Lebanon", slug: "mt-lebanon" },
      ]}
    />
  );
};

export default MoonRobinson;
