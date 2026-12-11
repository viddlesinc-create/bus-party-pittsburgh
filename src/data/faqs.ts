/**
 * FAQ copy — the single source for both the visible accordions and the FAQPage
 * JSON-LD. Rendered through <FAQSection>, which emits both from the same array.
 *
 * Rules enforced by scripts/validate-seo.mjs:
 *   - every answer is 100-200 words
 *   - every answer names "Pitt Party Bus" and "Pittsburgh"
 *   - no duplicate questions within a page
 *
 * No dollar amounts, deposit percentages or discount promises. Bookings are
 * fulfilled by a partner operator whose rates are quoted per booking, so the
 * site describes what drives the price and sends people to call for a quote.
 * validate-seo.mjs fails the build on any dollar figure.
 */
export interface Faq {
  question: string;
  answer: string;
}

export const EVENTS_FAQS: Faq[] = [
  {
    question: "How many hours should I book a party bus for a wedding?",
    answer:
      "Most Pittsburgh weddings book Pitt Party Bus for five to six hours, and the shape of the day decides it rather than the ceremony length. A typical booking covers getting the wedding party from the hotel to the ceremony, holding through photos at a spot like Point State Park or the North Shore, then running guests to the reception. If you want the bus for the send-off as well, add an hour or two at the back end. Because we quote hourly, an extra hour booked up front is a known cost rather than a surprise, and it is far simpler than booking a second vehicle later. Build in a buffer for photos running long, which they usually do. If your ceremony and reception share a venue, four hours often covers it comfortably.",
  },
  {
    question: "Can one party bus handle both the wedding party and guests?",
    answer:
      "Usually not in one trip, and trying to make it work is the most common planning mistake we see in Pittsburgh. A wedding party of ten to fourteen fits comfortably in a mid-size bus, but a guest shuttle for sixty people needs multiple runs. What most Pitt Party Bus clients do instead is run the bus in shifts: the wedding party first, then two or three loops between the hotel block and the venue for guests. That works when the two locations are close, which they often are downtown or in the South Hills. If the venue is thirty minutes out, shifts eat the evening and a second vehicle makes more sense. Tell us the guest count and both addresses when you ask for a quote and we will tell you honestly which of the two works better for your timing.",
  },
  {
    question: "What is the alcohol policy for prom and graduation bookings?",
    answer:
      "No alcohol, and it is not negotiable on a student booking. For proms and graduations, Pitt Party Bus runs a strictly dry vehicle regardless of any individual passenger's age, and the chauffeur has the authority to end the trip and return the group to the pickup point if alcohol appears on board. Parents booking Pittsburgh prom transportation regularly ask us to put this in writing, and we will. On adult bookings the policy differs: passengers twenty-one and over may bring their own alcohol, we supply ice, cups and cooler space, and the chauffeur checks IDs and may refuse service to anyone visibly intoxicated. We do not sell alcohol on any booking. If your group is mixed ages, the dry policy applies to the whole vehicle, because a chauffeur cannot police individual seats while driving.",
  },
  {
    question: "How far in advance do I need to book for prom season?",
    answer:
      "Six to eight weeks for prom, and that is not padding. Pittsburgh prom season runs April through June and the region's high schools cluster their dates into a handful of Saturdays, so Pitt Party Bus sells out those specific nights well before the surrounding weekends fill. Wedding season is similar between May and October, and New Year's Eve is the single hardest night of the year to book late. For an ordinary Friday or Saturday outside those windows, two to four weeks is comfortable, and we frequently have same-day availability midweek. The practical advice: as soon as your school announces the prom date, call. A deposit holds the vehicle, and it is far easier to adjust the pickup time on a confirmed booking than to find a bus three weeks out.",
  },
  {
    question: "Do you handle corporate events and conference transportation?",
    answer:
      "Yes, and corporate bookings tend to be the most straightforward work Pitt Party Bus does in Pittsburgh, because the requirements are usually fixed in advance. Common jobs are shuttling attendees between a downtown hotel block and the David L. Lawrence Convention Center, moving a team from the office to a holiday party or a Pirates game, and running airport transfers for visiting executives. Our shuttles seat fourteen and twenty-three passengers, which covers most conference loops without needing a full party bus. Billing works the same as any other rental, quoted hourly by vehicle, and we can invoice a company rather than taking a card at the door. Give us the schedule and the headcount and we will tell you how many vehicles and how many loops it actually takes.",
  },
  {
    question: "What happens if our event runs longer than we booked?",
    answer:
      "Tell the chauffeur as early in the night as you can and we will usually extend. Pitt Party Bus charges extensions at the same hourly rate as the original booking, so there is no penalty rate for running over in Pittsburgh, but availability is the real constraint: if the vehicle is booked for another group later that evening, we cannot hold it. That is why the timing matters more than the money. A group that mentions at nine o'clock that they might want an extra hour almost always gets it; a group that asks at midnight sometimes cannot. If you already suspect your event will run long, book the extra hour up front. It costs the same either way and removes the risk entirely, which for a wedding or milestone birthday is usually worth it.",
  },
];

/**
 * Location-page FAQs, keyed by the slug used in /locations/[slug].
 * Each set is written for its own area — landmarks, venues and trip patterns
 * differ, so these are not one template with the place name swapped.
 */
