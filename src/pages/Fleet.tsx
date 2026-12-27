import { MetaTags } from "@/components/MetaTags";
import { LastUpdated } from "@/components/LastUpdated";
import { ComparisonTable } from "@/components/ComparisonTable";
import { StructuredData, serviceSchema, breadcrumbSchema } from "@/components/StructuredData";
import { FAQSection } from "@/components/FAQSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FLEET_FAQS } from "@/data/faqs";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InternalLinkCTA } from "@/components/InternalLinkCTA";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { 
  Users, 
  CheckCircle,
  Phone,
  Calendar,
  Receipt
} from "lucide-react";
import { useLoaderData } from "@/lib/use-loader-data";
import { FleetData } from "@/loaders/fleet";

// Party Buses
import partyBus30Ext from "@/assets/party-bus-30-passenger-exterior.jpg";
import partyBus30Int from "@/assets/party-bus-30-passenger-interior.jpg";
import partyBus28Ext from "@/assets/party-bus-28-passenger-exterior.jpg";
import partyBus28Int from "@/assets/party-bus-28-passenger-interior.jpg";
import partyBus26Ext from "@/assets/party-bus-26-passenger-exterior.jpg";
import partyBus26Int from "@/assets/party-bus-26-passenger-interior.jpg";
import partyBus24Ext from "@/assets/party-bus-24-passenger-exterior.jpg";
import partyBus24Int from "@/assets/party-bus-24-passenger-interior.jpg";
import partyBus22Ext from "@/assets/party-bus-22-passenger-exterior.jpg";
import partyBus22Int from "@/assets/party-bus-22-passenger-interior.jpg";

// Mini Party Buses
import miniPartyBus12Ext from "@/assets/mini-party-bus-12-passenger-exterior.jpg";
import miniPartyBus12Int from "@/assets/mini-party-bus-12-passenger-interior.jpg";
import miniPartyBus14Ext from "@/assets/mini-party-bus-14-passenger-exterior.jpg";
import miniPartyBus14Int from "@/assets/mini-party-bus-14-passenger-interior.jpg";

// Limousines
import limoLincolnExt from "@/assets/limousine-lincoln-towncar-exterior.jpg";
import limoLincolnInt from "@/assets/limousine-lincoln-towncar-interior.jpg";
import limoDenaliExt from "@/assets/limousine-denali-exterior.jpg";
import limoDenaliInt from "@/assets/limousine-denali-interior.jpg";

// Shuttle Service
import shuttle23Ext from "@/assets/shuttle-bus-23-passenger-exterior.jpg";
import shuttle23Int from "@/assets/shuttle-bus-23-passenger-interior.jpg";
import shuttle14Ext from "@/assets/shuttle-bus-14-passenger-exterior.jpg";

// Private Car
import expeditionExt from "@/assets/private-car-expedition-exterior.jpg";
import expeditionInt from "@/assets/private-car-expedition-interior.jpg";
import continentalExt from "@/assets/private-car-lincoln-continental-exterior.jpg";
import continentalInt from "@/assets/private-car-lincoln-continental-interior.jpg";

const CATEGORY_LABELS: Record<string, string> = {
  partyBuses: "Party bus",
  miniPartyBuses: "Mini party bus",
  limousines: "Limousine",
  shuttleService: "Luxury shuttle",
  privateCar: "Private car",
};

const CATEGORY_BEST_FOR: Record<string, string> = {
  partyBuses: "Weddings, proms, large groups",
  miniPartyBuses: "Small groups, short trips",
  limousines: "Formal arrivals, airport runs",
  shuttleService: "Guest shuttles, corporate loops",
  privateCar: "Executive and airport transfers",
};

