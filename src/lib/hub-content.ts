// Hand-written extra content for the busiest hub city pages (Chennai, Bangalore, Pondicherry, Cuddalore, Neyveli, Coimbatore, Madurai, Salem, Trichy, Vellore, Ooty).
// Other city pages keep the standard template. Pickup points are the well-known airport,
// railway station and bus stand locations travellers actually ask for; fares and route links
// still come from the catalogue, never from this file.

export interface HubContent {
  /** Extra unique paragraphs shown under the standard city description. */
  intro: string[];
  pickupPoints: { name: string; note: string }[];
  tips: string[];
  faqs: { question: string; answer: string }[];
}

export const HUB_CONTENT: Record<string, HubContent> = {
  chennai: {
    intro: [
      'Chennai is our home base and the starting point for most one way trips we run. From here a drop taxi makes sense when you are heading to Pondicherry for the weekend, to Bangalore for work, to Vellore for a hospital visit, or home to Madurai, Trichy, Salem or Coimbatore without paying for the car to come back empty.',
      'Most Chennai pickups are door-to-door from home, a hotel, a hospital or an office. Tell us the exact pickup address when you book and the driver comes to you; for airport and railway station pickups, share your flight or train details so we can time the car to your arrival.',
    ],
    pickupPoints: [
      { name: 'Chennai International Airport (MAA), Meenambakkam', note: 'Share your flight number and landing time; the driver waits at the arrivals pickup point.' },
      { name: 'Chennai Central (MAS) and Egmore (MS) railway stations', note: 'Tell us your train number and coach; pickup is from the station entrance/parking side we confirm on call.' },
      { name: 'Koyambedu bus terminus (CMBT) and Kilambakkam bus terminus (KCBT)', note: 'Useful if you are connecting from a bus and continuing outstation by cab.' },
      { name: 'Hospitals and hotels across the city', note: 'Door pickup from places like Apollo Greams Road, MIOT, SRM and hotels in T. Nagar, Guindy, OMR and Porur.' },
    ],
    tips: [
      'Leaving Chennai early in the morning usually beats city traffic on the Bangalore, Pondicherry (ECR) and Trichy highways.',
      'The Chennai to Pondicherry drive via ECR is scenic but slower than the Tindivanam route; tell us if you prefer the coast road.',
      'For Bangalore trips, a state permit is needed to enter Karnataka; permit and toll charges are extra, paid as per actuals.',
    ],
    faqs: [
      {
        question: 'Can I book a one way taxi from Chennai airport to Pondicherry or Bangalore?',
        answer: 'Yes. Airport pickup is one of our most common Chennai bookings. Share your flight number and landing time, and the driver will be at the arrivals pickup point. You pay only for the one way trip from the airport to your drop city.',
      },
      {
        question: 'Which are the most booked one way routes from Chennai?',
        answer: 'Chennai to Pondicherry, Chennai to Bangalore, Chennai to Vellore, Chennai to Coimbatore, Chennai to Madurai and Chennai to Trichy are booked most often. The fare for every car type is shown on each route page before you book.',
      },
      {
        question: 'Do you pick up from Chennai Central or Egmore station?',
        answer: 'Yes, we pick up from Chennai Central, Egmore and other stations in the city. Share your train number and arrival time when you book so the car is timed to your train.',
      },
    ],
  },
  bangalore: {
    intro: [
      'Bangalore (Bengaluru) is our busiest pickup city outside Tamil Nadu. A one way drop taxi from Bangalore suits weekend trips to Pondicherry and Ooty, family visits to Salem, Coimbatore, Madurai and Trichy, and the frequent run to Chennai and Vellore for work and hospital visits.',
      'Bangalore traffic decides your start time more than the highway does. Early-morning departures from the city usually save an hour or more on the Hosur and Mysore road exits, and we will suggest a pickup time based on where in the city you are starting from.',
    ],
    pickupPoints: [
      { name: 'Kempegowda International Airport (BLR), Devanahalli', note: 'Share your flight number and landing time; the airport is well outside the city, so the pickup is timed to your arrival.' },
      { name: 'KSR Bengaluru City (SBC), Yesvantpur (YPR) and SMVT Baiyappanahalli stations', note: 'Tell us your train number; pickup is from the station entrance/parking side we confirm on call.' },
      { name: 'Majestic (Kempegowda) and Satellite bus stations', note: 'Handy if you are connecting from a bus and continuing to Tamil Nadu by cab.' },
      { name: 'Homes, offices and hotels across the city', note: 'Door pickup from areas like Whitefield, Electronic City, Koramangala, HSR Layout, Hebbal and Yelahanka.' },
    ],
    tips: [
      'Trips from Bangalore into Tamil Nadu need a state permit; permit and toll charges are extra, paid as per actuals.',
      'For Pondicherry, the route via Krishnagiri and Vellore is usually faster than going through Chennai.',
      'Airport pickups start far from the city, so total trip time to Tamil Nadu cities is longer than the city-centre distance suggests.',
    ],
    faqs: [
      {
        question: 'Can I book a one way taxi from Bangalore airport to Chennai or Pondicherry?',
        answer: 'Yes. Share your flight number and landing time and the driver will meet you at the airport pickup point. You pay only for the one way trip to your drop city, not for the car returning to Bangalore.',
      },
      {
        question: 'Which are the most booked one way routes from Bangalore?',
        answer: 'Bangalore to Chennai, Bangalore to Pondicherry, Bangalore to Salem, Bangalore to Coimbatore, Bangalore to Ooty and Bangalore to Vellore are booked most often. Fares for every car type are shown on each route page.',
      },
      {
        question: 'Is a permit needed for a Bangalore to Tamil Nadu taxi?',
        answer: 'Yes, a state permit is required when the car crosses into Tamil Nadu. Permit and toll charges are not part of the fare shown and are paid as per actuals during the trip.',
      },
    ],
  },
  pondicherry: {
    intro: [
      'Pondicherry (Puducherry) is both a weekend destination and a starting point: visitors who arrive by bus or train often book a one way cab back to Chennai or Bangalore, and residents use drop taxis for airport runs, hospital visits in Chennai and family trips across Tamil Nadu.',
      'Pickups in Pondicherry are door-to-door from hotels and guest houses in White Town and the French Quarter, from Auroville, and from the railway station and bus stand. If you are checking out of a hotel, tell us the checkout time and we will have the car at the door.',
    ],
    pickupPoints: [
      { name: 'Pondicherry railway station (PDY)', note: 'Share your train number and arrival time; pickup is from the station entrance.' },
      { name: 'Pondicherry bus stand (PRTC)', note: 'Useful if you are arriving by bus and continuing to Chennai, Bangalore or another city by cab.' },
      { name: 'Hotels and guest houses in White Town / French Quarter', note: 'Door pickup; share the hotel name and your checkout time.' },
      { name: 'Auroville and the ECR side', note: 'Pickup from Auroville, Serenity Beach side and resorts along the East Coast Road.' },
    ],
    tips: [
      'Chennai airport is the nearest major airport for most Pondicherry travellers; the drive via ECR or Tindivanam is about three hours depending on traffic.',
      'Weekend return traffic towards Chennai on Sunday evenings is heavy on ECR; an earlier start usually helps.',
      'Trips from Pondicherry into Tamil Nadu or Karnataka may need a state permit; permit and toll charges are extra, paid as per actuals.',
    ],
    faqs: [
      {
        question: 'Can I book a one way taxi from Pondicherry to Chennai airport?',
        answer: 'Yes, Pondicherry to Chennai airport is one of our most common bookings. Tell us your flight time and we will suggest a pickup time that reaches the airport with buffer for ECR or Tindivanam traffic.',
      },
      {
        question: 'Which are the most booked one way routes from Pondicherry?',
        answer: 'Pondicherry to Chennai, Pondicherry to Bangalore, Pondicherry to Mahabalipuram and Pondicherry to Vellore are booked most often. The fare for every car type is shown on each route page before you book.',
      },
      {
        question: 'Do you pick up from hotels in White Town and from Auroville?',
        answer: 'Yes, pickup is door-to-door from hotels and guest houses in White Town and the French Quarter, and from Auroville. Share the exact address and pickup time when you book.',
      },
    ],
  },
  cuddalore: {
    intro: [
      'Cuddalore is a coastal district headquarters south of Pondicherry, and a one way drop taxi from here is most often booked for Chennai — for hospital visits, airport and railway connections, work and family trips — as well as for the short run to Pondicherry and longer trips to Bangalore. Paying only for the outward leg suits people who plan to return by train or bus, or stay on in Chennai.',
      'Pickups in Cuddalore are door-to-door from homes and hotels across town, including the Thirupathiripuliyur and Manjakuppam sides, and from the bus stand and railway stations. Tell us your exact pickup address when you book; if you are arriving by train or bus, share the details so we can time the car to you.',
    ],
    pickupPoints: [
      { name: 'Cuddalore bus stand', note: 'Useful if you are arriving by bus and continuing to Chennai, Pondicherry or Bangalore by cab.' },
      { name: 'Thirupathiripuliyur and Cuddalore Port railway stations', note: 'Share your train number and arrival time; pickup is from the station entrance side we confirm on call.' },
      { name: 'Homes and hotels across Cuddalore', note: 'Door pickup from Thirupathiripuliyur, Manjakuppam, Semmandalam and other parts of town — share the exact address.' },
      { name: 'Silver Beach and Devanampattinam side', note: 'Pickup from stays near the beach; give the hotel name and checkout time.' },
    ],
    tips: [
      'For Chennai, the coastal road via Pondicherry and Marakkanam and the inland route via Tindivanam are both used; the driver will take the road that suits traffic, or tell us if you prefer the coast.',
      'If you are connecting to a flight or train in Chennai, start with buffer — the last stretch into the city is the slowest part of the trip.',
      'Pondicherry is a short drive north of Cuddalore, so a drop taxi is a comfortable alternative to changing buses with luggage.',
    ],
    faqs: [
      {
        question: 'Can I book a one way taxi from Cuddalore to Chennai airport?',
        answer: 'Yes. Cuddalore to Chennai, including Chennai airport and the city railway stations, is one of our regular bookings from Cuddalore. Tell us your flight or train time and we will suggest a pickup time with buffer for traffic entering Chennai.',
      },
      {
        question: 'Which are the most booked one way routes from Cuddalore?',
        answer: 'Cuddalore to Chennai, Cuddalore to Pondicherry and Cuddalore to Bangalore are booked most often. The fare for every car type is shown on each route page before you book.',
      },
      {
        question: 'Do you pick up from Cuddalore bus stand and railway station?',
        answer: 'Yes, we pick up from the bus stand and from Thirupathiripuliyur and Cuddalore Port stations, as well as door-to-door from homes and hotels. Share your arrival details so the car is timed to you.',
      },
    ],
  },
  neyveli: {
    intro: [
      'Neyveli is the planned township built around the NLC lignite mines and power plants in Cuddalore district. A one way drop taxi from Neyveli is most often booked for Chennai — for hospital visits, airport and railway connections and family trips — and also for Pondicherry, Chidambaram side visits and longer trips to Bangalore. You pay only for the outward leg, which suits residents returning by train or bus.',
      'Pickups in Neyveli are door-to-door from homes across the township blocks and from Mandarakuppam, as well as from the bus stand. Because the township is spread out, share your exact block and address when you book so the driver reaches the right door without delay.',
    ],
    pickupPoints: [
      { name: 'Neyveli township blocks and Mandarakuppam', note: 'Door pickup from homes across the township; share your block number and exact address.' },
      { name: 'Neyveli bus stand', note: 'Useful if you are arriving by bus and continuing to Chennai or Pondicherry by cab.' },
      { name: 'NLC and township offices/institutions', note: 'Pickup from offices and institutions in the township; share the gate or landmark we should wait at.' },
      { name: 'Vadalur side', note: 'Pickup from Vadalur and nearby areas on the way out of Neyveli; give the exact location when you book.' },
    ],
    tips: [
      'For Chennai, the usual road runs via Villupuram and Tindivanam; start with buffer if you have a flight or train to catch, as entering Chennai is the slowest stretch.',
      'Pondicherry trips from Neyveli pass through the Cuddalore side; a morning start makes it an easy day trip or weekend drop.',
      'Share your township block and a nearby landmark — Neyveli addresses can be hard to find from the block number alone.',
    ],
    faqs: [
      {
        question: 'Can I book a one way taxi from Neyveli to Chennai airport?',
        answer: 'Yes. Neyveli to Chennai, including Chennai airport and the city railway stations, is one of our regular bookings from Neyveli. Tell us your flight or train time and we will suggest a pickup time with buffer for traffic entering Chennai.',
      },
      {
        question: 'Which are the most booked one way routes from Neyveli?',
        answer: 'Neyveli to Chennai, Neyveli to Pondicherry and Neyveli to Bangalore are booked most often. The fare for every car type is shown on each route page before you book.',
      },
      {
        question: 'Do you pick up from homes in the Neyveli township?',
        answer: 'Yes, pickup is door-to-door from homes across the township blocks and Mandarakuppam. Share your block, exact address and a nearby landmark when you book.',
      },
    ],
  },
  coimbatore: {
    intro: [
      'Coimbatore is the main gateway to western Tamil Nadu and the Nilgiris. A one way drop taxi from Coimbatore is most often booked to Bangalore for work, to Chennai for flights and family trips, and up the hills to Ooty and Coonoor for weekends. You pay only for the outward leg, so it suits travellers returning by train or flight.',
      'Pickups are door-to-door from homes, hotels and hospitals across the city, including RS Puram, Peelamedu, Saravanampatti and the IT corridor side. For airport and station pickups, share your flight or train details so the car is timed to your arrival.',
    ],
    pickupPoints: [
      { name: 'Coimbatore International Airport (CJB)', note: 'Share your flight number and landing time; pickup is from the arrivals side.' },
      { name: 'Coimbatore Junction and Coimbatore North stations', note: 'Tell us your train number and coach; we confirm the exact pickup point on call.' },
      { name: 'Gandhipuram and Singanallur bus stands', note: 'Useful if you are connecting from a bus and continuing outstation by cab.' },
      { name: 'Hospitals, hotels and IT parks', note: 'Door pickup from hospitals and hotels, and from offices in Saravanampatti, Peelamedu and TIDEL Park side.' },
    ],
    tips: [
      'For Ooty, the Mettupalayam ghat road is the usual climb; a morning start avoids the slowest hairpin traffic.',
      'Bangalore trips cross into Karnataka, so a state permit is needed; permit and toll charges are extra, paid as per actuals.',
      'Chennai is a long drive from Coimbatore; an early start or a night departure makes the trip easier.',
    ],
    faqs: [
      { question: 'Can I book a one way taxi from Coimbatore airport to Ooty or Bangalore?', answer: 'Yes. Airport pickup to Ooty, Bangalore, Chennai and other cities is a regular Coimbatore booking. Share your flight number and landing time and you pay only for the one way trip.' },
      { question: 'Which are the most booked one way routes from Coimbatore?', answer: 'Coimbatore to Bangalore and Coimbatore to Chennai are booked most often, along with hill trips to Ooty. The fare for every car type is shown on each route page before you book.' },
      { question: 'Do you pick up from Coimbatore Junction station?', answer: 'Yes, we pick up from Coimbatore Junction, Coimbatore North and other stations in the city. Share your train number and arrival time when you book.' },
    ],
  },
  madurai: {
    intro: [
      'Madurai is the main city of southern Tamil Nadu, known for the Meenakshi temple and as a hub for the districts around it. A one way drop taxi from Madurai is most often booked to Chennai for flights and hospital visits, to Bangalore for work, and to Rameswaram, Kodaikanal and Tirunelveli side for family and temple trips.',
      'Pickups are door-to-door from homes, hotels and hospitals across the city. Madurai is also a common arrival point for travellers heading further south, so airport and station pickups with onward drop to your home town are regular bookings.',
    ],
    pickupPoints: [
      { name: 'Madurai Airport (IXM)', note: 'Share your flight number and landing time; pickup is from the arrivals side.' },
      { name: 'Madurai Junction station', note: 'Tell us your train number and coach; we confirm the exact pickup point on call.' },
      { name: 'Mattuthavani and Arapalayam bus stands', note: 'Useful if you are arriving by bus and continuing by cab to your home town.' },
      { name: 'Hotels and hospitals in the city', note: 'Door pickup from hotels near the temple area and hospitals across Madurai.' },
    ],
    tips: [
      'For Chennai flights, start with buffer: the highway run is long and entering Chennai is the slowest stretch.',
      'Rameswaram and Kodaikanal trips are easier with a morning start, especially on festival and long-weekend days.',
      'Bangalore trips cross into Karnataka, so a state permit is needed; permit and toll charges are extra, paid as per actuals.',
    ],
    faqs: [
      { question: 'Can I book a one way taxi from Madurai airport to Rameswaram or Kodaikanal?', answer: 'Yes. Airport pickup with onward drop to Rameswaram, Kodaikanal, Tirunelveli side and other towns is a regular Madurai booking. Share your flight details and pay only for the one way trip.' },
      { question: 'Which are the most booked one way routes from Madurai?', answer: 'Madurai to Chennai and Madurai to Bangalore are booked most often. The fare for every car type is shown on each route page before you book.' },
      { question: 'Do you pick up from Madurai Junction station?', answer: 'Yes, we pick up from Madurai Junction and the city bus stands. Share your train or bus arrival details when you book so the car is timed to you.' },
    ],
  },
  salem: {
    intro: [
      'Salem sits on the highway junction between Bangalore, Chennai and the southern districts, which makes it a natural one way taxi city. Drop taxis from Salem are most often booked to Bangalore, to Chennai, and up to Yercaud for weekends. You pay only for the direction you travel.',
      'Pickups are door-to-door from homes, hotels and hospitals across Salem, including Fairlands, Alagapuram and the Steel Plant side. Salem is also a common pickup point for travellers from Namakkal, Attur and nearby towns heading to Bangalore airport.',
    ],
    pickupPoints: [
      { name: 'Salem Junction station', note: 'Tell us your train number and coach; we confirm the exact pickup point on call.' },
      { name: 'Salem central bus stand (new bus stand)', note: 'Useful if you are arriving by bus and continuing to Bangalore or Chennai by cab.' },
      { name: 'Hospitals and hotels in the city', note: 'Door pickup from hospitals and hotels across Salem.' },
      { name: 'Steel Plant and industrial areas', note: 'Pickup from the Steel Plant township side and industrial estates; share the exact gate or landmark.' },
    ],
    tips: [
      'Bangalore is the most common Salem trip; early starts beat Hosur-side traffic, and a Karnataka permit is needed — permit and tolls are extra.',
      'Yercaud is a short hill climb from Salem; morning starts are best on weekends when the ghat road is busy.',
      'For Bangalore airport drops, tell us your flight time and we will suggest a pickup time with buffer.',
    ],
    faqs: [
      { question: 'Can I book a one way taxi from Salem to Bangalore airport?', answer: 'Yes, Salem to Bangalore, including Kempegowda International Airport, is one of our most regular bookings. Share your flight time and we will plan the pickup with buffer for Hosur-side traffic.' },
      { question: 'Which are the most booked one way routes from Salem?', answer: 'Salem to Bangalore and Salem to Chennai are booked most often, along with Yercaud weekend drops. The fare for every car type is shown on each route page before you book.' },
      { question: 'Do you pick up from Salem Junction and the bus stand?', answer: 'Yes, we pick up from Salem Junction, the central bus stand and door-to-door from homes and hotels. Share your arrival details when you book.' },
    ],
  },
  trichy: {
    intro: [
      'Trichy (Tiruchirappalli) is the centre point of Tamil Nadu, with road and rail links in every direction. A one way drop taxi from Trichy is most often booked to Chennai, to Bangalore, and to Thanjavur, Kumbakonam and the delta towns for temple and family trips. You pay only for the outward leg.',
      'Pickups are door-to-door from homes, hotels and hospitals across the city, including Srirangam and the BHEL township side. Trichy airport arrivals heading to Thanjavur, Kumbakonam or their home towns are regular bookings.',
    ],
    pickupPoints: [
      { name: 'Trichy International Airport (TRZ)', note: 'Share your flight number and landing time; pickup is from the arrivals side.' },
      { name: 'Trichy Junction station', note: 'Tell us your train number and coach; we confirm the exact pickup point on call.' },
      { name: 'Central and Chatram bus stands', note: 'Useful if you are connecting from a bus and continuing outstation by cab.' },
      { name: 'Srirangam, hotels and hospitals', note: 'Door pickup from Srirangam, hotels and hospitals across Trichy.' },
    ],
    tips: [
      'For Chennai, the highway via Villupuram is the usual run; start with buffer if you have a flight or train to catch.',
      'Thanjavur and Kumbakonam are short drops from Trichy; morning starts suit temple visit timings.',
      'Bangalore trips cross into Karnataka, so a state permit is needed; permit and toll charges are extra, paid as per actuals.',
    ],
    faqs: [
      { question: 'Can I book a one way taxi from Trichy airport to Thanjavur or Kumbakonam?', answer: 'Yes. Airport pickup with onward drop to Thanjavur, Kumbakonam and other delta towns is a regular Trichy booking. Share your flight details and pay only for the one way trip.' },
      { question: 'Which are the most booked one way routes from Trichy?', answer: 'Trichy to Chennai and Trichy to Bangalore are booked most often. The fare for every car type is shown on each route page before you book.' },
      { question: 'Do you pick up from Trichy Junction station?', answer: 'Yes, we pick up from Trichy Junction, the bus stands and door-to-door from homes and hotels. Share your arrival details when you book.' },
    ],
  },
  vellore: {
    intro: [
      'Vellore is best known for CMC hospital, and most one way taxi bookings from Vellore are hospital-related: patients and families travelling to Chennai or Bangalore after treatment, or arriving for appointments. You pay only for the one way trip, which suits hospital travel where the return date is uncertain.',
      'Pickups are door-to-door from homes, hotels and lodges around CMC and across Vellore, as well as from Katpadi station for train arrivals. Tell us if the passenger needs extra time or help getting into the car, and we will plan the pickup accordingly.',
    ],
    pickupPoints: [
      { name: 'CMC Vellore and nearby lodges/hotels', note: 'Door pickup from the hospital area and the lodges around it; share the exact lodge name and street.' },
      { name: 'Katpadi Junction station', note: 'The main railhead for Vellore; share your train number and arrival time.' },
      { name: 'Vellore bus stands', note: 'Pickup from the new and old bus stands for travellers connecting by cab.' },
      { name: 'Homes and hotels across Vellore', note: 'Door pickup anywhere in the city, including Gandhi Nagar and Sathuvachari side.' },
    ],
    tips: [
      'Chennai is the most common Vellore trip; for airport drops, start with buffer for traffic entering Chennai.',
      'For CMC discharge-day travel, book once the discharge time is confirmed and keep the driver updated on WhatsApp.',
      'Bangalore trips cross into Karnataka, so a state permit is needed; permit and toll charges are extra, paid as per actuals.',
    ],
    faqs: [
      { question: 'Can I book a one way taxi from CMC Vellore to Chennai airport?', answer: 'Yes. Hospital-area pickup to Chennai, including Chennai airport and the railway stations, is one of our most regular Vellore bookings. Share your flight time and we will suggest a pickup time with buffer.' },
      { question: 'Which are the most booked one way routes from Vellore?', answer: 'Vellore to Chennai and Vellore to Bangalore are booked most often. The fare for every car type is shown on each route page before you book.' },
      { question: 'Do you pick up from Katpadi station?', answer: 'Yes, Katpadi Junction is the main station for Vellore and we pick up from there regularly. Share your train number and arrival time when you book.' },
    ],
  },
  ooty: {
    intro: [
      'Ooty (Udhagamandalam) is the Nilgiris hill station most travellers reach by road. A one way drop taxi from Ooty is most often booked down to Coimbatore for flights and trains, to Bangalore, and to Chennai for longer family trips. You pay only for the outward leg, which suits visitors returning by another route.',
      'Pickups are door-to-door from hotels, resorts, cottages and homes across Ooty and nearby Coonoor side. Hill roads are slower than highway driving, so we plan pickup times around your flight or train with proper buffer.',
    ],
    pickupPoints: [
      { name: 'Hotels, resorts and cottages in Ooty', note: 'Door pickup from your stay; share the exact property name and location pin if possible.' },
      { name: 'Ooty bus stand and railway station', note: 'Pickup near the bus stand and the Nilgiri Mountain Railway station side.' },
      { name: 'Coonoor side', note: 'Pickup from Coonoor and nearby areas on the way down the hills; give the exact location when you book.' },
      { name: 'Homes across Ooty town', note: 'Door pickup from homes in Ooty; share a nearby landmark as hill addresses can be hard to find.' },
    ],
    tips: [
      'The descent to Coimbatore via Mettupalayam takes longer than the distance suggests; start early for flights and trains.',
      'Weekend and season traffic on the ghat road is heavy; morning departures are strongly recommended.',
      'Bangalore trips cross into Karnataka, so a state permit is needed; permit and toll charges are extra, paid as per actuals.',
    ],
    faqs: [
      { question: 'Can I book a one way taxi from Ooty to Coimbatore airport?', answer: 'Yes. Ooty to Coimbatore, including the airport and railway station, is a regular booking. Share your flight or train time and we will suggest a pickup time with buffer for the ghat road.' },
      { question: 'Which are the most booked one way routes from Ooty?', answer: 'Ooty to Bangalore and Ooty to Chennai are booked most often, along with drops to Coimbatore. The fare for every car type is shown on each route page before you book.' },
      { question: 'Do you pick up from hotels and resorts in Ooty?', answer: 'Yes, pickup is door-to-door from hotels, resorts, cottages and homes in Ooty and Coonoor side. Share the property name and a location pin when you book.' },
    ],
  },
};