export const LOCATION_FAQS: Record<string, Faq[]> = {
  downtown: [
    {
      question: "Where can a party bus pick up and drop off in Downtown Pittsburgh?",
      answer:
        "Almost anywhere, with the caveat that Downtown Pittsburgh has more loading restrictions than the rest of the city. Pitt Party Bus regularly picks up outside hotels on Liberty and Penn, at Market Square, at Station Square across the Smithfield Street Bridge, and at the Convention Center. For Acrisure Stadium and PNC Park on the North Shore, we use the designated bus loading zones rather than the general lots, which is faster on a game night and avoids the post-event gridlock on the bridges. What we cannot do is idle in a bus lane or block a transit stop while a group finishes dinner, so we agree a specific pickup point and time in advance. Give us the venue name when you book and we will pick the corner that actually works.",
    },
    {
      question: "Is a party bus worth it downtown when everything is walkable?",
      answer:
        "It depends entirely on the weather and the size of your group. For four people bar-hopping in the Cultural District on a mild evening, walking wins and Pitt Party Bus would tell you so. For fourteen people trying to get from a Downtown Pittsburgh hotel to a South Side restaurant, then to a show, then back across the river in February, one bus is dramatically less miserable than four rideshares booked at surge pricing three separate times. The break-even is usually around ten passengers or three or more stops. Add a Steelers or Penguins game to the night and the calculation shifts further, because parking downtown on an event night is both expensive and slow to leave. Tell us the itinerary and we will give you a straight answer.",
    },
    {
      question: "How does game-day traffic affect a Downtown pickup?",
      answer:
        "It adds time at the end, not the beginning, and planning around that is most of the job. Getting into Downtown Pittsburgh before a Steelers, Penguins or Pirates game is generally fine; getting off the North Shore afterwards is where an hour disappears, because the bridges bottleneck and everyone leaves at once. Pitt Party Bus builds this into the quote by suggesting a pickup point slightly away from the immediate stadium perimeter, which often saves more time than it costs in walking. We also recommend booking the return leg with an hour of slack rather than to the minute. If your group is happy to wait twenty minutes for the crowd to thin, the ride home is quicker and calmer than leaving the moment the whistle goes.",
    },
    {
      question: "Can we bring drinks on board for a Downtown night out?",
      answer:
        "Yes, if everyone on board is twenty-one or over. Pitt Party Bus supplies ice, cups and cooler space, and passengers bring their own alcohol; we do not sell it. The chauffeur checks IDs before the vehicle moves and can decline service to anyone visibly intoxicated, which is a safety requirement rather than a judgment call. Open containers stay on the bus — you cannot carry a drink off at a stop in Downtown Pittsburgh, and doing so is what turns a good night into a conversation with police. On student or mixed-age bookings the vehicle is dry regardless of individual ages. If your group is going to a venue that serves, the practical approach is keeping the bus stocked for travel between stops rather than pre-loading.",
    },
    {
      question: "What does a Downtown party bus rental cost for a night out?",
      answer:
        "Pitt Party Bus quotes every Downtown booking individually, because the price depends on the vehicle you need and the number of hours rather than on a fixed menu. For Downtown Pittsburgh work the hours matter more than the distance, since you are not covering many miles between the Cultural District, Market Square and the Strip. A common booking is four to five hours on a Saturday evening for a group of around twenty, which usually means a mid-size bus. There is no per-mile surcharge inside our standard service area, and fuel, tolls, insurance and the chauffeur are included in the rate, so the figure in your written quote is the figure you pay before gratuity. Call with your date, headcount and stops and we will quote the exact amount, along with the vehicle that actually fits your group.",
    },
  ],
  oakland: [
    {
      question: "Do you handle Pitt and CMU graduation transportation?",
      answer:
        "Yes, and Oakland graduation weekend is one of the busiest dates on the Pitt Party Bus calendar, which is the main thing to know about it. Both Pitt and Carnegie Mellon graduate on overlapping days in late April and early May, the Petersen Events Center and the CMU campus fill Oakland with families at the same hours, and hotel blocks across Pittsburgh sell out. Vehicles for that weekend are typically gone six to eight weeks ahead. Typical bookings are a family group moving between a hotel, the ceremony and a restaurant, which usually needs four to five hours rather than a full evening. Because Oakland parking is genuinely difficult on those days, a bus that drops at the venue and returns is often the difference between arriving on time and circling Forbes Avenue.",
    },
    {
      question: "Where do you pick up near the Pitt and CMU campuses?",
      answer:
        "We use the streets that can actually take a bus, which in Oakland is a shorter list than people expect. Pitt Party Bus commonly picks up on Forbes and Fifth Avenue at agreed points, near the Petersen Events Center, outside the Cathedral of Learning, and on the CMU side near Forbes and Morewood. What we avoid is the narrow residential blocks off Craig Street and the tighter sections around Schenley Farms, where a thirty-passenger vehicle cannot turn or safely load. If your group is scattered across Oakland, the simplest solution in Pittsburgh is one agreed meeting point rather than three pickups, which saves fifteen or twenty minutes of circling. Send us the address when you book and we will name the nearest workable corner for your vehicle size.",
    },
    {
      question: "Can students book a party bus for a formal or fraternity event?",
      answer:
        "Yes, with the alcohol policy stated clearly up front. Pitt Party Bus runs student bookings in Oakland as dry vehicles, meaning no alcohol on board regardless of individual passengers' ages, and the chauffeur can end the trip if that is broken. Beyond that, student formals work like any other booking: a deposit holds the vehicle, we quote hourly depending on vehicle size, and a group of twenty-five can split a four-hour booking evenly so nobody is chasing rideshares around Pittsburgh at the end of the night. One practical note specific to student groups: nominate a single organizer who holds the booking and talks to the chauffeur. Twenty-five people trying to change the plan mid-trip is how a schedule falls apart.",
    },
    {
      question: "How long does it take to get from Oakland to Downtown?",
      answer:
        "Fifteen to twenty minutes in normal traffic, and closer to forty when the Parkway is backed up or a game is letting out. The distance from Oakland to Downtown Pittsburgh is only about three miles, but the Boulevard of the Allies and Forbes both narrow at predictable points, and Pitt Party Bus plans routes around them rather than trusting a straight line. For groups moving from an Oakland hotel to a Downtown restaurant or a show, we generally recommend leaving thirty minutes before you need to arrive. If your evening also includes a stop in Shadyside or Squirrel Hill, tell us at booking, because the order of the stops changes total drive time more than most people assume.",
    },
    {
      question: "What size vehicle suits a typical Oakland group?",
      answer:
        "For most Oakland bookings, something in the middle. Graduation family groups usually run eight to fourteen people, which fits a mini party bus or the Denali SUV limo comfortably, while student formals more often need the twenty-two to thirty passenger buses. Pitt Party Bus operates thirteen vehicles seating two to thirty passengers, so the honest answer depends on your headcount, but the common mistake is booking too small to save money and then discovering that fourteen people in a fourteen-passenger vehicle with coats and bags is tight. In Pittsburgh weather, coats are not optional for half the year. If you are between two sizes, take the larger one; the hourly difference is modest and the comfort difference across a four-hour evening is not.",
    },
  ],
  "south-side": [
    {
      question: "Can a party bus stop along East Carson Street?",
      answer:
        "Yes, but at agreed points rather than wherever the group decides on the night. East Carson Street on the South Side is one of the longest continuous bar strips in Pittsburgh and it is also narrow, heavily parked and busy with pedestrians after dark, so Pitt Party Bus loads at cross-streets and designated pull-offs rather than double-parking mid-block. In practice this means walking half a block, which nobody minds. What genuinely does not work is a bus idling on Carson while a group finishes a round. Agree your stops when you book, keep to roughly the times you set, and the evening runs smoothly. If your plan is loose, we can hold at a nearby side street and come back when you call.",
    },
    {
      question: "Is a party bus a good option for a South Side bar crawl?",
      answer:
        "It is close to the ideal use case, provided you plan the route. A South Side crawl in Pittsburgh usually means three or four venues spread along Carson and the surrounding streets, and Pitt Party Bus turns that into one vehicle holding your group, your coats and your drinks between stops rather than four rideshares booked at surge pricing at midnight. The real advantage is the end of the night: everyone leaves together from one place, and nobody drives. The rate is quoted by the hour and depends on the vehicle, so a five-hour Saturday for a group of twenty is easy to split evenly. The one thing to decide in advance is how long you want at each stop, because that sets the total hours.",
    },
    {
      question: "How does parking work near Station Square and Mt Washington?",
      answer:
        "It is the reason most of these bookings happen. Station Square and Mt Washington have limited parking that fills early on any decent evening, and the Mt Washington overlooks in particular have almost no room for a group arriving in separate cars. Pitt Party Bus drops at the door and waits elsewhere, which removes the problem entirely — you are not circling, and you are not walking up the incline from wherever you eventually parked. For groups combining dinner on Grandview Avenue with a night on the South Side, this matters more than the fare, because the two are only a few minutes apart by vehicle in Pittsburgh but genuinely awkward to link by car. Give us both venues and we will sequence them.",
    },
    {
      question: "What is the latest you will run on a South Side booking?",
      answer:
        "Late, but it needs to be in the booking rather than decided at one in the morning. Pitt Party Bus operates around the clock, so a South Side night running until bar close is entirely normal work for us in Pittsburgh. The constraint is the same one that applies to every extension: if the vehicle is committed to another group the following morning, we cannot simply keep going. Groups that book through to two or three o'clock up front always get the time; groups that ask on the night sometimes cannot. Because we charge the same hourly rate either way, there is no financial reason to under-book. Decide your realistic end time when you reserve, and add an hour if the group is large.",
    },
    {
      question: "How many people can I fit for a South Side birthday?",
      answer:
        "Anywhere from two to thirty, and the South Side is where the larger vehicles earn their keep. Pitt Party Bus runs thirteen vehicles, including twenty-two, twenty-four, twenty-six, twenty-eight and thirty passenger party buses, plus mini buses at twelve and fourteen for smaller groups. For a Pittsburgh birthday crawl the practical guidance is to size for the number who will actually still be with you at the last stop, not the number on the invitation, which is usually smaller. Also account for coats: a bus at nominal capacity in January is noticeably tighter than the same bus in June. If you are between sizes, the larger vehicle costs modestly more per hour and makes a five-hour night considerably more comfortable.",
    },
  ],
  "north-hills": [
    {
      question: "Do you serve Cranberry Township and Wexford?",
      answer:
        "Yes — Cranberry, Wexford, McCandless, Pine Township, Ross Township and Allison Park are all inside the standard Pitt Party Bus service area, with no per-mile surcharge for reaching them. The North Hills is one of our steadier corridors, largely because it is far enough from Downtown Pittsburgh that driving in and parking is a genuine nuisance, and close enough that a bus makes the trip in half an hour. Typical bookings are wedding parties heading to city venues, groups going to Acrisure Stadium or PNC Park on a game day, and Christmas-season nights out. If your pickup is further north than Cranberry, tell us the address when you ask for a quote and we will confirm whether it is inside the standard area before you commit.",
    },
    {
      question: "How long is the drive from the North Hills to Downtown?",
      answer:
        "Roughly thirty minutes without traffic, and up to an hour when I-79 or 279 is congested. That gap is the single most useful thing to plan around for a North Hills booking. Pitt Party Bus builds the return leg of Pittsburgh game-day and event trips with real slack, because the North Shore empties slowly and the tunnels and bridges compound it. For a wedding, we generally recommend leaving Cranberry or Wexford ninety minutes before the ceremony start rather than the sixty minutes a mapping app suggests, which costs one extra hour of rental and removes the most common cause of a late wedding party. If your event has a hard start time, tell us what it is and we will work backwards from it.",
    },
    {
      question: "Is a party bus worth it compared with driving and parking?",
      answer:
        "For a group of ten or more heading into Pittsburgh, it is worth running the numbers rather than assuming. Event parking Downtown or on the North Shore is charged per car, and a group travelling from the North Hills in four separate cars pays that four times, plus fuel, plus whoever draws the short straw and stays sober. Pitt Party Bus quotes by the hour based on the vehicle, with fuel, tolls, insurance and the chauffeur included, so splitting that quote across the whole group is the fair way to compare it against driving. The part that does not show up in the arithmetic is that nobody has to drive home, and everybody arrives and leaves together rather than reconvening in three different parking garages. Ask for a quote for your date and compare it against your own group's costs.",
    },
    {
      question: "Can you do multiple pickups across the North Hills?",
      answer:
        "Yes, and it is common, but each extra stop costs time and time is what you are buying. Pitt Party Bus can collect a group across Cranberry, Wexford and McCandless on the way into Pittsburgh, and for a wedding party spread across the North Hills that is often the right call. The practical limit is about three pickups before the first people on board have been sitting for forty minutes. Beyond that, a single meeting point — usually a shopping centre lot with room to manoeuvre — works better for everyone. Our standard booking includes up to three stops, with additional stops charged at a modest flat fee, so the cost stays predictable. Send us the addresses and we will sequence them sensibly.",
    },
    {
      question: "What vehicles work best for a North Hills wedding?",
      answer:
        "For the wedding party itself, a mid-size bus in the twenty-two to twenty-six passenger range is the usual answer, because it holds the party plus dresses, suit bags and a photographer without anyone being wedged in. For guest shuttles between a North Hills hotel block and a Pittsburgh venue, our fourteen and twenty-three passenger luxury shuttles do the repeated loops more comfortably and cheaply than a party bus would. Pitt Party Bus operates thirteen vehicles seating two to thirty passengers, so most weddings use either one bus in shifts or a bus plus a shuttle. Give us the wedding party size, the guest count and both addresses and we will tell you which of the two actually costs less for your day.",
    },
  ],
  "south-hills": [
    {
      question: "Which South Hills communities do you cover?",
      answer:
        "Mt Lebanon, Upper St Clair, Peters Township, McMurray, Bethel Park and Canonsburg are all within the standard Pitt Party Bus service area, along with the surrounding communities on that side of Pittsburgh. There is no per-mile surcharge for reaching any of them. The South Hills generates a lot of wedding and prom work for us, partly because the school and country club calendars cluster tightly and partly because the drive into the city through the Liberty Tunnel is exactly the kind of trip nobody wants to make in formal wear in their own car. If your address sits further out than Canonsburg, mention it when you request a quote and we will confirm coverage before you place a deposit.",
    },
    {
      question: "How does the Liberty Tunnel affect timing from the South Hills?",
      answer:
        "It is the single biggest variable on any South Hills booking, and it is worth planning around rather than hoping. The Liberty Tunnel can move a group from Mt Lebanon into Downtown Pittsburgh in about twenty minutes, or it can add half an hour when it backs up, which it does reliably at rush hour and after events. Pitt Party Bus routes around it via the West End or Banksville when we can see it is stacked, but the safest planning approach is simply leaving earlier for anything with a fixed start time. For weddings we generally recommend building in an extra thirty minutes. It costs a fraction of an hour's rental and it is the difference between arriving relaxed and arriving apologising.",
    },
    {
      question: "Do you handle South Hills prom transportation?",
      answer:
        "Yes, and it is one of our busiest categories, which means booking early genuinely matters. Mt Lebanon, Upper St Clair, Peters Township and Bethel Park proms fall on a small number of Saturdays in April and May, and Pitt Party Bus sells out those specific dates six to eight weeks ahead while the neighbouring weekends stay open. Every student booking runs as a dry vehicle: no alcohol on board regardless of any individual passenger's age, and the chauffeur can end the trip and return the group to the pickup point if that is broken. Parents in Pittsburgh routinely ask us to confirm that policy in writing before they pay a deposit, and we are happy to do so.",
    },
    {
      question: "Can we use a party bus for a South Hills winery or brewery tour?",
      answer:
        "Yes, and it is one of the better uses of a bus in this part of Pittsburgh, because the stops are spread out and the whole point is that nobody drives. A typical South Hills tour runs four to six hours across three or four stops heading south and west toward Washington County. Pitt Party Bus quotes hourly depending on the vehicle, and our standard booking includes up to three stops with additional stops priced in your quote, so a fourth or fifth venue is a known cost rather than a negotiation on the day. Passengers twenty-one and over may bring drinks for the ride between stops; we supply ice, cups and cooler space.",
    },
    {
      question: "What does a South Hills booking typically cost?",
      answer:
        "Most South Hills bookings with Pitt Party Bus land between four and six hours, and the price is set by the vehicle and those hours, with fuel, tolls, insurance and the chauffeur included in the rate. A wedding party of twenty usually needs a mid-size bus for around five hours; a smaller family group often fits the Denali SUV limo for four. There is no per-mile charge for Mt Lebanon, Upper St Clair, Peters Township or Bethel Park, so the distance into Pittsburgh does not change the price — only the hours and the vehicle do. Gratuity of eighteen to twenty percent is customary and not included. Tell us your date, group size and stops and we will send an exact written quote.",
    },
  ],
  wexford: [
    {
      question: "How long is the ride from Wexford to Downtown Pittsburgh?",
      answer:
        "About thirty minutes when the roads are clear, and up to an hour when I-79 or I-279 is backed up. That spread is what to plan around for any Wexford booking with a fixed start time, such as a concert, a game or a dinner reservation. Pitt Party Bus routes Wexford groups into Pittsburgh by I-79 or by Perry Highway to I-279 depending on traffic that evening, but no route beats leaving early on a Friday or Saturday. Because the booking is by the hour, the drive in and the drive home both count toward your time, so a five-hour booking for a Downtown night out from Wexford usually leaves three to four hours at the destination. Tell us your must-arrive time when you call and we will set the pickup to match.",
    },
    {
      question: "Where can a party bus pick up a group in Wexford?",
      answer:
        "At a home address in most cases. Pitt Party Bus picks up at houses across Wexford, Pine and McCandless, and a full-size bus handles most residential streets. Tight cul-de-sacs and steep driveways are the exception, so if the house is on one, tell us when you book and the chauffeur will meet the group at the nearest through street. Some Wexford groups meet in a shopping center lot along Perry Highway or Wexford Bayne Road instead, which is simple for everyone to find, but get the property's permission first, because those lots belong to the shopping center and not to the public. A single meeting point also keeps the route short, which matters because every extra stop on the way to Pittsburgh uses booked time.",
    },
    {
      question: "Do you run prom transportation for North Allegheny students?",
      answer:
        "Yes. North Allegheny Senior High School sits on Perry Highway in Wexford, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area the same way: as a dry vehicle, with no alcohol on board whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if that rule is broken, and parents can ask for the policy in writing before paying a deposit. Book six to eight weeks ahead, because prom season runs April through June and many schools share the same few Saturdays. Count every student who will ride before you call, since seat counts are firm, and name one parent as the contact for the night so pickup changes go through one adult.",
    },
    {
      question: "Can a party bus get to a wedding or party at North Park?",
      answer:
        "Usually, yes. North Park is a large county park next to Wexford, and North Park Lodge on North Ridge Drive in Allison Park hosts weddings, reunions and parties. Park roads are narrower than the highways, so before the day, ask the venue where a full-size bus can stop to unload and turn around, and pass that on when you book with Pitt Party Bus. If the answer is that only smaller vehicles fit, a 14 passenger Ford mini bus or a shuttle can run the group in from a nearby lot. For a wedding, the wedding party typically rides together from where they get ready, and guests can use a shuttle between the hotel and the park. Send both addresses and we will tell you how the Pittsburgh-area route works.",
    },
    {
      question: "Is Wexford inside your normal service area?",
      answer:
        "Yes. Wexford is part of the North Hills, which sits inside the standard Pitt Party Bus service area along with Cranberry, Pine, McCandless, Ross and Allison Park. What changes a Wexford quote is the same as anywhere in Pittsburgh: the vehicle, the date and the number of hours, because the booking is by the hour from pickup to drop-off. The practical effect of being north of the city is drive time. A night that starts in Wexford and ends Downtown or on the South Side spends more of its hours on the road than one that starts in the city, so groups often book an extra hour. Call (412) 385-3877 with the date, the headcount and every address, and we will quote that exact trip.",
    },
  ],
  "mt-lebanon": [
    {
      question: "How long is the ride from Mt. Lebanon to Downtown Pittsburgh?",
      answer:
        "Around twenty minutes through the Liberty Tunnel when traffic is light, and half an hour or more longer when the tunnel backs up, which it does at rush hour and after big events. Pitt Party Bus routes Mt. Lebanon groups through the West End or Banksville when the tunnel is stacked, but the dependable fix is leaving earlier for anything with a fixed start, such as a show, a game or a dinner reservation. Because the booking is by the hour from pickup to drop-off, that buffer costs a fraction of the night, and it is the difference between arriving relaxed and arriving late. Tell us the time your group must be in Pittsburgh when you call, and we will set the Mt. Lebanon pickup to fit.",
    },
    {
      question: "Can the bus pick up in Uptown Mt. Lebanon on Washington Road?",
      answer:
        "It can, with a little planning. The Uptown business district along Washington Road is busy, with street parking and traffic most evenings, so a full-size bus cannot always wait at the curb. Pitt Party Bus usually meets Mt. Lebanon groups at a home address or on a quieter side street close to Washington Road, where the group can board without holding up traffic. If you are starting the night with dinner Uptown, give us the restaurant's address and the time you expect to leave, and the chauffeur will pick the nearest safe spot to load. The same applies at the Galleria of Mt. Lebanon: name the entrance you will use so the group and the bus find each other quickly before heading into Pittsburgh.",
    },
    {
      question: "Do you run prom transportation for Mt. Lebanon High School?",
      answer:
        "Yes. Mt. Lebanon High School is on Cochran Road, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area as a dry vehicle: no alcohol on board, whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if that rule is broken, and parents can ask for the policy in writing before paying a deposit. South Hills proms tend to fall on a small number of Saturdays in April and May, so book six to eight weeks ahead and call as soon as the school announces its date. Many groups meet at one home for photos and board there, which keeps the route short and leaves more of the booking for the night itself.",
    },
    {
      question: "Can we start a night out in Mt. Lebanon and finish in the city?",
      answer:
        "Yes. A group can have dinner in Mt. Lebanon, then ride into Pittsburgh for the South Side, the Strip District or a show Downtown, and get dropped back home at the end. On an adult booking where everyone is twenty-one or over, Pitt Party Bus supplies ice, cups and cooler space and you bring your own drinks; we do not sell alcohol, and the chauffeur checks IDs before the vehicle moves. List every stop in order when you book, because each one uses booked time, and remember that the trip back through the Liberty Tunnel late at night is quick but the trip in at seven on a Saturday may not be. Four to five hours covers most nights like this.",
    },
    {
      question: "Which vehicle suits a Mt. Lebanon group?",
      answer:
        "Count everyone who will ride and pick the vehicle rated for that number, because Pitt Party Bus seat counts are firm. A dinner group of ten to fourteen fits a 12 or 14 passenger Ford mini party bus or the Denali SUV Limo, each with a three-hour minimum. Birthday groups, bachelorette parties and prom groups from fourteen up to thirty fit the party buses, which run from 22 to 30 passengers with a four-hour minimum. A couple heading to a Pittsburgh dinner or the airport can take the Lincoln Town Car. If the headcount is close to a vehicle's limit, size up rather than down, so a late addition does not leave someone without a seat. Every vehicle is listed with photos on our fleet page.",
    },
  ],
  cranberry: [
    {
      question: "How long is the ride from Cranberry Township to Downtown Pittsburgh?",
      answer:
        "Plan on about forty minutes when I-79 and I-279 are clear, and closer to an hour on a Friday evening or when there is a game or concert on the North Shore. Cranberry sits where I-79 meets the Pennsylvania Turnpike, so the highway run south is direct, but it is also the main commuter route into the city. Pitt Party Bus picks the route on the night, by I-79 or by Route 19 depending on traffic, and no route beats leaving early. The booking is by the hour from pickup to drop-off, so the drive in and the drive home both count. Tell us the time your group has to be in Pittsburgh when you call, and we will set the Cranberry pickup to match.",
    },
    {
      question: "Is Cranberry inside your normal service area?",
      answer:
        "Yes. Cranberry Township is part of the North Hills corridor, which is inside the standard Pitt Party Bus service area along with Wexford, Pine, McCandless and Allison Park, and there is no per-mile charge for reaching it. What changes a Cranberry quote is what changes any Pittsburgh quote: the vehicle, the date and the number of hours. Being farther north means more of the night is spent on the road, so a group that wants three or four hours in the city usually books five or six in total. Call (412) 385-3877 with the date, the headcount and every address, including where the night ends, and we will quote that exact trip in writing before you book.",
    },
    {
      question: "Do you run prom transportation for Seneca Valley students?",
      answer:
        "Yes. Seneca Valley Senior High School on Seneca School Road serves Cranberry families, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area the same way: as a dry vehicle, with no alcohol on board whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if that rule is broken, and parents can ask for the policy in writing before paying a deposit. Book six to eight weeks ahead, because prom season runs April through June and many schools share the same few Saturdays. Count every student before you call, since seat counts are firm, and name one parent as the contact for the night so changes go through one adult.",
    },
    {
      question: "Can the bus pick up at a Cranberry hotel or home?",
      answer:
        "Yes. Pitt Party Bus picks up at houses across Cranberry Township, Seven Fields and Mars, and at the hotels near the Route 19 and Turnpike interchange, which makes Cranberry a common starting point for out-of-town wedding guests and business groups. A full-size bus handles most residential streets, but newer developments sometimes have tight cul-de-sacs. If the house is on one, tell us when you book, and the chauffeur will meet the group at the nearest through street. For a hotel, give us the name and the entrance you will use. Several pickups are possible, and up to three stops are included, but each one adds time, so one meeting point keeps more of the booking for the night in Pittsburgh.",
    },
    {
      question: "Can you take a Cranberry group to a Penguins or Steelers game?",
      answer:
        "Yes. Game days are one of the best uses of a bus from Cranberry, because the drive to the North Shore or to PPG Paints Arena is long enough that nobody wants to be the driver, and event parking is charged per car. Pitt Party Bus picks the group up in Cranberry, drops everyone near the venue, waits during the game and brings everyone home. Passengers twenty-one and over may bring their own drinks for the ride, and we supply ice, cups and cooler space. Traffic heading back north on I-279 and I-79 after a Pittsburgh game is heavy, so build slack into the return leg. Four to five hours covers most games, and an extra hour is cheap insurance for overtime.",
    },
  ],
  monroeville: [
    {
      question: "How long is the ride from Monroeville to Downtown Pittsburgh?",
      answer:
        "About twenty-five minutes on the Parkway East when it is moving, and much longer when the Squirrel Hill Tunnel backs up, which it does at rush hour and on busy weekend nights. That tunnel is the single biggest variable on any Monroeville booking into Pittsburgh. Pitt Party Bus watches traffic and chooses the route on the night, but the reliable fix is leaving earlier for anything with a fixed start, such as a concert at PPG Paints Arena or a dinner reservation. The booking is by the hour from pickup to drop-off, so a little buffer costs a fraction of the night. Tell us when your group has to arrive, and we will set the Monroeville pickup to match.",
    },
    {
      question: "Do you run prom transportation for Gateway High School?",
      answer:
        "Yes. Gateway High School is on Gateway Campus Boulevard in Monroeville, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area as a dry vehicle: no alcohol on board, whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if that rule is broken, and parents can ask for the policy in writing before paying a deposit. Book six to eight weeks ahead, because prom season runs April through June and schools across the region share the same few Saturdays. Many groups meet at one home for photos and board there, which keeps the route short and leaves more of the booking for the dance itself.",
    },
    {
      question: "Can the bus pick up at Monroeville Mall or the convention center?",
      answer:
        "Yes, with a little planning. Monroeville Mall and the Monroeville Convention Center sit next to each other off Route 22, with large lots that make them easy meeting points for a group coming from several directions. Those lots belong to the properties, so check with them before using one as a gathering spot, and tell Pitt Party Bus which entrance you will be at so the chauffeur can find the group quickly. For conventions and expos, the bus can run a group between the convention center and a hotel, a dinner in Pittsburgh or the airport. Home pickups across Monroeville, Plum and Murrysville work too. Give us every address in order when you book, because each stop uses time.",
    },
    {
      question: "Can a Monroeville group take a party bus to a concert or game?",
      answer:
        "Yes. The Parkway East runs from Monroeville toward Downtown and the arena, which makes a party bus a simple way to get a group to a Penguins game or a concert at PPG Paints Arena without paying for several parking spots. Pitt Party Bus picks up in Monroeville, drops everyone near the venue, waits during the event and drives the group home. Passengers twenty-one and over may bring their own drinks, and we supply ice, cups and cooler space. If anyone is under twenty-one, the vehicle runs dry. Shows on the North Shore and in Oakland work the same way. Four to five hours covers most Pittsburgh events, with slack for the crowd leaving and the tunnel on the way back.",
    },
    {
      question: "Which vehicle suits a Monroeville group?",
      answer:
        "Count everyone who will ride and choose the vehicle rated for that number, because Pitt Party Bus seat counts are firm. A group of ten to fourteen fits a 12 or 14 passenger Ford mini party bus or the Denali SUV Limo, each with a three-hour minimum. Prom groups, bachelorette parties and office outings from fourteen up to thirty fit the party buses, which seat 22 to 30 with a four-hour minimum. For a shuttle between a hotel and the Monroeville Convention Center, the 14 and 23 passenger shuttles do repeated loops more comfortably. If the headcount is near a limit, size up, so a late addition still has a seat. Every Pittsburgh vehicle is listed with photos on our fleet page.",
    },
  ],
  "bethel-park": [
    {
      question: "How long is the ride from Bethel Park to Downtown Pittsburgh?",
      answer:
        "Around twenty-five to thirty minutes when traffic is light, and longer when the Liberty Tunnel backs up at rush hour or after a big event. From Bethel Park, the route north runs on Route 19 or through Castle Shannon toward the tunnel, and Pitt Party Bus can route through the West End when the tunnel is stacked. The dependable fix is leaving earlier for anything with a fixed start, such as a show, a game or a dinner reservation. The booking runs by the hour from pickup to drop-off, so the buffer costs a fraction of the night. Tell us the time your group has to be in Pittsburgh when you call, and we will set the Bethel Park pickup to fit.",
    },
    {
      question: "Do you run prom transportation for Bethel Park High School?",
      answer:
        "Yes. Bethel Park High School is on Church Road, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area as a dry vehicle: no alcohol on board, whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if the rule is broken, and parents can ask for the policy in writing before paying a deposit. South Hills proms fall on a small number of Saturdays in April and May, so book six to eight weeks ahead and call as soon as the school announces its date. Count every student before you call, because seat counts are firm, and name one parent as the contact for the night.",
    },
    {
      question: "Can a party bus get to an event at South Park?",
      answer:
        "Usually, yes. South Park is the large Allegheny County park next to Bethel Park, with its entrance area on Buffalo Drive, and groups use it for reunions, picnics and parties. Park roads are narrower than the main highways, so before the day, ask the park or the shelter you reserved where a full-size bus can stop and turn around, and pass that on when you book with Pitt Party Bus. If only smaller vehicles fit, a 14 passenger Ford mini bus or a shuttle can bring the group in. For a birthday or family event, the bus can collect guests from homes around Bethel Park, run them to the park and take everyone on to dinner or into Pittsburgh afterward.",
    },
    {
      question: "Is Bethel Park inside your normal service area?",
      answer:
        "Yes. Bethel Park is one of the South Hills communities inside the standard Pitt Party Bus service area, along with Mt. Lebanon, Upper St. Clair and Peters Township, and there is no per-mile charge for reaching it. What changes a Bethel Park quote is the vehicle, the date and the number of hours, because the booking is by the hour from pickup to drop-off. Groups heading into Pittsburgh spend part of the booking on the drive, so a night out usually books four to five hours in total. Call (412) 385-3877 with the date, the headcount and every address, and we will quote the exact trip in writing. The quote includes the chauffeur, fuel, tolls, insurance and up to three stops.",
    },
    {
      question: "Where can the bus pick up a group in Bethel Park?",
      answer:
        "At a home address in most cases. Pitt Party Bus picks up at houses across Bethel Park and the neighboring South Hills communities, and a full-size bus handles most residential streets. Steep driveways and tight cul-de-sacs are the exception, so mention one when you book and the chauffeur will meet the group at the nearest through street. Some groups meet near South Hills Village or the Bethel Park Community Center on Park Avenue because they are easy for everyone to find. Those lots belong to the properties, so check with them first. A single meeting point keeps the route short, which matters because every stop on the way into Pittsburgh uses booked time.",
    },
  ],
  "moon-robinson": [
    {
      question: "Can you pick up at Pittsburgh International Airport?",
      answer:
        "Yes. Pitt Party Bus runs airport pickups and drop-offs at Pittsburgh International Airport in Moon Township, for wedding guests flying in, business groups heading to a hotel and bachelor or bachelorette parties starting the weekend. Airport pickups are priced in your written quote, so the cost is known before you book. Give us the airline, the flight number and the arrival time so the pickup can be planned around the flight. Tell us how many bags the group has as well as how many people, because luggage takes space, and a group with suitcases may need one size up. For a group arriving on several flights, it is usually simpler to meet at one time than to make repeat runs.",
    },
    {
      question: "How long is the ride from Moon or Robinson to Downtown Pittsburgh?",
      answer:
        "From Robinson, about twenty minutes on the Parkway West when it is moving, and from Moon or the airport about half an hour. The Fort Pitt Tunnel is the bottleneck. Inbound traffic stacks up before the tunnel at rush hour and before big events, and once through it, the Fort Pitt Bridge drops you straight into Downtown Pittsburgh. Pitt Party Bus watches traffic and chooses the timing on the night, but the reliable fix is leaving earlier for anything with a fixed start. The booking is by the hour from pickup to drop-off, so a buffer costs a fraction of the night. Tell us when your group has to arrive, and we will set the pickup to match.",
    },
    {
      question: "Do you run prom transportation for Moon Area and Montour students?",
      answer:
        "Yes. Moon Area High School is on University Boulevard and Montour High School serves Robinson Township, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area as a dry vehicle: no alcohol on board, whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if that rule is broken, and parents can ask for the policy in writing before paying a deposit. Book six to eight weeks ahead, because prom season runs April through June and many schools share the same few Saturdays. Many groups meet at one home for photos and board there, which keeps the route short and the night on schedule.",
    },
    {
      question: "Can a party bus take us to an event at the UPMC Events Center?",
      answer:
        "Yes. The UPMC Events Center is on the Robert Morris University campus in Moon Township and hosts concerts, Robert Morris basketball and other events. Pitt Party Bus can pick a group up anywhere around Pittsburgh, drop everyone at the venue, wait during the event and drive the group home. Passengers twenty-one and over may bring their own drinks for the ride, and we supply ice, cups and cooler space; if anyone is under twenty-one, the vehicle runs dry. Campus roads and event parking have their own rules, so tell us the event and the date when you book and the chauffeur will plan where to stop. Four to five hours covers most events, including the wait.",
    },
    {
      question: "Can we start a night out at Robinson Town Centre or Settlers Ridge?",
      answer:
        "Yes. Robinson Town Centre, The Mall at Robinson and Settlers Ridge all sit along the Parkway West corridor with large lots, which makes them easy meeting points for a group coming from Robinson, Moon, Kennedy and North Fayette. Those lots belong to the properties, so check with them before using one as a gathering spot, and tell Pitt Party Bus the entrance you will use. From there, a typical night heads through the Fort Pitt Tunnel to the South Side, the Strip District or a show in Downtown Pittsburgh, and ends with everyone dropped home. Up to three stops are included and extra stops are priced in your quote. List every stop in order when you book, because each one uses booked time.",
    },
  ],
  sewickley: [
    {
      question: "How long is the ride from Sewickley to Downtown Pittsburgh?",
      answer:
        "About twenty-five to thirty minutes along Ohio River Boulevard when traffic is light, and longer at rush hour or when there is a game on the North Shore, which sits on the way into Pittsburgh. Pitt Party Bus chooses the route on the night, but the dependable fix is leaving earlier for anything with a fixed start, such as a show, a game or a dinner reservation. The booking is by the hour from pickup to drop-off, so that buffer costs a fraction of the night. For the airport or anything in Moon Township, the Sewickley Bridge takes a group across the Ohio River and makes that trip short. Tell us when your group has to arrive and we will set the pickup to match.",
    },
    {
      question: "Can the bus pick up in Sewickley Village on Beaver Street?",
      answer:
        "It can, with some planning. Beaver Street and the blocks around it in Sewickley Village are lined with shops and restaurants, with street parking and narrow side streets, so a full-size bus cannot always wait at the curb. Pitt Party Bus usually meets Sewickley groups heading into Pittsburgh at a home address or at the nearest spot where the group can board without blocking traffic. If the night starts with dinner in the village, give us the restaurant's address and the time you expect to leave, and the chauffeur will pick a safe place to load. For homes on steep or winding roads in Sewickley Heights and Edgeworth, mention it when you book, because a mini bus may fit better than a full-size party bus.",
    },
    {
      question: "Do you run prom transportation for Quaker Valley High School?",
      answer:
        "Yes. Quaker Valley High School on Beaver Street in Leetsdale serves Sewickley families, and Pitt Party Bus runs every prom and graduation booking in the Pittsburgh area as a dry vehicle: no alcohol on board, whatever any passenger's age. The chauffeur can end the trip and return the group to the pickup point if that rule is broken, and parents can ask for the policy in writing before paying a deposit. Book six to eight weeks ahead, because prom season runs April through June and many schools share the same few Saturdays. Count every student before you call, since seat counts are firm, and name one parent as the contact for the night so changes go through one adult.",
    },
    {
      question: "Can a party bus handle a Sewickley wedding?",
      answer:
        "Yes. The usual plan is for the wedding party to ride together from where they get ready to the ceremony, on to photos and then to the reception, with a separate shuttle running guests between a hotel and the venue if needed. Pitt Party Bus has party buses that seat 22 to 30, a Denali SUV Limo for ten to fourteen, and 14 and 23 passenger shuttles for guest loops. Because some Sewickley venues and homes are on narrow or hilly roads, ask the venue where a full-size bus can stop and turn, and pass that on when you book. Many Pittsburgh couples finish photos at a city spot such as Point State Park before heading back for the reception.",
    },
    {
      question: "Which vehicle suits a Sewickley group?",
      answer:
        "Count everyone who will ride and pick the vehicle rated for that number, because Pitt Party Bus seat counts are firm. A dinner group of ten to fourteen fits a 12 or 14 passenger Ford mini party bus or the Denali SUV Limo, each with a three-hour minimum, and the smaller vehicles also handle Sewickley's narrow village streets and hillside roads more easily. Prom groups, wedding parties and bachelorette parties from fourteen up to thirty fit the party buses, which seat 22 to 30 with a four-hour minimum. A couple heading to the airport or a Pittsburgh dinner can take the Lincoln Town Car. If the headcount is close to a limit, size up so a late addition still has a seat.",
    },
  ],
};

