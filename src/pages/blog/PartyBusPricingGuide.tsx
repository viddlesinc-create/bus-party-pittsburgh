import { Link } from "react-router-dom";
import BlogPostLayout from "@/components/BlogPostLayout";
import pricingGuideImg from "@/assets/blog-party-bus-pricing-guide.jpg";

/*
 * No prices of any kind on this site (owner's rule, Dec 2026): no dollar
 * figures, hourly rates, rate comparisons between vehicles, tip percentages,
 * surcharges or discounts. This post explains how a quote is put together and
 * sends readers to call. The URL is kept because the post already ranks.
 */
const PartyBusPricingGuide = () => {
  return (
    <BlogPostLayout
      title="How Much Does a Party Bus Cost in Pittsburgh? How Quotes Work"
      excerpt="Why Pitt Party Bus quotes every Pittsburgh booking individually, what decides your quote, what every booking includes and what to have ready when you call."
      category="Booking Guide"
      date="March 15, 2024"
      readTime="6 min read"
      author="Pittsburgh Party Bus Team"
      image={pricingGuideImg}
    >
      <h2>How Much Does a Party Bus Cost in Pittsburgh?</h2>
      <p>
        It is one of the most common questions we hear from groups planning a night out in the Steel City, and the
        honest answer is that it depends on your trip. Pitt Party Bus does not publish prices on this site. Every{" "}
        <Link to="/" className="text-primary hover:underline">Pittsburgh party bus rental</Link> is quoted
        individually, in writing, for the exact date, vehicle and hours you need. This guide explains what goes into
        that quote so you can plan your night and call with everything ready.
      </p>
      <p>
        Ready now? <Link to="/pricing" className="text-primary hover:underline">Request a free party bus quote</Link>{" "}
        or call (412) 385-3877.
      </p>

      <h2>Why We Quote Every Booking Individually</h2>
      <p>
        A Saturday in prom season and a Tuesday in February are different bookings, and so are a 12 passenger mini
        party bus and a 30 passenger bus. A single published figure would be wrong for most of the people reading it.
        A quote built on your actual date, route and headcount is the only accurate one, so that is what we give.
      </p>

      <h2>What Decides Your Quote</h2>

      <h3>1. The Vehicle</h3>
      <p>
        Your real headcount decides the vehicle. Our <Link to="/fleet" className="text-primary hover:underline">fleet</Link>{" "}
        runs from 12 and 14 passenger Ford mini party buses and a Denali SUV limo for up to 14, to party buses for 22,
        24, 26, 28 and 30 passengers. Count everyone who will ride before you call, and we will recommend the vehicle
        that fits rather than the biggest one available.
      </p>

      <h3>2. The Hours</h3>
      <p>
        The mini party buses and the Denali carry a 3-hour minimum and the party buses a 4-hour minimum. Most
        weddings, proms and nights out take four to six hours once photos, dinner and a couple of stops are counted,
        so plan on the time your event really takes rather than the minimum.
      </p>

      <h3>3. The Date</h3>
      <p>
        Friday and Saturday nights, prom season (April to June), wedding season (May to October) and New Year's Eve
        book up first. Weekday and off-season dates have the most vehicle availability, so tell us if your date can move.
      </p>

      <h3>4. The Route</h3>
      <p>
        Your pickup address, every stop in order and where the night ends all shape the booking, because the time on
        the road is part of it. Up to three stops are included in a standard booking.
      </p>

      <h2>What Every Booking Includes</h2>
      <ul>
        <li>A professional chauffeur</li>
        <li>Fuel, tolls and commercial insurance</li>
        <li>Sound system and LED lighting on every vehicle, with leather seating on the mini buses and Denali</li>
        <li>Ice, cups and cooler space, plus bottled water</li>
        <li>Red carpet service</li>
        <li>Up to three stops</li>
      </ul>
      <p>
        Optional extras, such as decorations or a longer route, are listed in your written quote if you want them, so
        nothing is added at the end of the night.
      </p>

      <h2>What to Have Ready When You Call</h2>
      <ul>
        <li>Event date, start time and end time</li>
        <li>Number of passengers</li>
        <li>Pickup address, every stop and the final drop-off</li>
        <li>Type of event</li>
        <li>Any special requests</li>
      </ul>
      <p>
        Our guide to <Link to="/blog/accurate-party-bus-estimate" className="text-primary hover:underline">getting an
        accurate party bus quote</Link> goes through each of these in more detail.
      </p>

      <h2>Planning Tips</h2>

      <h3>Book Early</h3>
      <p>
        Reserve two to three months ahead for prom weekends and Saturdays in wedding season. Two to four weeks is
        usually enough for other dates.
      </p>

      <h3>Right-Size Your Vehicle</h3>
      <p>
        A bus one size too small means a cramped night, and one size too big is more vehicle than you need. Your real
        headcount is the most useful number you can bring to the call.
      </p>

      <h3>Book the Hours You Need</h3>
      <p>
        If you think the night may run long, add the extra hour when you book. It is then confirmed in your quote from
        the start and you are not watching the clock.
      </p>

      <h2>Why Groups Book a Party Bus</h2>
      <ul>
        <li>No designated driver needed</li>
        <li>The group stays together all night</li>
        <li>No parking at venues or stadiums</li>
        <li>Music and lighting on the road</li>
        <li>A professional chauffeur who knows Pittsburgh traffic</li>
      </ul>

      <h2>Get Your Quote</h2>
      <p>
        Call (412) 385-3877 with your date, headcount and stops, or{" "}
        <Link to="/pricing" className="text-primary hover:underline">request a free quote online</Link>, and we will
        send a written quote for your exact trip. Still planning? See our{" "}
        <Link to="/events" className="text-primary hover:underline">event transportation in Pittsburgh</Link> options.
      </p>
    </BlogPostLayout>
  );
};

export default PartyBusPricingGuide;
