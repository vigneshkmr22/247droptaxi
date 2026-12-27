// Hand-written extra content for the busiest hub city pages (Chennai, Bangalore, Pondicherry).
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
};