export const HOME_FAQS: Faq[] = [
  {
    question: "How much does a party bus cost in Pittsburgh?",
    answer:
      "It depends on three things, and Pitt Party Bus quotes each booking individually rather than publishing a rate card. The first is vehicle size: a mini party bus for eight to twelve passengers costs less per hour than the largest buses, which carry up to thirty. The second is hours: smaller vehicles carry a three-hour minimum and larger buses a four-hour minimum, and most Pittsburgh evenings run four to six hours. The third is the date, because peak Saturdays, prom season and wedding season book up first. Fuel, tolls, insurance and the chauffeur are included in the rate, and there is no per-mile charge inside our standard service area, so the quote you get is the amount you pay before gratuity. Gratuity of eighteen to twenty percent is customary and is not built in. Call with your date and headcount for an exact figure.",
  },
  {
    question: "How far in advance should I book a party bus in Pittsburgh?",
    answer:
      "Two to four weeks covers most Pittsburgh bookings, but the exceptions matter more than the rule. Prom season between April and June, wedding season between May and October, and New Year's Eve all need six to eight weeks, because the whole region concentrates onto a handful of dates and Pitt Party Bus sells those specific nights out long before the surrounding weekends fill. Graduation weekend for Pitt and Carnegie Mellon behaves the same way. Outside those windows we frequently have same-day availability, particularly midweek, so a last-minute booking is worth a phone call rather than an assumption. The practical rule: if your date is fixed and other people's dates are fixed to the same day, book early. If your date is flexible, you have more room than you think.",
  },
  {
    question: "What areas do you serve in Pittsburgh?",
    answer:
      "Pitt Party Bus serves Pittsburgh and the surrounding Allegheny County area with no per-mile surcharge. That covers the city neighbourhoods — Downtown, Oakland, the South Side, Shadyside, Squirrel Hill, the Strip District, Lawrenceville and the North Shore — as well as the North Hills communities of Cranberry, Wexford, McCandless, Ross Township and Allison Park, and the South Hills communities of Mt Lebanon, Upper St Clair, Peters Township, Bethel Park and Canonsburg. We also run east to Monroeville, Murrysville and Greensburg, and west to Moon Township, Robinson and Sewickley, including Pittsburgh International Airport. Trips beyond that standard area are quoted case by case rather than refused. If you are not sure whether your pickup address is inside the standard area, give it to us when you request a quote and we will confirm before you pay a deposit.",
  },
  {
    question: "Can we bring alcohol on the party bus?",
    answer:
      "Yes, on adult bookings, if every passenger on board is twenty-one or over. Pitt Party Bus supplies ice, cups and cooler space and you bring your own drinks; we do not sell alcohol on any Pittsburgh rental. The chauffeur checks IDs before the vehicle moves and has the authority to decline service to anyone visibly intoxicated, which is a safety requirement rather than a judgment call. Open containers must stay on the bus — carrying a drink off at a stop is a citation waiting to happen. Student bookings work differently: proms, graduations and any group including under-21 passengers run as strictly dry vehicles regardless of individual ages, because a chauffeur cannot police individual seats while driving. If your group is mixed ages, the dry policy applies to the whole vehicle.",
  },
  {
    question: "What's included in a party bus rental?",
    answer:
      "The hourly rate you are quoted covers the professional chauffeur, fuel, tolls and insurance, plus the vehicle's amenities: premium sound with Bluetooth, LED lighting, climate control, tinted windows, and a bar area with ice, cups and cooler space. Red carpet service and bottled water come as standard, and the larger Pitt Party Bus vehicles add dance floor space. Up to three stops are included in a standard Pittsburgh booking. What is not included: gratuity, which is customarily eighteen to twenty percent, and a short list of optional extras — decorations, stops beyond the first three, waiting time past fifteen minutes, and airport pickups are each priced in your quote if you need them. Those are listed in writing rather than discovered at the end of the night, and none of them apply unless you use them.",
  },
];