const Fleet = () => {
  // Get SSR data if available (for meta tags during SSR)
  const { data: ssrData } = useLoaderData<FleetData>();
  
  // Capacities and features match the operator's own vehicle pages at
  // redcarpet.limo (checked Dec 11 2026). Re-check there before adding a feature.
  const fleetCategories = {
    partyBuses: [
      {
        id: 1,
        name: "30 Passenger Party Bus",
        capacity: "Up to 30 Passengers",
        images: [partyBus30Ext, partyBus30Int],
        features: [
          "Seating for up to 30 passengers",
          "Sound system with Bluetooth connectivity",
          "LED ambient lighting throughout the cabin",
          "Climate-controlled interior",
          "Tinted windows for privacy",
          "Open layout"
        ],
        description: "Our largest party bus, with an open layout for big celebrations and events."
      },
      {
        id: 2,
        name: "28 Passenger Party Bus",
        capacity: "Up to 28 Passengers",
        images: [partyBus28Ext, partyBus28Int],
        features: [
          "Seating for up to 28 passengers",
          "High-quality sound system with multiple audio options",
          "Custom LED lighting",
          "Smooth suspension",
          "Professional chauffeur"
        ],
        description: "A large party bus that suits weddings, proms, and corporate events."
      },
      {
        id: 3,
        name: "26 Passenger Party Bus",
        capacity: "Up to 26 Passengers",
        images: [partyBus26Ext, partyBus26Int],
        features: [
          "Seating for up to 26 passengers",
          "Premium sound system",
          "LED interior lighting",
          "Climate-controlled cabin",
          "Privacy-tinted windows"
        ],
        description: "Great mid-size option for birthday parties, bachelor/bachelorette parties, and special occasions."
      },
      {
        id: 4,
        name: "24 Passenger Party Bus",
        capacity: "Up to 24 Passengers",
        images: [partyBus24Ext, partyBus24Int],
        features: [
          "Seating for up to 24 passengers",
          "Sound system with Bluetooth",
          "LED lighting accents",
          "Professionally maintained inside and out"
        ],
        description: "Perfect size for medium groups wanting a party atmosphere. Ideal for nights out and celebrations."
      },
      {
        id: 5,
        name: "22 Passenger Party Bus",
        capacity: "Up to 22 Passengers",
        images: [partyBus22Ext, partyBus22Int],
        features: [
          "Seating for up to 22 passengers",
          "High-quality sound system",
          "Ambient LED lighting",
          "Climate-controlled interior",
          "Professional chauffeur"
        ],
        description: "Our smallest full-size party bus, for smaller celebrations that still want a party bus."
      }
    ],
    miniPartyBuses: [
      {
        id: 6,
        name: "12 Passenger Ford Mini Party Bus",
        capacity: "12 Passengers",
        images: [miniPartyBus12Ext, miniPartyBus12Int],
        features: [
          "Leather seating with ample legroom",
          "High-quality audio system",
          "Ambient LED lighting",
          "Smooth suspension",
          "Professional chauffeur"
        ],
        description: "Compact party bus perfect for intimate celebrations and small group outings."
      },
      {
        id: 7,
        name: "14 Passenger Ford Mini Party Bus",
        capacity: "14 Passengers",
        images: [miniPartyBus14Ext, miniPartyBus14Int],
        features: [
          "Leather wrap-around seating",
          "LED mood lighting",
          "Premium sound system with Bluetooth",
          "Climate-controlled interior",
          "Tinted windows"
        ],
        description: "Ideal for small parties, wine tours, and intimate gatherings."
      }
    ],
    limousines: [
      {
        id: 8,
        name: "Lincoln Town Car",
        capacity: "Up to 6 Passengers",
        images: [limoLincolnExt, limoLincolnInt],
        features: [
          "Leather seating",
          "Smooth, quiet ride",
          "Tinted windows",
          "Dual-zone climate control",
          "Professional chauffeur"
        ],
        description: "Classic elegance for airport transfers, weddings, and special occasions."
      },
      {
        id: 9,
        name: "Denali SUV Limo",
        capacity: "Up to 14 Passengers",
        images: [limoDenaliExt, limoDenaliInt],
        features: [
          "Premium leather seating",
          "LED accent lighting",
          "Sound system with Bluetooth",
          "Climate-controlled cabin",
          "Professional chauffeur"
        ],
        description: "Luxury SUV limousine perfect for executive travel and VIP occasions."
      }
    ],
    shuttleService: [
      {
        id: 10,
        name: "23 Passenger Luxury Shuttle",
        capacity: "Up to 23 Passengers",
        images: [shuttle23Ext, shuttle23Int],
        features: [
          "Seating with generous legroom",
          "Climate-controlled interior",
          "Large windows",
          "Professional chauffeur"
        ],
        description: "Perfect for airport shuttles, corporate events, and group transportation. Ask about split packages!"
      },
      {
        id: 11,
        name: "14 Passenger Shuttle",
        capacity: "Up to 14 Passengers",
        images: [shuttle14Ext],
        features: [
          "Comfortable interior for short or long trips",
          "Climate-controlled cabin",
          "Easy entry and exit",
          "Professional chauffeur"
        ],
        description: "Ideal for smaller group transportation, airport transfers, and corporate shuttle needs."
      }
    ],
    privateCar: [
      {
        id: 12,
        name: "Ford Expedition",
        capacity: "Up to 6 Passengers",
        images: [expeditionExt, expeditionInt],
        features: [
          "Large interior with room for luggage",
          "Climate-controlled cabin",
          "Smooth ride with modern safety systems",
          "Professional chauffeur"
        ],
        description: "Executive SUV service for airport transfers, corporate travel, and private transportation."
      },
      {
        id: 13,
        name: "Lincoln Continental",
        capacity: "Up to 3 Passengers",
        images: [continentalExt, continentalInt],
        features: [
          "Premium leather seats",
          "Quiet, steady ride",
          "Adjustable climate control",
          "Professional chauffeur"
        ],
        description: "Elegant sedan service for business executives, airport transportation, and professional needs."
      }
    ]
  };

  const VehicleCard = ({ vehicle }: { vehicle: any }) => (
    <Card className="border-border shadow-card-custom hover:shadow-party transition-all duration-300 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-4 p-6">
        <div className="space-y-4">
          {vehicle.images.map((image: string, idx: number) => (
            <img 
              key={idx}
              src={image} 
              alt={`${vehicle.name} - View ${idx + 1}`}
              className="w-full h-48 object-cover rounded-lg"
              loading="lazy"
              width="400"
              height="300"
            />
          ))}
        </div>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{vehicle.name}</h3>
            <div className="flex items-center text-muted-foreground mb-4">
              <Users className="h-5 w-5 mr-2" />
              <span className="text-lg font-semibold">{vehicle.capacity}</span>
            </div>
            <p className="text-muted-foreground">{vehicle.description}</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Features:</h4>
            <div className="grid grid-cols-1 gap-2">
              {vehicle.features.map((feature: string, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Button variant="accent" className="w-full shadow-glow" asChild>
            <Link to="/contact">
              <Calendar className="mr-2 h-4 w-4" />
              Get Quote for This Vehicle
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <MetaTags 
        title="Party Bus Fleet Pittsburgh | 2 to 30 Passenger Vehicles"
        description="See our Pittsburgh fleet: 22 to 30 passenger party buses, 12 and 14 passenger mini buses, a Denali SUV limo, shuttles and private cars, with photos."
        canonical="/fleet"
      />
      <StructuredData data={serviceSchema({
        name: "Party Bus & Limousine Fleet",
        description: "Premium party bus and limousine rental fleet serving Pittsburgh, PA"
      })} />
      <StructuredData data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Fleet", url: "/fleet" }
      ])} />
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Fleet", url: "/fleet" }]} />
        <LastUpdated />
      </div>
      
      {/* Hero Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Pittsburgh Party Bus Fleet — 2 to 30 Passenger Vehicles
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
            Looking for a party bus rental in Pittsburgh? Explore our fleet, from 12 and 14 passenger mini party buses 
            to party buses for 22 to 30 guests. Perfect for any <Link to="/events" className="text-white hover:underline font-semibold">event</Link>. 
            All vehicles serve the entire <Link to="/locations" className="text-white hover:underline font-semibold">Pittsburgh area</Link> with 
            <Link to="/pricing" className="text-white hover:underline font-semibold">quotes built for your date</Link>. 
            Read our <Link to="/blog/party-bus-vs-limo" className="text-white hover:underline font-semibold">party bus vs limo guide</Link> to 
            choose the right vehicle.
          </p>
          <Button variant="accent" size="xl" className="shadow-glow" asChild>
            <a href="tel:+14123853877">
              <Phone className="mr-2 h-5 w-5" />
              Call (412) 385-3877
            </a>
          </Button>
        </div>
      </section>

      {/* Fleet Categories */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="party" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-12">
              <TabsTrigger value="party" className="text-sm md:text-base">PARTY BUSES</TabsTrigger>
              <TabsTrigger value="mini" className="text-sm md:text-base">MINI PARTY BUSES</TabsTrigger>
              <TabsTrigger value="limo" className="text-sm md:text-base">LIMOUSINES</TabsTrigger>
              <TabsTrigger value="shuttle" className="text-sm md:text-base">SHUTTLE SERVICE</TabsTrigger>
              <TabsTrigger value="private" className="text-sm md:text-base">PRIVATE CAR</TabsTrigger>
            </TabsList>
            
            <TabsContent value="party" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">PARTY BUSES</h2>
                <p className="text-xl text-muted-foreground">22-30 Passengers</p>
              </div>
              {fleetCategories.partyBuses.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </TabsContent>
            
            <TabsContent value="mini" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">MINI PARTY BUSES</h2>
                <p className="text-xl text-muted-foreground">Perfect for intimate celebrations</p>
              </div>
              {fleetCategories.miniPartyBuses.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </TabsContent>
            
            <TabsContent value="limo" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">LIMOUSINES</h2>
                <p className="text-xl text-muted-foreground">Classic luxury transportation</p>
                <p className="text-muted-foreground mt-2">
                  Need room for a bigger group? See <Link to="/limo-bus-rental" className="text-accent hover:underline">limo bus rental</Link>.
                </p>
              </div>
              {fleetCategories.limousines.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </TabsContent>
            
            <TabsContent value="shuttle" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">SHUTTLE SERVICE</h2>
                <p className="text-xl text-muted-foreground">Up to 23 Passengers</p>
                <p className="text-sm text-muted-foreground italic mt-2">*Ask about our split packages to accommodate your shuttle needs!</p>
              </div>
              {fleetCategories.shuttleService.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </TabsContent>
            
            <TabsContent value="private" className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">PRIVATE CAR</h2>
                <p className="text-xl text-muted-foreground">Executive transportation</p>
              </div>
              {fleetCategories.privateCar.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Party Buses by Passenger Count Section */}
      <section className="py-20 bg-background" id="passenger-count">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Party Buses by Passenger Count
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Not sure what size party bus you need? Use our guide below to find the perfect vehicle for your group.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 10-12 Passengers */}
            <Card className="border-border shadow-card-custom hover:shadow-party transition-all duration-300" id="10-passenger">
              <CardHeader className="text-center bg-hero-gradient rounded-t-lg">
                <div className="mx-auto mb-2 p-3 bg-white/20 rounded-full w-fit">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-primary-foreground">12 Passenger Mini Party Bus</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Rental Minimum</span>
                  <span className="text-2xl font-bold text-accent">3-hour min</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Perfect for small groups, intimate celebrations, wine tours, and birthday parties.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    3-hour minimum rental
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    LED lighting & sound system
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Leather seating
                  </li>
                </ul>
                <Button variant="hero" className="w-full" asChild>
                  <Link to="/contact">Get Quote for 12 Passengers</Link>
                </Button>
              </CardContent>
            </Card>

            {/* 14-15 Passengers */}
            <Card className="border-border shadow-card-custom hover:shadow-party transition-all duration-300" id="15-passenger">
              <CardHeader className="text-center bg-hero-gradient rounded-t-lg">
                <div className="mx-auto mb-2 p-3 bg-white/20 rounded-full w-fit">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-primary-foreground">14 Passenger Mini Party Bus</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Rental Minimum</span>
                  <span className="text-2xl font-bold text-accent">3-hour min</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Ideal for medium groups wanting extra space. Great for bachelor/bachelorette parties, prom groups, and nights out in Pittsburgh.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    3-hour minimum rental
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Premium sound with Bluetooth
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Climate control
                  </li>
                </ul>
                <Button variant="hero" className="w-full" asChild>
                  <Link to="/contact">Get Quote for 14 Passengers</Link>
                </Button>
              </CardContent>
            </Card>

            {/* 20-22 Passengers */}
            <Card className="border-border shadow-card-custom hover:shadow-party transition-all duration-300" id="20-passenger">
              <CardHeader className="text-center bg-hero-gradient rounded-t-lg">
                <div className="mx-auto mb-2 p-3 bg-white/20 rounded-full w-fit">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-primary-foreground">22 &amp; 24 Passenger Party Buses</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Rental Minimum</span>
                  <span className="text-2xl font-bold text-accent">4-hour min</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Our most popular size for weddings, corporate events, and larger celebrations.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    4-hour minimum rental
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    LED lighting
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Sound system with Bluetooth
                  </li>
                </ul>
                <Button variant="hero" className="w-full" asChild>
                  <Link to="/contact">Get Quote for 22-24 Passengers</Link>
                </Button>
              </CardContent>
            </Card>

            {/* 24-26 Passengers */}
            <Card className="border-border shadow-card-custom hover:shadow-party transition-all duration-300" id="25-passenger">
              <CardHeader className="text-center bg-hero-gradient rounded-t-lg">
                <div className="mx-auto mb-2 p-3 bg-white/20 rounded-full w-fit">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-primary-foreground">26 &amp; 28 Passenger Party Buses</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Rental Minimum</span>
                  <span className="text-2xl font-bold text-accent">4-hour min</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Perfect for larger wedding parties, birthday celebrations, and group outings.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    4-hour minimum rental
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Premium sound system
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Custom LED lighting
                  </li>
                </ul>
                <Button variant="hero" className="w-full" asChild>
                  <Link to="/contact">Get Quote for 26-28 Passengers</Link>
                </Button>
              </CardContent>
            </Card>

            {/* 28-30 Passengers */}
            <Card className="border-border shadow-card-custom hover:shadow-party transition-all duration-300 md:col-span-2 lg:col-span-1" id="30-passenger">
              <CardHeader className="text-center bg-accent rounded-t-lg">
                <Badge className="absolute -top-2 left-4 bg-primary text-primary-foreground">Largest Available</Badge>
                <div className="mx-auto mb-2 p-3 bg-white/20 rounded-full w-fit mt-4">
                  <Users className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle className="text-accent-foreground">30 Passenger Party Bus</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground">Rental Minimum</span>
                  <span className="text-2xl font-bold text-accent">4-hour min</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Our largest party bus, for big celebrations. Ideal for large weddings, corporate groups, and major events in Pittsburgh.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    4-hour minimum rental
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Sound system with Bluetooth
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                    Open layout
                  </li>
                </ul>
                <Button variant="accent" className="w-full shadow-glow" asChild>
                  <Link to="/contact">Get Quote for 30 Passengers</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Rental minimums card */}
            <Card className="border-border shadow-luxury bg-muted/30">
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 p-3 bg-hero-gradient rounded-full w-fit">
                  <Receipt className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Rental Minimums</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">12 or 14 passenger mini bus</span>
                    <span className="text-accent font-bold">3-hour minimum</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Denali SUV limo</span>
                    <span className="text-accent font-bold">3-hour minimum</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">22 to 26 passenger party bus</span>
                    <span className="text-accent font-bold">4-hour minimum</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">28 or 30 passenger party bus</span>
                    <span className="text-accent font-bold">4-hour minimum</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-6" asChild>
                  <Link to="/pricing">Get a Free Quote</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-border shadow-card-custom">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                  <CheckCircle className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>All Vehicles Include</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Professional chauffeur</li>
                  <li>Fuel and tolls included</li>
                  <li>Ice, cups, and napkins</li>
                  <li>Red carpet service</li>
                  <li>Complimentary water</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center border-border shadow-card-custom">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                  <CheckCircle className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Premium Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>LED lighting systems</li>
                  <li>Premium sound systems</li>
                  <li>Climate control</li>
                  <li>Bluetooth connectivity</li>
                  <li>Tinted windows</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center border-border shadow-card-custom">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-hero-gradient rounded-full w-fit">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Safety First</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-muted-foreground">
                  <li>DOT certified vehicles</li>
                  <li>Licensed chauffeurs</li>
                  <li>Full insurance coverage</li>
                  <li>Regular maintenance</li>
                  <li>Safety inspections</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Blog Posts Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Helpful Resources for Choosing Your Vehicle
            </h2>
            <p className="text-xl text-muted-foreground">
              Read our expert guides to make the best transportation decision
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/blog/party-bus-vs-limo" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">Party Bus vs Limo: Which is Right for You?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Compare party buses and limousines to find the perfect vehicle for your Pittsburgh event. Learn about capacity, amenities, and experience differences.</p>
                </CardContent>
              </Card>
            </Link>
            <Link to="/blog/party-bus-safety-tips" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">Party Bus Safety Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">Learn what to look for when choosing a safe, reliable party bus rental company. Essential safety information for your peace of mind.</p>
                </CardContent>
              </Card>
            </Link>
            <Link to="/blog/party-bus-pricing-guide" className="group">
              <Card className="h-full border-border shadow-card-custom hover:shadow-party transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">How Party Bus Quotes Work</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">What decides a party bus quote in Pittsburgh and what every booking includes.</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <InternalLinkCTA 
        title="Ready to Reserve Your Vehicle?"
        description="Get an instant quote and reserve your perfect party bus or limousine today. Browse our event services to see which vehicle fits your celebration best."
        primaryLink={{ text: "Get Free Quote", href: "/contact" }}
        secondaryLink={{ text: "View Event Services", href: "/events" }}
        bgClass="bg-accent"
      />

      {/* Quick Links Section */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            <Link to="/pricing" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">Get a Quote →</h3>
                <p className="text-sm text-muted-foreground">How your quote is built</p>
              </div>
            </Link>
            <Link to="/events" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">Event Services →</h3>
                <p className="text-sm text-muted-foreground">Perfect for any occasion</p>
              </div>
            </Link>
            <Link to="/blog" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">Planning Tips →</h3>
                <p className="text-sm text-muted-foreground">Expert event guides</p>
              </div>
            </Link>
            <Link to="/faqs" className="group">
              <div className="p-6 border border-border rounded-lg hover:border-primary hover:shadow-card-custom transition-all text-center">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary">FAQs →</h3>
                <p className="text-sm text-muted-foreground">Common questions answered</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Rows are derived from fleetCategories, the same data the vehicle cards
          above render, so the table cannot list a vehicle we do not operate. */}
      <section className="py-14 bg-muted/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Compare the fleet</h2>
          <ComparisonTable
            caption="Every Pitt Party Bus vehicle available in Pittsburgh, PA, by capacity and category."
            columns={["Vehicle", "Capacity", "Category", "Best for"]}
            rows={Object.entries(fleetCategories).flatMap(([category, vehicles]) =>
              vehicles.map((v: { name: string; capacity: string; bestFor?: string }) => [
                v.name,
                v.capacity,
                CATEGORY_LABELS[category] ?? category,
                v.bestFor ?? CATEGORY_BEST_FOR[category] ?? "Group transportation",
              ])
            )}
          />
        </div>
      </section>

      <ExperienceSection page="fleet" heading="How we pick vehicles" />

      <FAQSection
        faqs={FLEET_FAQS}
        heading="Choosing the right vehicle"
        intro="How to size a party bus for your group, answered in detail."
      />

      <Footer />
    </div>
  );
};

export default Fleet;