export const FLEET_FAQS: Faq[] = [
  {
    question: "How many passengers fit in a party bus?",
    answer:
      "Across the Pitt Party Bus fleet, anywhere from two to thirty passengers. We operate thirteen vehicles in Pittsburgh: party buses at twenty-two, twenty-four, twenty-six, twenty-eight and thirty passengers, Ford mini party buses at twelve and fourteen, a Denali SUV limo taking ten to fourteen, a Lincoln Town Car for two to six, luxury shuttles at fourteen and twenty-three, and Ford Expedition and Lincoln Continental private cars for smaller groups. The stated capacity is a seated capacity, so it assumes people sitting rather than standing. A useful rule when choosing: a vehicle at its nominal capacity in January, with everybody carrying a winter coat, feels considerably tighter than the same vehicle in June. If your headcount sits right on a boundary, take the larger vehicle.",
  },
  {
    question: "What size party bus do I need for 10 people?",
    answer:
      "For ten people, a twelve or fourteen passenger Ford mini party bus is the usual Pitt Party Bus answer, and the Denali SUV limo is the alternative if you want something that looks more formal on arrival. Both give ten passengers room to sit comfortably with coats and bags rather than filling every seat exactly. The mini bus is the better choice for a Pittsburgh night out with several stops, because getting in and out is easier and there is more floor space; the SUV limo suits a wedding arrival or a formal dinner better. Both are among our smaller vehicles, with a three-hour minimum, so they are the natural starting point for a straightforward evening for ten.",
  },
  {
    question: "What size party bus do I need for 15 people?",
    answer:
      "Fifteen is the awkward number, and it is worth getting right. It is one over our fourteen-passenger mini party bus and shuttle, so the honest recommendation from Pitt Party Bus is a twenty-two passenger party bus rather than trying to squeeze into the smaller vehicle. That gives fifteen people in Pittsburgh genuine room for coats, bags and moving around during the trip, which across a four or five hour evening makes a real difference. It also gives you headroom if a couple of extra people join, which happens more often than groups expect. The twenty-two passenger bus carries a four-hour minimum, so ask for a quote on that vehicle rather than pricing the mini bus and being disappointed.",
  },
  {
    question: "What size party bus do I need for 20 people?",
    answer:
      "A twenty-two or twenty-four passenger party bus is the right fit for twenty people. Booking exactly to capacity is the most common mistake we see in Pittsburgh: twenty people in a twenty-passenger vehicle means nobody has anywhere to put a coat, and on a winter night that is not a small problem. Twenty-two to twenty-four gives you the margin. Pitt Party Bus also runs twenty-six, twenty-eight and thirty passenger buses if your group is likely to grow, and for a wedding party the larger option is often worth it because of dresses, suit bags and a photographer's equipment. These carry a four-hour minimum. Tell us the real headcount and we will size it.",
  },
  {
    question: "What is the largest party bus available in Pittsburgh?",
    answer:
      "The largest vehicle in the Pitt Party Bus fleet is our thirty passenger party bus, which is the biggest we operate in Pittsburgh. It carries twenty-six to thirty passengers with premium leather seating, an LED light show system, a high-end sound system, a full bar with coolers and dedicated dance floor space. It carries a four-hour minimum. If your group is larger than thirty, the practical solution is two vehicles rather than one — commonly a thirty passenger bus paired with a twenty-three passenger luxury shuttle, which is often more practical than it sounds. Give us your total headcount and we will price both options so you can compare.",
  },
];

export const NEAR_ME_FAQS: Faq[] = [
  {
    question: "Where can I find a party bus near me in Pittsburgh?",
    answer:
      "Pitt Party Bus dispatches across Pittsburgh and the surrounding Allegheny County area, so \"near me\" resolves to the same fleet wherever in the region you are searching from. There is no per-mile surcharge inside our standard service area, which means a pickup in Cranberry costs the same hourly rate as one in Downtown Pittsburgh; only the hours you book change the price. When comparing local operators, the questions worth asking are whether the quoted rate includes fuel, tolls and insurance, how many stops are included, and whether the company can show you the actual vehicle rather than a stock photo. We are happy to answer all three. Call with your date, group size and stops and we will quote the real number rather than a starting-from figure.",
  },
  {
    question: "What Pittsburgh neighborhoods do you serve for party bus rentals?",
    answer:
      "All of them, plus the surrounding suburbs. Within the city, Pitt Party Bus regularly runs Downtown, Oakland, the South Side, Shadyside, Squirrel Hill, the Strip District, Lawrenceville and the North Shore. Outside the city we cover the North Hills — Cranberry, Wexford, McCandless, Pine Township, Ross Township and Allison Park — and the South Hills, including Mt Lebanon, Upper St Clair, Peters Township, McMurray, Bethel Park and Canonsburg. East we reach Monroeville, Murrysville, Irwin and Greensburg; west, Moon Township, Robinson, Sewickley and Pittsburgh International Airport. We have dedicated pages for the five areas we serve most. If your address is further out than those, tell us when you request a quote and we will confirm coverage before you commit.",
  },
  {
    question: "How quickly can I book a party bus near me in Pittsburgh?",
    answer:
      "Sometimes the same day, and that is a genuine answer rather than marketing. Pitt Party Bus operates around the clock and midweek availability in Pittsburgh is often open, so a Tuesday booking made on Tuesday morning is frequently possible. Weekends are tighter, and the peak dates — prom Saturdays in April through June, wedding season, graduation weekend and New Year's Eve — are typically gone six to eight weeks ahead. The determining factor is almost never our paperwork, which takes minutes; it is whether the vehicle you need is already committed. So a last-minute call is always worth making, but if your date is one that everyone else in the region also wants, do not rely on it. Call and we will tell you immediately what is free.",
  },
  {
    question: "What's the minimum rental time for a party bus near Pittsburgh?",
    answer:
      "Three hours on our smaller vehicles and four hours on the larger buses. Pitt Party Bus applies a three-hour minimum to the mini party buses and party vans, and a four-hour minimum to the executive and largest party buses. Minimums exist because a vehicle and chauffeur committed to your evening cannot take another Pittsburgh booking in the gap, not as an upsell. In practice most groups book longer than the minimum anyway — four to six hours is the common range for a night out, a wedding or a brewery tour. If you genuinely only need a one-way transfer, say so when you call: a private car or shuttle is often a better fit than a party bus at minimum.",
  },
];

export const PRICING_FAQS: Faq[] = [
  {
    question: "How much is a party bus for 5 hours?",
    answer:
      "It depends on which vehicle you need, so Pitt Party Bus quotes five-hour bookings individually rather than quoting a flat figure. Five hours is one of the most common booking lengths in Pittsburgh: long enough for a wedding with photos, a prom with dinner beforehand, or a night out with three or four stops. The vehicle is what moves the total. A mini party bus for eight to twelve passengers sits at the lower end, a party van for thirteen to fifteen and an executive bus for twenty to twenty-five sit in the middle, and our largest buses, for up to thirty passengers, sit at the top. Every quote includes the professional chauffeur, fuel, tolls and insurance, and up to three stops. What is not included is gratuity, customarily eighteen to twenty percent, and optional extras such as decorations or additional stops. Call with your date and headcount for an exact five-hour quote.",
  },
  {
    question: "How much does it cost to rent a party bus?",
    answer:
      "Pitt Party Bus prices every Pittsburgh booking by quote, with a three-hour minimum on the smaller vehicles and four hours on the larger buses. Vehicle size is the main driver of the rate. Distance is not, because there is no per-mile charge inside our standard service area. The other driver is hours: most weddings, proms and nights out take four to six hours once photos, dinner and a couple of stops are counted, so plan on that rather than the minimum. The date matters too, since peak Saturdays and prom weekends are booked first. The quoted rate includes the chauffeur, fuel, tolls, insurance and up to three stops. Gratuity of eighteen to twenty percent is customary and separate. Tell us the date, group size and stops and we will quote the exact figure in writing.",
  },
  {
    question: "What is the average party bus cost per hour?",
    answer:
      "Pitt Party Bus does not publish a single hourly figure, because the rate depends on which vehicle you book and when. In Pittsburgh the main driver is vehicle size: a mini party bus for a smaller group sits at the lower end, a mid-size bus carrying fourteen to twenty-five passengers with a premium sound system, LED lighting, a bar setup and a professional chauffeur sits in the middle, and our largest bus with a dance floor sits at the top. When you compare hourly quotes from any operator, check what is included: fuel, tolls, insurance and gratuity are the items most often left out of a headline number and added later. Our quoted rate includes the first three. Weekends and peak dates are in demand, so book early. Call with your date and group size for an exact hourly quote.",
  },
  {
    question: "How much to tip a party bus driver?",
    answer:
      "Eighteen to twenty percent of the total rental is the standard, and twenty to twenty-five percent is appropriate for genuinely exceptional service — a chauffeur who handled a schedule change gracefully or navigated a Pittsburgh game-day exit without drama. Pitt Party Bus does not build gratuity into the quoted hourly rate, which is deliberate: it means the number we quote is the number you pay for the rental itself, and the tip stays a decision rather than a line item. Cash handed directly to the chauffeur at the end of the rental is the norm and is what drivers prefer, though we can add it to the final card payment if that is easier for your group.",
  },
  {
    question: "Are there hidden fees with party bus rentals?",
    answer:
      "Not with Pitt Party Bus, and the way to verify that is to check the list rather than take the claim. Your quoted Pittsburgh rate includes the chauffeur, fuel, tolls, insurance and all vehicle amenities, plus up to three stops. The optional extras are decorations, stops beyond the first three, waiting time past fifteen minutes, and airport pickups, and each one is priced in your written quote before you book if you need it. Gratuity of eighteen to twenty percent is customary and separate. Damage or excessive cleaning is charged if it occurs, which is standard across the industry. That is the complete list. When you compare quotes from any operator, ask specifically which of fuel, tolls, insurance and gratuity are included, so you are comparing like with like.",
  },
  {
    question: "What's the minimum rental time for a party bus?",
    answer:
      "Three hours on the mini party buses and party vans, four hours on the executive and largest party buses. Pitt Party Bus applies the same minimums to every Pittsburgh booking. The minimum exists because a vehicle and chauffeur committed to your evening cannot take another booking around it, not as a way of inflating the total. In practice it rarely binds: most groups book four to six hours because that is what a wedding, a prom or a proper night out actually takes once you account for photos running long or a dinner reservation slipping. If you only need a one-way transfer, ask about a private car or shuttle instead.",
  },
];

export const FAQ_PAGE_FAQS: Faq[] = [
  {
    question: "How far in advance should I book my party bus?",
    answer:
      "Two to four weeks is comfortable for most Pittsburgh dates, but peak periods need six to eight. Prom season runs April through June, wedding season May through October, and New Year's Eve is the single hardest night of the year to book late. Graduation weekend for Pitt and Carnegie Mellon behaves the same way. On those dates the whole region wants the same handful of Saturdays, so Pitt Party Bus sells them out well ahead while the surrounding weekends stay open. Outside those windows we frequently have same-day availability, particularly midweek. The practical rule is simple: if your date is one that thousands of other people also have circled, book as soon as it is announced. A deposit holds the vehicle and the details can be adjusted later.",
  },
  {
    question: "Do you require a deposit to secure my booking?",
    answer:
      "Yes. A deposit is required to hold your date, and the amount and balance terms are set out in your written booking agreement before you pay anything. Until the deposit is paid, Pitt Party Bus cannot hold a vehicle against another Pittsburgh booking for the same date, so on a busy Saturday a verbal reservation is not a reservation. We accept cash, credit cards and PayPal for the deposit, and corporate clients can be invoiced instead. The deposit is what converts a quote into a confirmed booking with a specific vehicle assigned to it, which matters most on the peak dates where availability moves quickly. Once it is paid, changes to pickup times, stops and even vehicle size are usually straightforward, subject to what else is on the schedule that day.",
  },
  {
    question: "Can I modify or cancel my reservation?",
    answer:
      "Modifications are free up to forty-eight hours before your event, which covers almost every change groups actually need: pickup times shifting, an extra stop appearing, a headcount moving up or down. Talk to Pitt Party Bus as soon as you know and we will adjust the Pittsburgh booking. Cancellation terms are set out in your booking agreement before you pay, so read them before you commit. If you might cancel, do it early, because a vehicle released a week out can usually be rebooked and one released two days out generally cannot. If your plans are genuinely uncertain, say so when you book and we will tell you honestly which date carries the most risk.",
  },
  {
    question: "What if I need to extend my rental time?",
    answer:
      "Tell the chauffeur as early as you can and we will usually accommodate it at the same hourly rate — Pitt Party Bus does not apply a penalty rate for running over in Pittsburgh. The constraint is availability rather than price: if the vehicle is committed to another group later that night or early the next morning, we cannot hold it, and no amount of notice at midnight changes that. A group that raises the possibility at nine o'clock almost always gets the extra hour; a group that asks at closing time sometimes cannot. If you already suspect the evening will run long, book the extra hour up front. It costs the same either way and removes the risk entirely.",
  },
  {
    question: "How much does a party bus rental cost in Pittsburgh?",
    answer:
      "Pitt Party Bus quotes every Pittsburgh rental individually, with a three-hour minimum on the smaller vehicles and four hours on the larger buses. There are four vehicle sizes: a mini party bus for eight to twelve passengers, a party van for thirteen to fifteen, an executive bus for twenty to twenty-five, and our largest buses for up to thirty. The smaller the vehicle, the lower the hourly rate, so the most useful thing you can do before calling is pin down your real headcount. Vehicle size and hours drive the price, not distance, because there is no per-mile charge inside our standard service area. Fuel, tolls, insurance and the chauffeur are included. Gratuity of eighteen to twenty percent is customary and is not included in the quoted rate. Call or send your date and stops for a written quote.",
  },
  {
    question: "What's included in the rental price?",
    answer:
      "The quoted hourly rate covers the professional chauffeur, fuel, tolls and insurance, plus the vehicle's amenities: premium sound with Bluetooth, LED lighting, climate control, tinted windows and a bar area with ice, cups and cooler space. Red carpet service and bottled water are standard on every Pitt Party Bus rental in Pittsburgh, and up to three stops are included. Larger buses add dance floor space. Excluded are gratuity, customarily eighteen to twenty percent, and a short list of optional extras — decorations, additional stops beyond three, waiting time past fifteen minutes, and airport pickups. Those are quoted up front on request rather than appearing at the end of the night, and none of them apply unless you actually use them.",
  },
  {
    question: "Are there any hidden fees I should know about?",
    answer:
      "No, and the honest way to answer that is with the full list rather than a reassurance. On a Pitt Party Bus rental in Pittsburgh the optional charges are decorations, extra stops beyond the first three, waiting time past fifteen minutes, and airport pickup or drop-off, and each one is priced in your written quote before you book. Gratuity of eighteen to twenty percent is customary and separate from the rate. Damage or excessive cleaning is charged if it occurs, as it is with every operator. Everything else — chauffeur, fuel, tolls, insurance, amenities, red carpet — is inside the rate you were quoted. If you are comparing quotes, ask each operator which of those inclusions are in the headline number, so you are comparing the same service.",
  },
  {
    question: "Do you offer any discounts?",
    answer:
      "Pitt Party Bus does not publish discounts or promotions on this site, because every Pittsburgh booking is quoted individually and the quote already reflects the vehicle, the date and the hours. What does change a quote is flexibility. Monday through Thursday, and off-season dates outside the spring prom and summer wedding peaks, have the most availability, so if your date can move you have more vehicle options to choose from. Booking the vehicle that fits your real headcount, rather than one size up, is the other choice that genuinely affects the total. Peak Saturdays book up first, so the earlier you call, the more choice you have. Tell us when you call if your date is flexible and we will tell you which options make the most sense for your group.",
  },
  {
    question: "What types of vehicles do you have?",
    answer:
      "Pitt Party Bus operates thirteen vehicles in Pittsburgh, seating two to thirty passengers. Party buses come at twenty-two, twenty-four, twenty-six, twenty-eight and thirty passengers. Ford mini party buses seat twelve and fourteen. For formal arrivals we run a Denali SUV limo taking ten to fourteen and a Lincoln Town Car for two to six. Luxury shuttles at fourteen and twenty-three passengers handle guest transport and corporate loops, where repeated runs matter more than a dance floor. Ford Expedition and Lincoln Continental private cars cover executive and airport transfers. Every vehicle carries premium sound, LED lighting and climate control. The full list with photos, capacities and hourly rates is on our fleet page, and you are welcome to view any vehicle before booking.",
  },
  {
    question: "What amenities are included in your party buses?",
    answer:
      "Standard across the Pitt Party Bus fleet in Pittsburgh: premium leather seating, LED lighting systems, high-quality sound with Bluetooth, climate control, tinted windows, a bar area with ice and cups, and charging points. Our larger buses add dedicated dance floor space and upgraded entertainment systems. Red carpet service and complimentary bottled water come with every rental regardless of vehicle. What we supply for drinks is the infrastructure rather than the drinks themselves — ice, cups, napkins and cooler space — because we do not sell alcohol on any booking. Amenities vary slightly by vehicle, so if a particular feature matters to your event, name it when you call and we will tell you which vehicles have it rather than promising in general terms.",
  },
  {
    question: "Can I see the vehicle before booking?",
    answer:
      "Yes, and we would rather you did. Pitt Party Bus encourages Pittsburgh customers to view the actual vehicle before paying a deposit, particularly for weddings where the photographs matter. Call ahead to arrange a time, since vehicles are frequently out on bookings and turning up unannounced usually means seeing an empty parking space. If a visit is impractical, we can send additional photographs or a video walkthrough of the specific vehicle you are considering — not a generic stock image of a similar bus. That distinction is worth insisting on with any operator you are comparing us against: stock photography is the single most common way a fleet looks better online than it does on the night. Ask to see the vehicle you are actually being assigned.",
  },
  {
    question: "How do you maintain your vehicles?",
    answer:
      "Every Pitt Party Bus vehicle in Pittsburgh goes through regular DOT inspections, routine maintenance at 3,000-mile intervals, deep cleaning after each use and a safety check before every trip. The fleet is fully licensed and insured. Maintenance is the least visible part of this business and the part that most affects whether your evening happens as planned, which is why the pre-trip check exists as a separate step rather than being folded into the general schedule. If you want the specifics for a particular vehicle before booking a wedding or a large group, ask and we will tell you. We would also encourage you to ask the same question of any operator you are comparing, and to be wary of a vague answer.",
  },
  {
    question: "Are your drivers licensed and insured?",
    answer:
      "Yes. Every Pitt Party Bus rental in Pittsburgh is driven by a professional chauffeur, and commercial insurance covers the vehicle and passengers on every booking. Chauffeurs are responsible for ID checks where alcohol is involved and have the authority to decline service to visibly intoxicated passengers or to end a trip where the alcohol policy is broken — that authority is part of the job rather than a discretionary call. If you need our carrier details, liability limits or operating authority number in writing, for a corporate procurement process or because you are a parent booking prom transportation, ask and we will provide them. Any operator that hesitates at that question is telling you something. We would rather answer it before you pay a deposit.",
  },
  {
    question: "Can we bring our own alcohol?",
    answer:
      "On adult bookings, yes, provided every passenger is twenty-one or over. Pitt Party Bus supplies ice, cups and cooler space; you bring the drinks. We do not sell alcohol on any Pittsburgh rental. The chauffeur checks IDs before departure and may decline service to anyone visibly intoxicated. Open containers stay on the vehicle — carrying a drink off at a stop is what turns a good night into a citation. Student bookings are different and the difference is absolute: proms, graduations and any group that includes under-21 passengers run as strictly dry vehicles regardless of individual ages, and the chauffeur can end the trip and return the group to the pickup point. A mixed-age group makes the whole vehicle dry.",
  },
  {
    question: "What's your policy on smoking?",
    answer:
      "No smoking or vaping inside any Pitt Party Bus vehicle, without exception. This is partly a legal requirement for commercial passenger vehicles in Pennsylvania and partly practical: smoke gets into upholstery and carries into the next group's booking, which is why a cleaning charge applies where it happens. What we do instead on Pittsburgh bookings is work smoke breaks into the stops. If members of your group smoke, tell us when you book and the chauffeur will factor short stops into the route rather than everyone discovering the policy an hour into the trip. That small piece of planning avoids essentially every problem this rule otherwise causes, and it costs nothing as long as it does not add unscheduled stops.",
  },
  {
    question: "What happens if there's bad weather?",
    answer:
      "We run, and Pittsburgh weather is a normal operating condition rather than an exception. Snow and ice affect timing rather than availability: Pitt Party Bus builds extra time into winter routes, particularly through the tunnels and over the bridges where conditions change quickly. What we will not do is drive into genuinely unsafe conditions to keep a schedule, and if the National Weather Service issues a severe warning affecting your date we will contact you to discuss options rather than waiting for you to call. In the rare case where a trip genuinely cannot run safely, we will reschedule or refund rather than hold you to a booking we could not fulfil. Practical advice: on a winter booking, build an extra half hour into your own plan.",
  },
  {
    question: "Where do you provide service?",
    answer:
      "Pitt Party Bus serves Pittsburgh and the surrounding Allegheny County area with no per-mile surcharge. Inside the city that covers Downtown, Oakland, the South Side, Shadyside, Squirrel Hill, the Strip District, Lawrenceville and the North Shore. To the north, Cranberry, Wexford, McCandless, Pine Township, Ross Township and Allison Park. To the south, Mt Lebanon, Upper St Clair, Peters Township, McMurray, Bethel Park and Canonsburg. East we cover Monroeville, Murrysville, Irwin and Greensburg; west, Moon Township, Robinson and Sewickley, including Pittsburgh International Airport. We maintain dedicated pages for the five areas we serve most often. If your pickup address falls outside that list, give it to us with your quote request and we will confirm coverage before you commit to anything.",
  },
  {
    question: "Do you travel outside of Pittsburgh?",
    answer:
      "Yes, and those trips are quoted case by case rather than at the standard rate. Pitt Party Bus regularly runs into Washington, Westmoreland and Butler counties for wineries, breweries and venues outside the immediate Pittsburgh area, and longer trips — a concert in Cleveland, a wedding venue two hours out — are entirely possible. What changes is that a long-distance booking has to account for the vehicle being unavailable for anything else that day, so the hourly structure works differently than it does for a local night out. Tell us the destination and the timing when you call and we will give you a real figure. We would rather quote it properly than apply a local rate that does not fit the trip.",
  },
  {
    question: "How long does it take for pickup?",
    answer:
      "For a scheduled Pittsburgh booking, the vehicle arrives at the agreed time — chauffeurs are dispatched to be in position rather than en route at your pickup slot, and fifteen minutes of waiting is included before the waiting-time charge starts. For a same-day or last-minute request, allow a couple of hours between the call and the pickup so that Pitt Party Bus can get a vehicle and chauffeur to you, more if you are in the outer service area or it is a busy evening. What genuinely slows a pickup down is an address a large vehicle cannot reach, so if you are on a narrow residential street, expect to meet the bus at the nearest workable corner.",
  },
  {
    question: "Can you accommodate multiple stops?",
    answer:
      "Yes — up to three stops are included in a standard Pitt Party Bus booking, and additional stops are priced in your quote, so a longer Pittsburgh route is a known cost rather than a negotiation on the night. Bar crawls, brewery tours and wedding days with several locations are routine work for us. The practical limit is time rather than the fee: each stop consumes fifteen to twenty minutes of a booking once people get off and back on, so a five-stop evening needs more hours than groups typically estimate. Give us the full list of addresses when you book and we will sequence them to minimise driving, which often saves more time than it costs. Changes to the route mid-trip are fine if the schedule allows.",
  },
];

/**
 * /limo-bus-rental. Capacities and rental minimums repeat what /fleet states;
 * the alcohol and stop policies repeat what EVENTS_FAQS and FAQ_PAGE_FAQS state.
 * Nothing here adds a figure, rating or claim the rest of the site does not make.
 */
export const LIMO_BUS_FAQS: Faq[] = [
  {
    question: "What is the difference between a limo bus and a party bus?",
    answer:
      "In Pittsburgh the two names usually describe the same kind of vehicle, and Pitt Party Bus uses them interchangeably. Both are buses fitted out like a limousine inside, with seating around the walls, lighting, a sound system and a bar area, driven by a chauffeur. Operators tend to say limo bus when the booking is formal, such as a wedding or a corporate dinner, and party bus when it is a birthday or a bachelor night, but the vehicle is the same. The real difference worth caring about is between a limo bus and a stretch limo or SUV limo. A bus has more headroom, more seats and room to stand, while a limousine is lower, more formal and holds fewer people. For ten or more passengers the bus is usually the better fit. For a couple or a small wedding party, a car is often enough.",
  },
  {
    question: "Which vehicle should a group of ten to fourteen book?",
    answer:
      "Three Pitt Party Bus vehicles fit a group of ten to fourteen in Pittsburgh, and the right one depends on the occasion more than the headcount. The Denali SUV limo seats ten to fourteen and suits a formal arrival, such as a wedding party or a prom group that wants photos with the vehicle. The 12 and 14 passenger Ford mini party buses give the same group more headroom and a bus layout, which suits a birthday, a bar night or a long day with several stops. The 14 passenger shuttle is the practical choice when the job is simply moving people between a hotel and a venue. If your number sits right at fourteen, or the group will be wearing winter coats, size up to the 22 passenger party bus rather than packing everyone into the smallest vehicle that technically fits. Tell us the occasion when you call and we will say which we would book ourselves.",
  },
  {
    question: "How many hours do I need to book a limo bus in Pittsburgh?",
    answer:
      "The rental minimum depends on the size of the vehicle. At Pitt Party Bus, vehicles for ten to fifteen passengers carry a three hour minimum, and party buses for twenty to thirty passengers carry a four hour minimum. Those are floors rather than recommendations. A Pittsburgh wedding that runs from the hotel to the ceremony, then to photos and on to the reception, usually needs more than the minimum, and so does a bar night with four or five stops, because every stop takes time once people get off and back on. The simplest way to plan is to write out the evening with a time for each stop, add a buffer for things running late, and book to that. An hour added when you book is a known cost. An hour added on the night depends on the vehicle being free for its next booking, which on a busy Saturday it often is not.",
  },
  {
    question: "Can we bring alcohol on a limo bus?",
    answer:
      "Yes, on an adult booking where everyone on board is twenty-one or over. Pitt Party Bus supplies ice, cups and cooler space, and passengers bring their own drinks, because we do not sell alcohol on any booking. The chauffeur checks IDs before the vehicle moves and can decline service to anyone visibly intoxicated. Open containers stay on the bus, so nobody carries a drink off at a stop in Pittsburgh. Student and mixed-age bookings are different: proms, graduations and any group with someone under twenty-one run as completely dry vehicles regardless of individual ages, and the chauffeur can end the trip and return the group to the pickup point if alcohol appears. Parents booking prom transportation often ask for that policy in writing before paying a deposit, and we provide it. If you are unsure which policy applies to your group, ask when you call.",
  },
  {
    question: "How do I get a limo bus quote?",
    answer:
      "Call Pitt Party Bus at (412) 385-3877 with your date, start and end times, pickup address, every stop in order and your headcount, and we will quote that exact trip. We do not publish prices on the site, because the rate for a limo bus in Pittsburgh moves with the vehicle size, the date and the number of hours, and a Saturday in prom or wedding season is not priced like a Tuesday in February. A starting-from figure would only be accurate for the cheapest possible night. When you compare quotes from other operators, ask the same three questions of each: whether the rate includes fuel, tolls and the chauffeur's gratuity, how many stops are included, and whether you can see the actual vehicle you are being assigned rather than a stock photo. Those answers tell you more than the headline number does.",
  },
];

/** /wedding-party-bus. Facts here repeat what /events and /fleet already state. */
export const WEDDING_FAQS: Faq[] = [
  {
    question: "Which vehicle should the wedding party ride in?",
    answer:
      "Match the vehicle to the headcount on board, not to the size of the guest list. Most Pittsburgh wedding parties ride in a 22 to 26 passenger party bus, which seats the couple, attendants and a photographer with room left for dresses and bouquets. A smaller party of ten to fourteen fits the Denali SUV Limo or a 14 passenger Ford mini bus, and the couple often takes the Lincoln Town Car for the getaway at the end of the night. Seat counts are firm: Pitt Party Bus will not put more people on a vehicle than it is rated for, so count everyone who rides, including parents or a planner. Tell us the number when you call and we will name the vehicle that fits it, and say plainly if a second one would make the day easier.",
  },
  {
    question: "How do guest shuttles between the hotel and the venue work?",
    answer:
      "A guest shuttle runs in loops rather than carrying everyone at once. Pitt Party Bus uses the 23 passenger luxury shuttle or the 14 passenger shuttle for this, picking up at the hotel block, dropping at the ceremony or reception, and going back for the next group. That works well in Pittsburgh when the hotel and venue are close, as they often are Downtown, in Oakland or in the Strip District. When the venue is thirty minutes or more from the hotel, each loop takes most of an hour, and a second vehicle usually serves guests better than a long wait in the lobby. Send us the guest count, both addresses and the times guests need to arrive and leave, and we will tell you how many loops and vehicles the schedule actually takes.",
  },
  {
    question: "Can the bus stop for photos on the way to the reception?",
    answer:
      "Yes, and it is one of the main reasons couples book by the hour instead of by the trip. A Pitt Party Bus chauffeur can hold at a photo stop while the photographer works, then carry on to the reception with everyone on board. Popular public spots in Pittsburgh include Grandview Avenue on Mount Washington for the skyline, Point State Park where the three rivers meet, and Schenley Park near Phipps Conservatory. Each stop adds driving time plus however long the photos take, and photos nearly always run longer than planned, so build in a buffer of at least half an hour. Check whether a location needs a photography permit before the day; that is between you and the site, and we will plan the route around whatever you confirm.",
  },
  {
    question: "How far ahead should we book wedding transportation in Pittsburgh?",
    answer:
      "Three to six months ahead is the safe window for a Pittsburgh wedding, and earlier still for a Saturday between May and October. That is when wedding season, graduations and summer events all compete for the same vehicles, and Pitt Party Bus books its larger party buses well ahead on those dates. Booking early also gives you time to confirm the timeline with your venue and photographer before you lock in hours. Once the vehicle is held, adjusting pickup times or adding a stop is simple; finding a bus a few weeks before the date often is not. If your date is outside peak season or midweek, a shorter lead time can still work, so call with the date and the headcount and we will tell you what is open.",
  },
  {
    question: "Can wedding guests have drinks on board?",
    answer:
      "On a wedding booking where every passenger is twenty-one or over, yes. Pitt Party Bus supplies ice, cups and cooler space, and you bring the drinks; we do not sell alcohol on any Pittsburgh rental. The chauffeur checks IDs before the vehicle moves and may refuse service to anyone visibly intoxicated. If anyone under twenty-one is riding, such as a flower girl, ring bearer or younger cousins, the whole vehicle runs dry, because a chauffeur cannot police individual seats while driving. Many couples solve this by putting younger family members on the guest shuttle or in a separate vehicle. Tell us who is riding in each vehicle when you book, and we will confirm the policy that applies to each one before the day.",
  },
];

/** /prom-party-bus. Facts here repeat what /events and /fleet already state. */
export const PROM_FAQS: Faq[] = [
  {
    question: "Can parents get the no-alcohol rule in writing?",
    answer:
      "Yes, and Pittsburgh parents ask for it regularly. Every prom and graduation booking with Pitt Party Bus runs as a dry vehicle: no alcohol on board, regardless of any individual passenger's age. The chauffeur has the authority to end the trip and return the group to the pickup point if alcohol appears, and that rule is stated before anyone pays a deposit. Ask for it in writing when you book and we will send it, so every family in the group sees the same terms. It helps to name one parent as the contact for the night, with a phone number the chauffeur can reach. That way pickup changes, late arrivals and the ride home all go through one adult instead of a group chat of students.",
  },
  {
    question: "Which bus fits our prom group?",
    answer:
      "Count every student who will ride, then pick the vehicle rated for that number. Pitt Party Bus has 12 and 14 passenger Ford mini party buses for small groups, a Denali SUV Limo that seats ten to fourteen, and party buses that seat from 22 up to 30 for bigger Pittsburgh prom groups. Seat counts are firm, so a group of sixteen needs a 22 passenger bus rather than squeezing into a 14. Groups often change size in the weeks before prom, so book for the number you expect and tell us early if it grows. Moving up a size is far easier six weeks out than the week of the dance, when the larger buses are already committed to other schools on the same night.",
  },
  {
    question: "Can the bus pick up at several houses before the dance?",
    answer:
      "Yes. Many Pittsburgh prom groups start with photos at one house and then ride together, but Pitt Party Bus can also collect students from several addresses on the way. Each pickup adds driving time and the wait at the door, and that time counts toward the booking, so a route with five houses across two townships needs more hours than one meeting point. The simplest plan is to gather the group at a single home for photos and board there. If you do need several stops, send the addresses in order when you book and we will tell you how long the route takes. Build in extra time either way, because prom night traffic near the venues and photo spots is heavier than a normal Saturday.",
  },
  {
    question: "How many hours should we book for prom night?",
    answer:
      "Four to five hours covers most Pittsburgh proms. That allows for the pickup and photos, the ride to the dance, the chauffeur waiting during the event, and the ride home or to an after-prom location. Pitt Party Bus party buses have a four-hour minimum and the Ford mini buses and Denali SUV Limo have a three-hour minimum, so very short trips still book at the minimum. If your group plans a stop for dinner or photos at Point State Park or Grandview Avenue before the dance, add time for it. Running over can usually be extended at the same hourly rate if the vehicle is free, but prom nights are busy, so it is safer to book the extra hour when you reserve.",
  },
  {
    question: "When should we book a party bus for prom?",
    answer:
      "Six to eight weeks before the dance, and sooner if you can. Pittsburgh prom season runs April through June, and schools across the region cluster their proms on a handful of Saturdays, so Pitt Party Bus sells out those specific nights while the surrounding weekends stay open. Proms from North Allegheny and Pine-Richland in the north to Mt. Lebanon and Upper St. Clair in the south all fall inside that window. The practical step is to call as soon as your school announces its prom date, even if the group is not final. A deposit holds the vehicle, and it is much easier to change the headcount or pickup time on a confirmed booking than to find a bus three weeks out.",
  },
];

export const BACHELOR_FAQS: Faq[] = [
  {
    question: "Can we bring our own drinks on a bachelor or bachelorette party bus?",
    answer:
      "Yes, if everyone drinking is twenty-one or over. Pitt Party Bus runs adult bookings in Pittsburgh as bring-your-own: passengers twenty-one and over may bring their own alcohol, and we supply ice, cups and cooler space. We do not sell alcohol on any booking. The chauffeur checks IDs and can refuse service to anyone who is visibly intoxicated, which keeps the night going for everyone else. If anyone in the group is under twenty-one, the whole vehicle runs dry, because a chauffeur cannot police individual seats while driving. Open containers stay on the bus, so drinks do not come off at a bar stop. Plan on drinking between stops rather than carrying anything into the next venue, and the night stays simple.",
  },
  {
    question: "How many stops can we make on a bachelorette bar crawl?",
    answer:
      "Up to three stops are included in a standard Pitt Party Bus booking, and extra stops are priced in your written quote, so a longer Pittsburgh crawl is a known cost rather than a surprise. The real limit is time. Each stop takes fifteen to twenty minutes once a group gets off, regroups and gets back on, so a five-stop night needs more hours than most groups expect. A common route works through one or two neighborhoods, such as East Carson Street on the South Side, the Strip District or Lawrenceville, instead of zigzagging across the city. Send us the addresses in order when you book and we will tell you how long the route takes. Changing the plan mid-trip is fine when the schedule allows.",
  },
  {
    question: "How many hours do bachelor and bachelorette parties usually book?",
    answer:
      "Five to six hours is typical for a Pittsburgh bachelor or bachelorette party with Pitt Party Bus. That covers the pickup, a dinner stop, two or three bars or a show, and the ride back to the hotel or rental at the end of the night. Our party buses have a four-hour minimum and the Ford mini buses and the Denali SUV Limo have a three-hour minimum, so a short trip still books at the minimum. If the group might want to stay out later, book the extra hour up front. Extensions on the night are charged at the same hourly rate, but they depend on the vehicle being free afterward, and Saturday nights in wedding season are the busiest we see.",
  },
  {
    question: "How far ahead should we book a bachelorette party bus?",
    answer:
      "Four to eight weeks ahead works for most Pittsburgh bachelor and bachelorette parties. Saturdays from May through October overlap with wedding season, when Pitt Party Bus has many of the larger buses committed to weddings, so the sooner you hold the date the more vehicle sizes you can choose from. Fridays and off-season weekends are easier, and two to four weeks is usually comfortable for those. The practical step is to call as soon as the date is set, even if the guest list is not final. A deposit holds the vehicle, and it is far easier to change the headcount or the pickup time on a confirmed booking than to look for a 30 passenger bus the week before.",
  },
  {
    question: "Which party bus fits a bachelor or bachelorette group?",
    answer:
      "Count everyone who will ride, then choose the vehicle rated for that number. Pitt Party Bus has 12 and 14 passenger Ford mini party buses and a Denali SUV Limo for ten to fourteen people, and party buses that seat 22, 24, 26, 28 and 30 for larger Pittsburgh groups. Seat counts are firm, so a group of sixteen books a 22 passenger bus. Most bachelor and bachelorette parties in the region pick a 22 to 30 passenger bus, because the larger buses add dance floor space and room to move between stops. If the group is close to a size limit, go one size up. People add a plus-one or a cousin in the last few weeks far more often than they drop out.",
  },
];

export const BIRTHDAY_FAQS: Faq[] = [
  {
    question: "Can we book a party bus for a sweet sixteen?",
    answer:
      "Yes. Pitt Party Bus runs sweet sixteen and other teen birthday bookings in Pittsburgh as a dry vehicle, with no alcohol on board for anyone, and parents can ask for that rule in writing before paying a deposit. The chauffeur can end the trip and return the group to the pickup point if the rule is broken, which parents tend to find reassuring rather than strict. Name one parent as the contact for the night, with a phone number the chauffeur can reach, so pickup changes and the ride home go through one adult. A typical sweet sixteen route is photos at a spot like Grandview Avenue on Mount Washington, dinner, a party venue, then everyone home at the time parents agreed.",
  },
  {
    question: "Can adults bring their own drinks for a birthday night out?",
    answer:
      "Yes, when every passenger drinking is twenty-one or over. On adult birthday bookings in Pittsburgh, Pitt Party Bus allows passengers twenty-one and over to bring their own alcohol, and we supply ice, cups and cooler space. We do not sell alcohol, and the chauffeur checks IDs and can refuse service to anyone visibly intoxicated. If the group includes anyone under twenty-one, the whole vehicle runs dry, because a chauffeur cannot supervise individual seats while driving. Open containers stay on the bus, so drinks do not come off at a restaurant or bar stop. Mixed family birthdays with teens on board work well as dry trips, with the drinking saved for the venue at the end of the route.",
  },
  {
    question: "Can you decorate the bus for a birthday?",
    answer:
      "Decorations can be added to a Pitt Party Bus booking, and they are priced in your written quote before you book, so there is no surprise charge at the end of the night. Tell us the theme, the colors or the name and age to feature when you call. Every vehicle already has LED lighting and premium sound with Bluetooth, so the birthday playlist runs from someone's phone. Many Pittsburgh groups keep it simple and bring their own banner or balloons to add at pickup. If you plan to do that, mention it so the chauffeur can arrive a few minutes early. Glitter and confetti are best left off the bus, because they stay in the upholstery and a cleaning charge can apply.",
  },
  {
    question: "How many hours should we book for a birthday party bus?",
    answer:
      "Four to five hours covers most Pittsburgh birthday bookings with Pitt Party Bus. That allows time for pickups, a dinner stop, a party venue or a couple of bars, and the ride home. Our party buses have a four-hour minimum and the Ford mini buses and the Denali SUV Limo have a three-hour minimum, so a short trip still books at the minimum. Up to three stops are included, and extra stops are priced in your quote. If the night might run late, book the extra hour when you reserve. Extensions on the night are charged at the same hourly rate, but they depend on the vehicle being free afterward, and Friday and Saturday nights are the busiest of the week.",
  },
  {
    question: "Which vehicle fits our birthday group?",
    answer:
      "Count every guest who will ride, then pick the vehicle rated for that number. For small Pittsburgh birthday groups, Pitt Party Bus has 12 and 14 passenger Ford mini party buses and a Denali SUV Limo that seats ten to fourteen. Larger groups book party buses that seat 22, 24, 26, 28 and 30, which add dance floor space. Seat counts are firm, so a group of sixteen books a 22 passenger bus rather than squeezing into a 14. Two to four weeks ahead is usually enough to get the size you want, although prom and wedding weekends in spring and summer fill earlier. If your guest list is still growing, book for the number you expect and tell us early if it changes.",
  },
];

export const GAME_DAY_FAQS: Faq[] = [
  {
    question: "Can a party bus take our group to a Steelers game at Acrisure Stadium?",
    answer:
      "Yes. Pitt Party Bus takes groups from homes, offices and hotels across the Pittsburgh area to Acrisure Stadium on the North Shore for Steelers and Pitt football games. The group rides together, nobody has to find stadium parking or stay sober to drive home, and the bus brings everyone back after the final whistle. Passengers twenty-one and over may bring their own drinks for the ride, and we supply ice, cups and cooler space. Game days on the North Shore bring heavy traffic before kickoff and after the game, so leave more time than a normal trip and agree a pickup point with the chauffeur before you get off. Stadium lot rules for buses are set by the venue, so ask us when you book.",
  },
  {
    question: "Do you run party buses to Penguins and Pirates games?",
    answer:
      "Yes. Pitt Party Bus runs group trips to PPG Paints Arena in the Lower Hill for Penguins games and to PNC Park on the North Shore for Pirates games, as well as Pitt basketball at the Petersen Events Center in Oakland. The booking works the same way for each venue in Pittsburgh: one pickup point or a few in order, the ride in, the chauffeur waiting during the game, and the ride home. Hockey and baseball start times are fixed, so the timing to plan around is the arrival. Pick a pickup time that gets the group there before puck drop or first pitch, with room for traffic and security lines. Weeknight games book more easily than Saturdays, which compete with weddings and nights out.",
  },
  {
    question: "Can we drink on the bus on the way to the game?",
    answer:
      "Passengers twenty-one and over may bring their own alcohol on a Pitt Party Bus game-day booking, and we supply ice, cups and cooler space, so the pregame can happen on the ride in. We do not sell alcohol on any booking, and the chauffeur checks IDs and can refuse service to anyone who is visibly intoxicated. If anyone in the group is under twenty-one, such as a family trip with kids, the whole vehicle runs dry. Open containers stay on the bus and do not come off at the stadium, which matters because Pittsburgh venues run their own entry rules and security checks. Plan to finish drinks before you arrive, and the walk from the drop-off to the gate goes smoothly.",
  },
  {
    question: "How many hours should we book for a game-day party bus?",
    answer:
      "Four to five hours covers most Pittsburgh game days with Pitt Party Bus, and the booking runs from pickup until the group is dropped back home, so it includes the chauffeur waiting while you watch. Football games and Pirates games often run long, and leaving a stadium with a sellout crowd takes time, so build slack into the return leg rather than booking to the minute. Our party buses have a four-hour minimum and the Ford mini buses and the Denali SUV Limo have a three-hour minimum. If the game could go to overtime or extra innings, book the extra hour up front. Extensions are charged at the same hourly rate, but they depend on the vehicle being free later that night.",
  },
  {
    question: "Which vehicle should we book for a game-day group?",
    answer:
      "Count everyone who will ride, then choose the vehicle rated for that number. Pitt Party Bus has 12 and 14 passenger Ford mini party buses and a Denali SUV Limo for ten to fourteen people, which suit a small group of friends heading to a Penguins or Pirates game. Office outings and fan groups usually book party buses that seat 22, 24, 26, 28 or 30. Seat counts are firm, so a group of sixteen books a 22 passenger bus. Two to four weeks ahead is usually enough for a regular-season game in Pittsburgh, but a Steelers home game or a playoff date fills faster, so call as soon as you have tickets and a headcount.",
  },
];

export const CONCERT_FAQS: Faq[] = [
  {
    question: "Do you run party buses to concerts at The Pavilion at Star Lake?",
    answer:
      "Yes. Pitt Party Bus takes groups from across the Pittsburgh area to The Pavilion at Star Lake, the outdoor amphitheater in Burgettstown, Washington County, west of the city. Star Lake is a longer drive than the venues in town, and the drive out and back counts toward the booking hours, so tell us it is Star Lake when you call and we will quote the right length. Leaving after a big show takes time at any large venue, and the group does not have to sit in a parking lot waiting for traffic to clear while a designated driver stays sober. Passengers twenty-one and over may bring their own drinks for the ride, and we supply ice, cups and cooler space.",
  },
  {
    question: "Which Pittsburgh concert venues do you go to?",
    answer:
      "Pitt Party Bus takes groups to every major concert venue in the Pittsburgh area. In the city that includes PPG Paints Arena in the Lower Hill, Acrisure Stadium for the big stadium tours, Stage AE on the North Shore, and the Petersen Events Center in Oakland. Outside the city, groups book us for The Pavilion at Star Lake in Burgettstown and the UPMC Events Center on the Robert Morris University campus in Moon Township. Downtown theater shows at the Benedum Center, Heinz Hall and the Byham Theater work the same way. Tell us the venue and the show time when you call, and we will work back from the doors to a pickup time that leaves room for traffic.",
  },
  {
    question: "How many hours should we book for a concert party bus?",
    answer:
      "Four to five hours covers most Pittsburgh concerts in town with Pitt Party Bus, and the booking runs from pickup until the group is dropped home, including the time the chauffeur waits during the show. A concert at Star Lake usually needs more, because of the drive out to Burgettstown and back. Openers, encores and the crowd leaving all take longer than the ticket suggests, so build slack into the return leg rather than booking to the last song. Our party buses have a four-hour minimum and the Ford mini buses and the Denali SUV Limo have a three-hour minimum. Extensions on the night are charged at the same hourly rate, if the vehicle is free afterward.",
  },
  {
    question: "Can we drink on the bus before the concert?",
    answer:
      "Passengers twenty-one and over may bring their own alcohol on a Pitt Party Bus concert booking, and we supply ice, cups and cooler space, so the pregame happens on the ride. We do not sell alcohol, and the chauffeur checks IDs and can refuse service to anyone who is visibly intoxicated. If anyone in the group is under twenty-one, the whole vehicle runs dry, which suits parents sending a teen group to a show. Open containers stay on the bus and do not go into the venue, and Pittsburgh venues run their own bag and entry rules, so check the venue's policy before the night. No smoking or vaping is allowed on board, but the chauffeur can plan a short stop if you ask when you book.",
  },
  {
    question: "Where does the bus drop us off and pick us up at a concert?",
    answer:
      "The chauffeur drops the group as close to the entrance as the venue and traffic allow, and you agree a pickup point and a way to reach the chauffeur before anyone gets off. That plan matters more than the drop-off, because phones die and crowds spill out of every exit at once when a Pittsburgh show ends. Pick a landmark everyone can find, and name one person in the group to call the chauffeur. Each venue sets its own rules for where buses can stop and wait, so Pitt Party Bus works within those on the night. Tell us the venue and the show date when you book, and the chauffeur will plan the drop-off and pickup before the group arrives.",
  },
];
