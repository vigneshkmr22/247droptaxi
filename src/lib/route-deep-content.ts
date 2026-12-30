// Deep, hand-written content for the busiest corridors (SEO batch 3). Keyed by city pair in either
// direction; {from} and {to} are filled for the page direction, and pickup text is chosen for the
// origin city. Keep claims general and factual (roads, towns, seasons, landmarks): distances, times
// and fares always come from the catalogue, never hard-coded here. No policy terms (advance,
// cancellation, waiting) — those are the owner's to confirm. Toll/permit: extra as per actuals.
import type { Faq } from './types';

export interface DeepSection {
  heading: string;
  paragraphs: string[];
}

export interface DeepContent {
  intro: string[];
  timing: string;
  /** Pickup/drop areas for the alphabetically-first / second city slug of the pair. */
  pickupA: string;
  pickupB: string;
  breaks: string;
  season: string;
  faqs: Faq[];
}

const key = (a: string, b: string) => [a, b].sort().join('|');

export const DEEP: Record<string, DeepContent> = {
  [key('chennai', 'pondicherry')]: {
    intro: [
      'The {from} to {to} trip is one of the most booked weekend drives on the Tamil Nadu coast. People take it for a short break by the sea, a stay in the French Quarter or Auroville, college and hospital visits, and onward travel along the coast towards Cuddalore and Chidambaram. Because the drive is short enough to do in a morning, a one way drop works well when you plan to stay a few days and return by train or bus, or the other way round.',
      'You have two roads to choose from, and they feel quite different. The East Coast Road (ECR) runs close to the sea through Mahabalipuram and Marakkanam, with fishing villages, beach resorts and salt pans along the way. The inland NH32 route through Chengalpattu and Tindivanam is a straighter highway drive and is often the quicker option when ECR traffic is heavy. Tell us your preference when you book; if you have none, the driver will take the road that suits the traffic on the day.',
    ],
    timing:
      'Leaving {from} early in the morning usually gives the smoothest run, before office traffic builds up on the city exits. Friday evenings and long-weekend mornings towards Pondicherry are busy on both roads, and Sunday evenings back towards Chennai are the slowest of the week, so add buffer if you have a train or flight to catch at the other end.',
    pickupA:
      'In Chennai, common pickups are Chennai International Airport, Chennai Central and Egmore stations, and the southern neighbourhoods along the ECR and OMR such as Thiruvanmiyur, Sholinganallur and Navalur, which are already on the way out of the city. If you are starting from north or west Chennai, an early start helps you cross the city before traffic builds.',
    pickupB:
      'In Pondicherry, common pickups are White Town and the French Quarter, the Rock Beach area, Auroville and the ECR resorts, and the main bus stand. Many customers also book the drop to Auroville or a beach property outside town rather than the centre; give the exact address so the fare is confirmed for your drop point.',
    breaks:
      'Mahabalipuram, about halfway on the ECR, is the natural break: the Shore Temple and the rock carvings are a short detour from the road, and there are plenty of places for coffee or breakfast. On the inland route, Tindivanam is the usual refreshment stop. At the Pondicherry end, the Promenade, the French Quarter streets and Auroville are the places most visitors head to first.',
    season:
      'October to February is the pleasant season on this coast. The north-east monsoon can bring heavy rain spells between October and December, when the ECR needs slower, careful driving. Summer afternoons are hot and humid, so a morning or evening drive is more comfortable.',
    faqs: [
      {
        question: 'Which is better from {from} to {to}, the ECR or the inland road?',
        answer:
          'The ECR is the scenic coastal road through Mahabalipuram and suits a relaxed weekend drive. The inland NH32 route through Tindivanam is often quicker when coastal traffic is heavy. Tell us your preference while booking and the driver will confirm on the day.',
      },
      {
        question: 'Can I stop at Mahabalipuram on the way from {from} to {to}?',
        answer:
          'Mahabalipuram is on the ECR route, so a short stop there is easy to plan. Mention it in the booking notes so the driver can plan the timing, and any extra waiting or detour is confirmed with the office before the trip.',
      },
      {
        question: 'Can the taxi drop me in Auroville instead of Pondicherry town?',
        answer:
          'Yes, Auroville and the ECR resorts outside Pondicherry are common drop points. Share the exact address or location pin when you book so the fare is confirmed for that drop point.',
      },
      {
        question: 'Is a state permit needed for the {from} to {to} trip?',
        answer:
          'Pondicherry is a Union Territory, so a permit fee can apply when the car crosses into it. Toll and permit charges are extra and paid as per actuals during the trip; the fare shown on this page covers the car, driver batta and the one way drive.',
      },
    ],
  },
  [key('chennai', 'bangalore')]: {
    intro: [
      'The Chennai–Bangalore road is the busiest intercity corridor in the south, and the {from} to {to} drive is made every day for work, family visits, airport connections and shifting between the two cities. A one way drop taxi suits travellers who are flying or taking a train in one direction, carrying luggage that is awkward on a bus, or travelling with children and elders who need door to door comfort and stops when they want them.',
      'Almost the whole journey is on the NH48 highway through Sriperumbudur, Ranipet, Vellore, Krishnagiri and Hosur. The road is a wide divided highway for most of the way, with industrial towns and toll plazas along it, and the drive becomes city traffic again only at the two ends. Crossing from Tamil Nadu into Karnataka near Hosur is part of the route, so keep your booking details handy if the car is stopped for a routine check.',
    ],
    timing:
      'An early morning or late night start from {from} avoids the worst city traffic at both ends. Weekday evenings near Sriperumbudur and the Hosur–Bangalore stretch during office hours are the slowest parts of the trip, and Friday evening departures towards Bangalore and Sunday evening returns are busy. If you are connecting to a flight, plan to reach the airport side of the city well ahead of your reporting time.',
    pickupA:
      'In Bangalore, common pickups are Kempegowda International Airport, KSR Bengaluru City and Yesvantpur stations, and the tech corridors around Whitefield, Electronic City, Koramangala and Hebbal. The airport is well outside the city on the Hyderabad road, so mention it clearly if your pickup or drop is the airport rather than a city address.',
    pickupB:
      'In Chennai, common pickups are Chennai International Airport, Central and Egmore stations, and the western and southern neighbourhoods such as Porur, Guindy, Velachery and Tambaram, which connect quickly to the highway. Pickups from north Chennai are easier early in the morning before cross-city traffic builds.',
    breaks:
      'Vellore and Krishnagiri are the usual meal and rest stops, both with highway restaurants and fuel stations. Ambur, between Vellore and Krishnagiri, is famous for its biryani and is a popular lunch halt. If you have time at the Bangalore end, most visitors head to Cubbon Park, Lalbagh or the palace; in Chennai, Marina Beach and the Kapaleeshwarar Temple in Mylapore are the classic first stops.',
    season:
      'The highway is an all-weather road, but heavy monsoon rain can slow the Hosur ghat-side stretches and the city entries. Winter mornings can be misty around Krishnagiri and Hosur. Summer drives are hot on the plains, so carry water and plan a shaded break.',
    faqs: [
      {
        question: 'Is there a state permit charge on the {from} to {to} trip?',
        answer:
          'The route crosses between Tamil Nadu and Karnataka, so a state permit fee can apply. Toll and permit charges are extra and paid as per actuals during the trip; the fare on this page includes the car and driver batta for the one way drive.',
      },
      {
        question: 'Can I book the {from} to {to} taxi for an airport pickup or drop?',
        answer:
          'Yes. Chennai and Bangalore airport pickups and drops are common on this route. Share your flight details and exact terminal when you book so the driver can plan the timing and meeting point.',
      },
      {
        question: 'Where do drivers usually stop for food between {from} and {to}?',
        answer:
          'Vellore, Ambur and Krishnagiri are the usual highway stops, with restaurants and restrooms along NH48. Tell the driver when you would like to break and for how long, and the stop can be planned around your schedule.',
      },
      {
        question: 'Should I start early or travel overnight from {from} to {to}?',
        answer:
          'Both work. An early start avoids city traffic and gets you there by afternoon, while an overnight drive is cooler and the highway is quieter, though you should plan a rest stop. Mention your preference when booking so the driver is planned accordingly.',
      },
    ],
  },
  [key('chennai', 'coimbatore')]: {
    intro: [
      'The {from} to {to} drive crosses Tamil Nadu from the coast to the foothills of the Western Ghats. It is a regular trip for business in the textile and engineering belt, college admissions and hospital visits in Coimbatore, and onward journeys to Ooty, Valparai and Palakkad. Because it is a long drive, many customers prefer a one way drop with proper breaks over an overnight bus, especially with family and luggage.',
      'The road follows NH48 through Vellore and Krishnagiri, then NH544 through Dharmapuri, Salem and Erode into Coimbatore. It is national highway almost all the way, passing industrial towns, farmland and the Salem–Erode corridor before the landscape turns greener near the ghats. The last stretch into Coimbatore can be slow at peak hours, so the final part of the trip needs a little patience.',
    ],
    timing:
      'Start early from {from} if you want to reach in daylight with comfortable breaks, or travel overnight and arrive in the morning. Leaving the city before the morning peak and avoiding the evening rush at the destination end makes a noticeable difference. Long weekends see heavier traffic around Salem and the Coimbatore entry.',
    pickupA:
      'In Chennai, common pickups are the airport, Central and Egmore stations, and western neighbourhoods such as Porur, Koyambedu and Ambattur that connect to the highway quickly. An early pickup helps you clear Sriperumbudur before industrial traffic builds.',
    pickupB:
      'In Coimbatore, common pickups are Coimbatore International Airport, Coimbatore Junction, and areas such as RS Puram, Peelamedu, Saravanampatti and Gandhipuram. Many customers continue from Coimbatore to Ooty or Valparai, so mention your final destination if it is beyond the city.',
    breaks:
      'Salem and Erode are the natural halfway breaks, both with plenty of highway restaurants. Dharmapuri and Krishnagiri also work for a shorter stop. Near Coimbatore, the Isha Yoga Center at the foothills of Velliangiri and the Marudamalai Temple are popular detours, and the Siruvani side is green and quiet if you have an extra half day.',
    season:
      'The plains sections are hot in summer, so an early start and a shaded lunch break help. Monsoon rain can slow the Salem–Erode stretch and make the ghat-side roads towards Ooty and Valparai slippery, so onward hill travel in heavy rain needs extra time. Winter is the most comfortable season for this drive.',
    faqs: [
      {
        question: 'Is the {from} to {to} drive suitable for an overnight trip?',
        answer:
          'Yes, many customers travel overnight and reach in the morning. The highway is well lit in stretches and has fuel stations and restaurants through the night. Mention the overnight plan when booking so the driver is rested and planned for it.',
      },
      {
        question: 'Can I continue from Coimbatore to Ooty in the same booking?',
        answer:
          'Coimbatore is the usual gateway to Ooty via Mettupalayam and Coonoor. If your final destination is Ooty or Valparai rather than Coimbatore city, tell us while booking so the route and fare are confirmed for the full trip.',
      },
      {
        question: 'Where is a good halfway stop between {from} and {to}?',
        answer:
          'Salem is roughly the halfway point and Erode is a little further along; both have highway restaurants and restrooms. Many families split the drive with a meal break at one of these towns.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer:
          'No. The fare shown includes the car and driver batta for the one way drive. Toll charges along the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('bangalore', 'salem')]: {
    intro: [
      'The {from} to {to} trip is the first leg of many journeys into Tamil Nadu. Salem is a steel, textile and mango city, a rail and highway junction, and the gateway to the Yercaud hill station. Customers book this drop for business in Salem, family visits, college travel, and onward trips to Yercaud, Erode, Coimbatore and Madurai without paying for a return car.',
      'The road is NH44 through Hosur, Krishnagiri and Dharmapuri, a divided national highway for almost the entire drive. You cross from Karnataka into Tamil Nadu shortly after Hosur, descend from the Bangalore plateau, and the landscape opens into farmland and rocky hills around Dharmapuri and Salem. It is a straightforward highway drive with toll plazas at intervals.',
    ],
    timing:
      'Leaving {from} outside the morning and evening office peaks makes the Hosur stretch much easier, especially on weekdays when industrial traffic is heavy. Friday evenings towards Salem and Sunday evenings back towards Bangalore are the busiest windows. An early start also lets you continue to Yercaud the same day in daylight.',
    pickupA:
      'In Bangalore, common pickups are Electronic City, Koramangala, Whitefield, Hebbal and the Majestic area, plus KSR Bengaluru City and Yesvantpur stations. Electronic City and Bommasandra pickups are already on the Hosur road and save city-crossing time. Airport pickups are possible but add a long cross-city leg, so mention the airport clearly when booking.',
    pickupB:
      'In Salem, common pickups are Salem Junction, the central bus stand, Fairlands, Hasthampatti and the steel plant side of the city. If you are heading to Yercaud, say so while booking; the hill road starts from the Salem side and the drop can be planned to your hotel or home there.',
    breaks:
      'Krishnagiri and Dharmapuri are the usual refreshment stops, with highway restaurants along NH44. If you have time in Salem, the Yercaud foothills, the Mettur Dam side and the textile markets are the local draws, and Salem mangoes are worth buying in season. Yercaud itself, with its lake and viewpoints, is the most popular onward detour.',
    season:
      'Summer is hot around Salem and Dharmapuri, so a morning drive is more comfortable. Monsoon showers can be heavy on the Hosur–Krishnagiri stretch. Mango season in early summer is a pleasant time to travel, and Yercaud is at its greenest after the rains.',
    faqs: [
      {
        question: 'Can I go from {from} straight to Yercaud instead of Salem?',
        answer:
          'Yes. Salem is the gateway to Yercaud and the hill road climbs from the Salem side. Tell us your Yercaud address while booking so the fare and timing are confirmed for the full trip including the hill stretch.',
      },
      {
        question: 'Is there a state permit charge between {from} and {to}?',
        answer:
          'The route crosses from Karnataka into Tamil Nadu near Hosur, so a state permit fee can apply. Toll and permit charges are extra and paid as per actuals; the fare on this page covers the car and driver batta.',
      },
      {
        question: 'What is the best time to leave {from} for {to}?',
        answer:
          'Early morning or late evening usually avoids the Hosur office-hour traffic. On Fridays, leaving before the evening rush or later at night is noticeably smoother than a peak-hour start.',
      },
      {
        question: 'Can I book this taxi for a same-day return as well?',
        answer:
          'This page is for the one way drop. If you need to return the same day or keep the car in Salem, choose the round trip option on the home page or tell the office, and the fare will be quoted for that plan.',
      },
    ],
  },
  [key('chennai', 'madurai')]: {
    intro: [
      'The {from} to {to} drive runs the length of the Tamil heartland to one of its oldest cities. Madurai is famous for the Meenakshi Amman Temple and is a centre for weddings, temple visits, business and onward travel to Rameswaram, Kodaikanal and the southern districts. Customers choose a one way drop for family functions and pilgrimages where the return is by train or flight, and for comfortable travel with elders.',
      'Most of the journey is on NH38 through Chengalpattu, Tindivanam, Villupuram, Perambalur, Trichy and Dindigul. It is a four-lane national highway for long stretches, passing temple towns, farmland and the Trichy delta country before turning towards Madurai. The road is straightforward, with toll plazas and highway restaurants at regular intervals.',
    ],
    timing:
      'A night departure from {from} is popular on this route, reaching Madurai in the morning for temple visits or functions. If you prefer daylight driving, start early to clear the Chennai exit and reach before the evening city traffic. Festival periods, especially around Chithirai in Madurai and Pongal travel season, see heavier traffic and should be booked ahead.',
    pickupA:
      'In Chennai, common pickups are the airport, Central and Egmore stations, and southern neighbourhoods such as Tambaram, Chromepet, Guindy and Velachery, which join the highway towards Chengalpattu quickly. Kilambakkam bus terminus side pickups are also common for southbound trips.',
    pickupB:
      'In Madurai, common pickups are Madurai Airport, Madurai Junction, the Mattuthavani and Arapalayam bus stands, and areas around the Meenakshi Temple, Anna Nagar and KK Nagar. If you are continuing to Rameswaram or Kodaikanal, mention the final destination while booking.',
    breaks:
      'Trichy and Dindigul are the natural breaks, with Villupuram and Perambalur for shorter stops. In Madurai, the Meenakshi Amman Temple, Thirumalai Nayakkar Mahal and the Gandhi Memorial Museum are the main sights, and the city is famous for its food, from jigarthanda to late-night dosa stalls near the temple.',
    season:
      'Madurai is hot for much of the year, so carry water and plan breaks in shade. The north-east monsoon brings rain to the coastal and delta sections. Temple festival seasons are crowded and joyful but busy on the roads, so allow extra time within the city.',
    faqs: [
      {
        question: 'Can I travel overnight from {from} to {to}?',
        answer:
          'Yes, overnight travel is common on this route and gets you to Madurai in the morning. The highway has fuel stations and restaurants through the night. Mention the plan while booking so the driver is rested and prepared.',
      },
      {
        question: 'Can I continue from Madurai to Rameswaram or Kodaikanal?',
        answer:
          'Madurai is the usual gateway to both. If your final destination is Rameswaram, Kodaikanal or another town beyond Madurai, tell us while booking so the full route and fare are confirmed.',
      },
      {
        question: 'Where do drivers stop for food between {from} and {to}?',
        answer:
          'Villupuram, Perambalur, Trichy and Dindigul all have highway restaurants. Trichy is roughly the midpoint and the most common meal stop on this drive.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer:
          'No. The fare includes the car and driver batta for the one way drive. Toll charges on the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('chennai', 'trichy')]: {
    intro: [
      'The {from} to {to} trip connects Chennai with the Cauvery delta country. Trichy, or Tiruchirappalli, is known for the Rockfort Temple and the great Srirangam temple island, and it is a junction for onward travel to Thanjavur, Kumbakonam, Madurai and the delta towns. Customers book this drop for temple visits, weddings, college travel and business, often returning by train.',
      'The road follows NH38 through Chengalpattu, Tindivanam, Villupuram, Ulundurpet and Perambalur. It is a divided national highway for most of the way, running through farmland and small towns before reaching the Cauvery and Kollidam river crossings near Trichy. The drive is steady highway running with toll plazas along the route.',
    ],
    timing:
      'An early start from {from} avoids the city-exit traffic and reaches Trichy by afternoon; a night departure is also common for morning temple visits. Weekends and festival days around Srirangam can be busy within Trichy, so allow extra time for the final stretch to your address.',
    pickupA:
      'In Chennai, common pickups are the airport, Central and Egmore stations, and southern areas such as Tambaram, Chromepet and Velachery, which connect to the highway towards Chengalpattu without crossing the whole city.',
    pickupB:
      'In Trichy, common pickups are Trichy International Airport, Trichy Junction, the central bus stand, and areas such as Srirangam, Cantonment, Thillai Nagar and KK Nagar. If you are continuing to Thanjavur or Kumbakonam, mention it while booking.',
    breaks:
      'Villupuram and Perambalur are the usual refreshment stops. In Trichy, the Rockfort Ucchi Pillayar Temple, Srirangam Ranganathaswamy Temple and the Kallanai dam side are the main sights. Thanjavur with its Brihadeeswarar Temple is a popular onward detour from Trichy.',
    season:
      'The delta is hot and humid in summer, so a morning drive is more comfortable. Monsoon rain can slow the highway in spells. Temple festival periods at Srirangam draw large crowds and busy city roads, so book ahead and allow extra time.',
    faqs: [
      {
        question: 'Can I visit Srirangam and continue to Thanjavur from Trichy?',
        answer:
          'Yes, Trichy is the natural base for Srirangam and the onward drive to Thanjavur and Kumbakonam. If your final drop is beyond Trichy, tell us while booking so the route and fare cover the full trip.',
      },
      {
        question: 'Is an overnight drive from {from} to {to} a good idea?',
        answer:
          'Many customers travel overnight and reach Trichy in the morning for temple visits or functions. The highway has services through the night; mention the plan while booking so the driver is prepared.',
      },
      {
        question: 'Where is a good food stop between {from} and {to}?',
        answer:
          'Villupuram and Perambalur have highway restaurants and are the usual stops. Ulundurpet is another option depending on when you start.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer:
          'No. The fare covers the car and driver batta for the one way drive. Toll charges are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('bangalore', 'coimbatore')]: {
    intro: [
      'The {from} to {to} drive links the tech capital with the textile and engineering city at the foot of the Western Ghats. It is booked for business travel, college and hospital visits, family trips and onward journeys to Ooty, Valparai and Palakkad. A one way drop suits travellers who fly or take the train in one direction and want a comfortable highway drive with breaks in the other.',
      'The route follows NH44 through Hosur, Krishnagiri and Dharmapuri to Salem, then NH544 through Erode, Perundurai and Avinashi into Coimbatore. It is national highway almost throughout, crossing from Karnataka into Tamil Nadu near Hosur and running through the Salem–Erode industrial corridor before the greener approach to Coimbatore.',
    ],
    timing:
      'Start early from {from} to clear the Hosur stretch before office traffic and to reach Coimbatore in daylight. Friday evenings out of Bangalore and Sunday evenings back are the busiest windows. If you are continuing to Ooty, a morning arrival in Coimbatore lets you climb the ghat road in daylight.',
    pickupA:
      'In Bangalore, common pickups are Electronic City, Koramangala, Whitefield, Hebbal and Majestic, plus KSR Bengaluru City and Yesvantpur stations. Electronic City pickups join the Hosur road directly. Airport pickups add a long cross-city leg, so flag the airport clearly when booking.',
    pickupB:
      'In Coimbatore, common pickups are Coimbatore International Airport, Coimbatore Junction, RS Puram, Peelamedu, Saravanampatti and Gandhipuram. Mention if your final destination is Ooty, Valparai or another town beyond the city so the full trip is planned.',
    breaks:
      'Salem and Erode are the usual meal stops, with Krishnagiri and Dharmapuri for shorter breaks. Near Coimbatore, the Isha Yoga Center and Marudamalai Temple are popular detours, and the road onwards to Mettupalayam and the Nilgiris is the start of the Ooty climb.',
    season:
      'Summer is hot on the Salem–Erode plains, so an early start helps. Monsoon rain can slow the highway and makes the onward ghat roads to Ooty and Valparai slippery, so allow extra time in heavy rain. Winter is the most comfortable season for the drive.',
    faqs: [
      {
        question: 'Is there a state permit charge on the {from} to {to} trip?',
        answer:
          'The route crosses from Karnataka into Tamil Nadu near Hosur, so a state permit fee can apply. Toll and permit charges are extra and paid as per actuals; the fare on this page includes the car and driver batta.',
      },
      {
        question: 'Can I continue from Coimbatore to Ooty in the same trip?',
        answer:
          'Yes, Coimbatore is the gateway to Ooty via Mettupalayam and Coonoor. If Ooty or Valparai is your final destination, tell us while booking so the route and fare are confirmed for the complete journey.',
      },
      {
        question: 'Where is the best halfway stop between {from} and {to}?',
        answer:
          'Salem is close to halfway and Erode is a little beyond; both have highway restaurants and restrooms. Many travellers plan lunch at one of these towns.',
      },
      {
        question: 'Should I avoid travelling on Friday evening from {from}?',
        answer:
          'Friday evening traffic out of Bangalore towards Hosur is heavy. Leaving earlier in the afternoon, later at night or early on Saturday morning usually makes the first stretch much smoother.',
      },
    ],
  },
  [key('bangalore', 'pondicherry')]: {
    intro: [
      'The {from} to {to} trip is a favourite weekend escape, from the city to the sea. Pondicherry draws visitors for its French Quarter streets, the Rock Beach promenade, Auroville and a slower pace, while the return direction is booked by residents and students heading to Bangalore for work, flights and trains. A one way drop works well when you stay a few days and return differently.',
      'The usual road runs through Hosur and Krishnagiri, then via Tiruvannamalai and Tindivanam towards the coast, crossing from Karnataka into Tamil Nadu and finally into the Puducherry Union Territory. The first part is national highway, and the later stretches are state highways through temple towns and farmland, so the drive feels more varied than a pure expressway run. The exact road can change with traffic and road works.',
    ],
    timing:
      'An early start from {from} clears the Hosur traffic and gets you to the coast by afternoon. Friday evening and long-weekend departures are busy, and Sunday evening returns towards Bangalore are slow, so add buffer if you have a flight or train to catch. Daylight driving is more comfortable on the state highway stretches.',
    pickupA:
      'In Bangalore, common pickups are Electronic City, Koramangala, Whitefield, Indiranagar and Hebbal, plus the city railway stations. Electronic City and Sarjapur side pickups join the Hosur road quickly. Airport pickups are possible with extra cross-city time, so mention the airport while booking.',
    pickupB:
      'In Pondicherry, common pickups are White Town and the French Quarter, Rock Beach, Auroville and the ECR resorts, and the main bus stand. If your stay is in Auroville or outside town, share the exact location so the fare is confirmed for that point.',
    breaks:
      'Tiruvannamalai, with the great Arunachaleswarar Temple at the foot of the hill, is the most interesting break on this route, and Krishnagiri and Tindivanam work for food and fuel. At the coast, the Promenade, French Quarter cafes and Auroville are where most visitors spend their time.',
    season:
      'October to February is the pleasant season in Pondicherry. The north-east monsoon can bring heavy coastal rain between October and December, and summer is hot and humid, so morning and evening drives are more comfortable. Long weekends fill the town, so book the taxi and stay ahead.',
    faqs: [
      {
        question: 'Can I stop at Tiruvannamalai on the way from {from} to {to}?',
        answer:
          'Tiruvannamalai is on the usual route, so a temple stop there can be planned. Mention it in the booking notes so the driver can plan timing, and any extra waiting or detour is confirmed with the office before the trip.',
      },
      {
        question: 'Are permit charges applicable on the {from} to {to} trip?',
        answer:
          'The route crosses state borders and enters the Puducherry Union Territory, so permit fees can apply. Toll and permit charges are extra and paid as per actuals; the fare shown covers the car and driver batta.',
      },
      {
        question: 'Can the taxi drop me in Auroville instead of Pondicherry town?',
        answer:
          'Yes, Auroville and the ECR resorts are common drop points on this route. Share the exact address or location pin while booking so the fare is confirmed for your drop.',
      },
      {
        question: 'Is this drive better done in daylight?',
        answer:
          'Daylight is more comfortable because part of the route is state highway through towns. An early morning start from {from} gives you the full drive in daylight with time for a break.',
      },
    ],
  },
  [key('chennai', 'cuddalore')]: {
    intro: [
      'The {from} to {to} trip links Chennai with the Cuddalore coast, and it is booked for hospital visits, airport and railway connections, work, college and family trips in both directions. Because many travellers stay on at the other end or return by train or bus, a one way drop taxi — paying only for the direction you travel — usually works out better than hiring a car for the round trip.',
      'There are two broad ways to drive it: the coastal side via Pondicherry and Marakkanam, which is scenic and passes beach towns, and the inland highway via Tindivanam, which is often the steadier drive. Tell us your preference when you book; if you have none, the driver will take the road that suits the traffic on the day.',
    ],
    timing:
      'An early morning start from {from} usually gives the smoothest run. If you are connecting to a flight or train in Chennai, add buffer for the slow final stretch into the city, and on long weekends expect heavier traffic on the coastal road towards Pondicherry.',
    pickupA:
      'In Chennai, common pickups and drops are Chennai International Airport, Chennai Central and Egmore stations, and homes, hospitals and hotels across the city, including the southern neighbourhoods that are already on the way out. Share your flight or train details so the car is timed to your arrival.',
    pickupB:
      'In Cuddalore, common pickups are homes and hotels in Thirupathiripuliyur and Manjakuppam, the bus stand, and Thirupathiripuliyur and Cuddalore Port railway stations. Stays near Silver Beach and Devanampattinam are also regular pickup points; give the exact address when you book.',
    breaks:
      'Pondicherry, on the coastal road, is the natural break for coffee or a meal, and Tindivanam serves the same purpose on the inland route. At the Cuddalore end, Silver Beach and the Thirupathiripuliyur temple are the places most visitors head to first.',
    season:
      'October to February is the pleasant season on this coast. The north-east monsoon can bring heavy rain spells between October and December, when coastal stretches need slower, careful driving. Summer afternoons are hot and humid, so a morning or evening drive is more comfortable.',
    faqs: [
      {
        question: 'Which road is better from {from} to {to}, coastal or inland?',
        answer: 'The coastal road via Pondicherry is scenic and suits a relaxed drive, while the inland route via Tindivanam is often steadier when coastal traffic is heavy. Tell us your preference while booking, or the driver will choose based on traffic.',
      },
      {
        question: 'Can the taxi drop me at Chennai airport or station on the {from} to {to} trip?',
        answer: 'Yes, Chennai airport, Chennai Central and Egmore are common drop and pickup points on this route. Share your flight or train time so we can plan the start with enough buffer.',
      },
      {
        question: 'Can I stop in Pondicherry on the way from {from} to {to}?',
        answer: 'Pondicherry is on the coastal route, so a stop there can be planned. Mention it in the booking notes so timing can be planned, and any extra waiting or detour is confirmed with the office before the trip.',
      },
      {
        question: 'Is a one way taxi from {from} to {to} cheaper than a round trip car?',
        answer: 'Usually yes, because you pay only for the direction you travel and not for the car returning empty. The exact fare for each car type is shown on this page before you book.',
      },
    ],
  },
  [key('chennai', 'neyveli')]: {
    intro: [
      'The {from} to {to} trip connects Chennai with the Neyveli township in Cuddalore district, and it is booked for hospital visits, airport and railway connections, work at the township and family trips in both directions. Residents often travel one way by cab and return by train or bus, which is exactly what a drop taxi is for — you pay only for the leg you travel.',
      'The usual road runs inland via Villupuram and Tindivanam, joining the highway into Chennai. It is a straightforward highway drive for most of the way, with the slowest part usually being the entry into Chennai itself, so the start time matters more than the route.',
    ],
    timing:
      'An early morning start from {from} usually gives the smoothest run and avoids the worst of the Chennai entry traffic. If you have a flight or train to catch in Chennai, add buffer; on long weekends, expect heavier traffic on the highway stretches shared with Pondicherry-bound traffic.',
    pickupA:
      'In Chennai, common pickups and drops are Chennai International Airport, Chennai Central and Egmore stations, and homes, hospitals and hotels across the city. Share your flight or train details so the car is timed to your arrival.',
    pickupB:
      'In Neyveli, pickups are door-to-door from homes across the township blocks and Mandarakuppam, from the bus stand, and from township offices and institutions. Share your block number, exact address and a nearby landmark, as township addresses can be hard to find from the block alone.',
    breaks:
      'Villupuram and Tindivanam are the usual refreshment stops on this route. Near Neyveli, Vadalur is on the way in, and Chidambaram is a short detour for those combining the trip with a temple visit — mention any planned stop while booking.',
    season:
      'October to February is the most comfortable season for this drive. The north-east monsoon can bring heavy rain between October and December, and summer afternoons are hot, so a morning or evening start is more pleasant.',
    faqs: [
      {
        question: 'Can the taxi drop me at Chennai airport or station on the {from} to {to} trip?',
        answer: 'Yes, Chennai airport, Chennai Central and Egmore are common drop and pickup points on this route. Share your flight or train time so we can plan the start with enough buffer for entering Chennai.',
      },
      {
        question: 'Do you pick up from homes in the Neyveli township?',
        answer: 'Yes, pickup is door-to-door from homes across the township blocks and Mandarakuppam. Share your block, exact address and a nearby landmark when you book.',
      },
      {
        question: 'Can I stop at Chidambaram or Vadalur on the way from {from} to {to}?',
        answer: 'Vadalur is on the way into Neyveli and Chidambaram is a short detour, so a temple stop can be planned. Mention it in the booking notes, and any extra waiting or detour is confirmed with the office before the trip.',
      },
      {
        question: 'Is a one way taxi from {from} to {to} cheaper than a round trip car?',
        answer: 'Usually yes, because you pay only for the direction you travel and not for the car returning empty. The exact fare for each car type is shown on this page before you book.',
      },
    ],
  },
  [key('cuddalore', 'pondicherry')]: {
    intro: [
      'The {from} to {to} trip is a short coastal drive between neighbouring towns, booked for weekend stays, hospital and college visits, and onward connections — many travellers reach one town by bus or train and take a cab for the final leg to the other. With luggage or family along, a door-to-door drop taxi is far easier than changing buses.',
      'The road follows the coast through the outskirts of both towns, so the drive is simple; traffic at either end decides the time more than the distance does. A one way booking suits people staying on in Pondicherry or returning later by bus or train.',
    ],
    timing:
      'This is an easy drive at most hours. Weekend mornings towards Pondicherry and Sunday evenings back towards Cuddalore are the busiest, so start a little earlier then, especially if you have a train or bus to connect to at the other end.',
    pickupA:
      'In Cuddalore, common pickups are homes and hotels in Thirupathiripuliyur and Manjakuppam, the bus stand, the railway stations, and stays near Silver Beach. Give the exact address when you book.',
    pickupB:
      'In Pondicherry, common pickups are White Town and the French Quarter, the Rock Beach area, the main bus stand and railway station, and Auroville and the ECR resorts. If your stay is outside town, share the exact location so the fare is confirmed for that point.',
    breaks:
      'The drive is short enough that most people go straight through. At the Pondicherry end, the Promenade, French Quarter and Auroville are the usual first stops; at the Cuddalore end, Silver Beach is popular in the evenings.',
    season:
      'October to February is the pleasant season on this coast. The north-east monsoon can bring heavy rain between October and December, and summer is hot and humid, so morning and evening drives are more comfortable.',
    faqs: [
      {
        question: 'Can I book a one way taxi from {from} to {to} for a weekend stay?',
        answer: 'Yes, this is a common weekend booking. We pick up door-to-door from your home or hotel and drop you at your stay, and you pay only for the one way trip.',
      },
      {
        question: 'Do you drop at Auroville and White Town hotels on the {from} to {to} trip?',
        answer: 'Yes, White Town hotels, Auroville and the ECR resorts are common drop points. Share the exact address or location pin while booking so the fare is confirmed for your drop.',
      },
      {
        question: 'Are permit charges applicable on the {from} to {to} trip?',
        answer: 'The route enters the Puducherry Union Territory, so permit fees can apply. Toll and permit charges are extra and paid as per actuals; the fare shown covers the car and driver batta.',
      },
      {
        question: 'Can the taxi pick me up from the bus stand or railway station?',
        answer: 'Yes, we pick up from the bus stands and railway stations in both Cuddalore and Pondicherry. Share your arrival details so the car is timed to you.',
      },
    ],
  },
  [key('neyveli', 'pondicherry')]: {
    intro: [
      'The {from} to {to} trip takes Neyveli residents to the coast for weekend stays in Pondicherry, and brings visitors back to the township after a break by the sea. It is also booked for hospital, college and family visits. A one way drop taxi suits the pattern well: travel by cab one way, and return by bus or train when it suits you.',
      'The usual road runs via Vadalur and the Cuddalore side before joining the coastal road into Pondicherry. It is a mix of state highway and town stretches, so a relaxed start and daylight driving make for the most comfortable trip.',
    ],
    timing:
      'A morning start from {from} gets you to Pondicherry with the day ahead of you and avoids the busiest weekend traffic. Sunday evenings back from Pondicherry are slow on the coastal stretches, so add buffer if you have a connection to catch.',
    pickupA:
      'In Neyveli, pickups are door-to-door from homes across the township blocks and Mandarakuppam, and from the bus stand. Share your block number, exact address and a nearby landmark when you book.',
    pickupB:
      'In Pondicherry, common pickups are White Town and the French Quarter, the Rock Beach area, the main bus stand and railway station, and Auroville and the ECR resorts. If your stay is outside town, share the exact location so the fare is confirmed for that point.',
    breaks:
      'Cuddalore, on the way, is the natural break for coffee or a meal, and Silver Beach is a short detour. At the Pondicherry end, the Promenade, French Quarter cafes and Auroville are where most visitors spend their time.',
    season:
      'October to February is the pleasant season in Pondicherry. The north-east monsoon can bring heavy coastal rain between October and December, and summer is hot and humid, so morning and evening drives are more comfortable. Long weekends fill the town, so book the taxi and stay ahead.',
    faqs: [
      {
        question: 'Can I book a one way taxi from {from} to {to} for a weekend trip?',
        answer: 'Yes, Neyveli to Pondicherry is a regular weekend booking. We pick up door-to-door from the township and drop you at your hotel or stay, and you pay only for the one way trip.',
      },
      {
        question: 'Do you drop at Auroville and White Town hotels on the {from} to {to} trip?',
        answer: 'Yes, White Town hotels, Auroville and the ECR resorts are common drop points. Share the exact address or location pin while booking so the fare is confirmed for your drop.',
      },
      {
        question: 'Are permit charges applicable on the {from} to {to} trip?',
        answer: 'The route enters the Puducherry Union Territory, so permit fees can apply. Toll and permit charges are extra and paid as per actuals; the fare shown covers the car and driver batta.',
      },
      {
        question: 'Can I stop in Cuddalore on the way from {from} to {to}?',
        answer: 'Cuddalore is on the usual route, so a stop there can be planned. Mention it in the booking notes so timing can be planned, and any extra waiting or detour is confirmed with the office before the trip.',
      },
    ],
  },
  [key('hosur', 'chennai')]: {
    intro: [
      'The {from} to {to} trip is booked by Hosur residents heading to Chennai for flights, hospital visits, government work and family functions, and by Chennai travellers reaching the Hosur industrial belt for work. Many people travel one way by cab and return by train or flight, which is exactly what a drop taxi is for — you pay only for the leg you travel.',
      'The road follows NH48 through Krishnagiri, Vaniyambadi, Ambur, Vellore, Ranipet and Sriperumbudur into Chennai. It is a divided national highway for almost the entire drive, passing industrial towns and toll plazas, with the slowest stretches usually being the entry into Chennai and the Hosur town crossing at peak hours.',
    ],
    timing:
      'An early morning start from {from} clears the Hosur industrial traffic and reaches Chennai before the worst of the city peak. If you have a flight or train to catch in Chennai, add buffer for the final stretch into the city; Friday evenings and long weekends are heavier on the whole highway.',
    pickupA:
      'In Chennai, common pickups and drops are Chennai International Airport, Chennai Central and Egmore stations, and homes, hospitals and hotels across the city. Western neighbourhoods such as Porur, Koyambedu and Ambattur connect to the highway quickly; share your flight or train details so the car is timed to you.',
    pickupB:
      'In Hosur, pickups are door-to-door from homes, hotels and the industrial areas around Sipcot and the Bangalore road, plus the bus stand and railway station. Share the exact address and a nearby landmark, as industrial estate addresses can be hard to find from the company name alone.',
    breaks:
      'Vellore and Krishnagiri are the usual meal stops, and Ambur between them is famous for its biryani. If you have time in Chennai, Marina Beach and the Kapaleeshwarar Temple in Mylapore are the classic first stops; near Hosur, the Chandra Choodeswarar Temple on the hill is the local landmark.',
    season:
      'Winter mornings can be misty around Hosur and Krishnagiri, so an early start needs careful driving until the mist lifts. Summer is hot on the plains towards Chennai, and monsoon rain can slow the highway in spells. October to February is generally the most comfortable season for this drive.',
    faqs: [
      {
        question: 'Can the taxi drop me at Chennai airport on the {from} to {to} trip?',
        answer: 'Yes, Chennai airport, Central and Egmore stations are common drop and pickup points on this route. Share your flight or train time so we can plan the start with enough buffer for entering Chennai.',
      },
      {
        question: 'Do you pick up from the Hosur industrial areas?',
        answer: 'Yes, pickup is door-to-door from factories, offices, hotels and homes in Hosur, including the Sipcot side. Share the exact address and a gate landmark when you book.',
      },
      {
        question: 'Where do drivers usually stop for food between {from} and {to}?',
        answer: 'Krishnagiri, Ambur and Vellore are the usual highway stops, with restaurants and restrooms along NH48. Tell the driver when you would like to break and the stop can be planned around your schedule.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare shown includes the car and driver batta for the one way drive. Toll charges along the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('salem', 'coimbatore')]: {
    intro: [
      'The {from} to {to} trip links two of western Tamil Nadu\'s business cities and is booked for textile and engineering work, college and hospital visits, and onward journeys from Coimbatore to Ooty, Valparai and Palakkad. Travellers often go one way by cab and return by train, so a drop taxi that charges only for the leg travelled suits the pattern well.',
      'The road is NH544 through Erode, Perundurai and Avinashi, a divided national highway through the Salem–Erode–Coimbatore industrial corridor. The landscape is farmland, textile towns and rocky hills, turning greener as you approach Coimbatore and the foothills of the Western Ghats.',
    ],
    timing:
      'An early start from {from} avoids the morning traffic at both city ends and reaches in good time for a same-day onward climb to Ooty. Evening departures are also common after business hours; long weekends see heavier traffic around Erode and the Coimbatore entry.',
    pickupA:
      'In Coimbatore, common pickups are Coimbatore International Airport, Coimbatore Junction, and areas such as RS Puram, Peelamedu, Saravanampatti and Gandhipuram. If your final destination is Ooty or Valparai, mention it while booking so the full trip is planned.',
    pickupB:
      'In Salem, common pickups are Salem Junction, the central bus stand, Fairlands, Hasthampatti and the steel plant side of the city. Homes, hotels and hospitals across Salem are regular pickup points; share the exact address when you book.',
    breaks:
      'Erode, roughly midway, is the natural break, with highway restaurants around Perundurai and Avinashi as alternatives. Near Coimbatore, the Isha Yoga Center at the Velliangiri foothills and Marudamalai Temple are popular detours if you have time.',
    season:
      'Summer is hot on the Salem–Erode plains, so a morning drive is more comfortable. Monsoon rain can slow the highway and makes onward ghat roads slippery. Winter is the most pleasant season, and the approach to Coimbatore is at its greenest after the rains.',
    faqs: [
      {
        question: 'Can I continue from Coimbatore to Ooty in the same booking?',
        answer: 'Coimbatore is the gateway to Ooty via Mettupalayam and Coonoor. If Ooty or Valparai is your final destination, tell us while booking so the route and fare are confirmed for the complete journey.',
      },
      {
        question: 'Can the taxi drop me at Coimbatore airport or Junction?',
        answer: 'Yes, Coimbatore airport and Junction station are common drop and pickup points on this route. Share your flight or train time so the car is timed to you.',
      },
      {
        question: 'Where is a good break stop between {from} and {to}?',
        answer: 'Erode is roughly midway and has plenty of highway restaurants; Perundurai and Avinashi also work for a shorter stop. Tell the driver your preference on the day.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare includes the car and driver batta for the one way drive. Toll charges on the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('coimbatore', 'madurai')]: {
    intro: [
      'The {from} to {to} drive crosses the heart of Tamil Nadu, linking Coimbatore with the temple city of Madurai. It is booked for weddings and family functions, temple visits, business, and onward travel from Madurai to Rameswaram and Kodaikanal. Many customers travel one way by cab with luggage and elders, and return by train or flight.',
      'The usual road runs via Pollachi, Udumalpet, Palani and Dindigul, through farmland, coconut country and the foothills of the Palani hills. It is a mix of national and state highways through towns rather than a pure expressway, so the drive is scenic but needs a relaxed schedule. The exact road can change with traffic and road works.',
    ],
    timing:
      'A morning start from {from} gives you the full drive in daylight with comfortable breaks, which suits the town stretches on this route. Festival periods in Madurai, especially around Chithirai, and long weekends are busier, so book ahead and allow extra time within the city at the end.',
    pickupA:
      'In Coimbatore, common pickups are Coimbatore International Airport, Coimbatore Junction, and areas such as RS Puram, Peelamedu, Saravanampatti and Gandhipuram. Share your flight or train details if the pickup is timed to an arrival.',
    pickupB:
      'In Madurai, common pickups are Madurai Airport, Madurai Junction, the Mattuthavani and Arapalayam bus stands, and areas around the Meenakshi Temple, Anna Nagar and KK Nagar. If you are continuing to Rameswaram or Kodaikanal, mention the final destination while booking.',
    breaks:
      'Palani, with its famous hill temple, and Dindigul are the natural breaks on this route, and Pollachi works for an early stop. In Madurai, the Meenakshi Amman Temple, Thirumalai Nayakkar Mahal and the city\'s famous food stalls near the temple are where most visitors head first.',
    season:
      'Madurai and the plains sections are hot for much of the year, so carry water and plan shaded breaks. Monsoon rain can slow the town stretches, and the foothill sections near Palani are at their greenest after the rains. Winter is the most comfortable season for the drive.',
    faqs: [
      {
        question: 'Can I stop at Palani temple on the way from {from} to {to}?',
        answer: 'Palani is on the usual route, so a temple stop can be planned. Mention it in the booking notes so timing can be planned, and any extra waiting or detour is confirmed with the office before the trip.',
      },
      {
        question: 'Can I continue from Madurai to Rameswaram or Kodaikanal?',
        answer: 'Madurai is the usual gateway to both. If your final destination is beyond Madurai, tell us while booking so the full route and fare are confirmed.',
      },
      {
        question: 'Is this drive better done in daylight?',
        answer: 'Daylight is more comfortable because parts of the route run through towns. An early start from {from} gives you the drive in daylight with time for a meal break at Palani or Dindigul.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare includes the car and driver batta for the one way drive. Toll charges are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('madurai', 'trichy')]: {
    intro: [
      'The {from} to {to} trip connects two of Tamil Nadu\'s great temple cities and is booked for pilgrimages, weddings, college travel and business. Travellers often combine Madurai\'s Meenakshi Temple with Srirangam and the Rockfort in Trichy, travelling one way by cab and returning by train, which is exactly what a drop taxi is for.',
      'The road is NH38 through Melur and the farmland between the Vaigai and Cauvery country, a divided national highway for most of the way. It is a straightforward drive; traffic within Madurai and Trichy at either end usually decides the time more than the highway does.',
    ],
    timing:
      'A morning start from {from} reaches in good time for temple visits the same day, and evening departures after functions are also common. Festival days at Srirangam and in Madurai make city roads busy, so allow extra time for the final stretch to your address.',
    pickupA:
      'In Madurai, common pickups are Madurai Airport, Madurai Junction, the Mattuthavani and Arapalayam bus stands, and areas around the Meenakshi Temple, Anna Nagar and KK Nagar. Share your flight or train details if the pickup is timed to an arrival.',
    pickupB:
      'In Trichy, common pickups are Trichy International Airport, Trichy Junction, the central bus stand, and areas such as Srirangam, Cantonment, Thillai Nagar and KK Nagar. If you are continuing to Thanjavur or Kumbakonam, mention it while booking.',
    breaks:
      'Melur is the usual refreshment stop on this route. In Trichy, the Rockfort Ucchi Pillayar Temple and Srirangam Ranganathaswamy Temple are the main sights, and Thanjavur with its Brihadeeswarar Temple is a popular onward detour.',
    season:
      'Both cities are hot for much of the year, so a morning drive is more comfortable. Monsoon rain can slow the highway in spells. Temple festival periods draw large crowds and busy city roads, so book ahead and allow extra time.',
    faqs: [
      {
        question: 'Can I visit Srirangam and continue to Thanjavur from Trichy?',
        answer: 'Yes, Trichy is the natural base for Srirangam and the onward drive to Thanjavur and Kumbakonam. If your final drop is beyond Trichy, tell us while booking so the route and fare cover the full trip.',
      },
      {
        question: 'Can the taxi pick me up from Madurai or Trichy airport?',
        answer: 'Yes, both airports and the railway stations are common pickup and drop points on this route. Share your flight or train details so the car is timed to you.',
      },
      {
        question: 'Is a one way taxi from {from} to {to} cheaper than a round trip car?',
        answer: 'Usually yes, because you pay only for the direction you travel and not for the car returning empty. The exact fare for each car type is shown on this page before you book.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare covers the car and driver batta for the one way drive. Toll charges are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('hosur', 'salem')]: {
    intro: [
      'The {from} to {to} trip is booked by Hosur residents and industrial-belt workers heading into Tamil Nadu, and by Salem travellers reaching Hosur for work or onward travel towards Bangalore. Salem is also the gateway to Yercaud, so many customers combine this drop with a hill stay and return by train or bus.',
      'The road is NH44 through Krishnagiri and Dharmapuri, a divided national highway descending from the Hosur plateau into the Salem plains. It is a straightforward drive with toll plazas at intervals; the Hosur town and industrial-area traffic at peak hours is usually the slowest part.',
    ],
    timing:
      'Leaving {from} outside the morning and evening industrial peaks makes the first stretch much easier. An early start also lets you continue to Yercaud the same day in daylight, which is the comfortable way to do the hill road.',
    pickupA:
      'In Hosur, pickups are door-to-door from homes, hotels and the industrial areas around Sipcot and the Bangalore road, plus the bus stand and railway station. Share the exact address and a nearby landmark when you book.',
    pickupB:
      'In Salem, common pickups are Salem Junction, the central bus stand, Fairlands, Hasthampatti and the steel plant side of the city. If you are heading to Yercaud, say so while booking; the hill road starts from the Salem side and the drop can be planned to your hotel or home there.',
    breaks:
      'Krishnagiri and Dharmapuri are the usual refreshment stops, with highway restaurants along NH44. Salem is known for its mangoes in season and its textile markets, and Yercaud with its lake and viewpoints is the most popular onward detour.',
    season:
      'Winter mornings can be misty around Hosur and Krishnagiri. Summer is hot around Dharmapuri and Salem, so a morning drive is more comfortable, and monsoon showers can be heavy on the highway stretches. Mango season in early summer is a pleasant time to travel.',
    faqs: [
      {
        question: 'Can I go from {from} straight to Yercaud instead of Salem?',
        answer: 'Yes. Salem is the gateway to Yercaud and the hill road climbs from the Salem side. Tell us your Yercaud address while booking so the fare and timing are confirmed for the full trip including the hill stretch.',
      },
      {
        question: 'Do you pick up from the Hosur industrial areas?',
        answer: 'Yes, pickup is door-to-door from factories, offices, hotels and homes in Hosur, including the Sipcot side. Share the exact address and a gate landmark when you book.',
      },
      {
        question: 'What is the best time to leave {from} for {to}?',
        answer: 'Early morning or late evening usually avoids the Hosur industrial traffic. On weekdays, a peak-hour start through Hosur town is noticeably slower.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare includes the car and driver batta for the one way drive. Toll charges on the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('coimbatore', 'ooty')]: {
    intro: [
      'The {from} to {to} climb is one of the classic hill drives of the south. Ooty, the queen of the Nilgiri hills, draws visitors for its lake, botanical gardens, tea estates and cool weather, and almost everyone reaches it through Coimbatore. A one way drop taxi suits travellers who arrive in Coimbatore by flight or train, stay in the hills, and return differently.',
      'The road runs via Mettupalayam and then climbs the ghat through Coonoor with its hairpin bends, tea gardens and viewpoints. The plains part is quick highway driving; the hill section is slow, winding and scenic, and it decides the timing of the whole trip. Daylight driving on the ghat is strongly recommended.',
    ],
    timing:
      'Start in the morning from {from} so the ghat climb is done in daylight with time to enjoy the viewpoints. Weekend and holiday traffic on the Mettupalayam–Coonoor road is heavy, and mist can slow the upper stretches, so add buffer if you have a check-in or a connection at the other end.',
    pickupA:
      'In Coimbatore, common pickups are Coimbatore International Airport, Coimbatore Junction, and areas such as RS Puram, Peelamedu, Saravanampatti and Gandhipuram. Share your flight or train details so the car is timed to your arrival and the climb starts without delay.',
    pickupB:
      'In Ooty, pickups are door-to-door from hotels, resorts, cottages and homes across the town, plus the bus stand and railway station. Hill addresses can be hard to find, so share the exact property name and a location pin if possible.',
    breaks:
      'Mettupalayam, at the foot of the ghat, is the natural break before the climb, and Coonoor with its tea gardens and Sim\'s Park is a pleasant stop on the way up. In Ooty, the lake, Botanical Gardens, Doddabetta Peak and the tea factory viewpoints are where most visitors spend their time.',
    season:
      'Ooty is pleasant through most of the year and cold in winter, so carry warm clothing even if Coimbatore is hot. Monsoon rain makes the ghat road slippery and misty, and landslip-prone stretches need slow, careful driving. Summer is peak season in the hills, so book the taxi and stay ahead.',
    faqs: [
      {
        question: 'Is the ghat road from {from} to {to} safe for family travel?',
        answer: 'Yes, it is a well-used hill road with hairpin bends, driven slowly and carefully. Daylight travel is recommended, and if anyone in the family is prone to motion sickness, tell the driver so breaks can be planned at Mettupalayam and Coonoor.',
      },
      {
        question: 'Can I stop in Coonoor on the way from {from} to {to}?',
        answer: 'Coonoor is on the usual route, so a stop there can be planned. Mention it in the booking notes so timing can be planned, and any extra waiting or detour is confirmed with the office before the trip.',
      },
      {
        question: 'Can the taxi pick me up from Coimbatore airport and drop me in Ooty?',
        answer: 'Yes, airport pickup with a direct drop to your Ooty hotel is a regular booking. Share your flight details and hotel address so the climb is planned in daylight wherever possible.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare includes the car and driver batta for the one way drive. Toll and any hill entry charges are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('erode', 'coimbatore')]: {
    intro: [
      'The {from} to {to} trip links the textile city of Erode with Coimbatore and is booked for business, college and hospital visits, airport and railway connections, and onward journeys to Ooty and Valparai. Travellers often go one way by cab and return by train, so paying only for the leg travelled works out well.',
      'The road is NH544 through Perundurai and Avinashi, a divided national highway through the industrial corridor. It is a straightforward drive; traffic at the Coimbatore entry and around Avinashi at peak hours is usually the slowest part.',
    ],
    timing:
      'An early start from {from} avoids the morning peak at both ends and leaves the day free in Coimbatore, including for an onward climb to Ooty in daylight. Evening departures after business hours are also common; long weekends are heavier around Avinashi.',
    pickupA:
      'In Coimbatore, common pickups are Coimbatore International Airport, Coimbatore Junction, and areas such as RS Puram, Peelamedu, Saravanampatti and Gandhipuram. If your final destination is Ooty or Valparai, mention it while booking so the full trip is planned.',
    pickupB:
      'In Erode, common pickups are Erode Junction, the central bus stand, textile markets and business areas, and homes, hotels and hospitals across the city, including the Perundurai Road side. Share the exact address and a landmark when you book.',
    breaks:
      'Perundurai and Avinashi have highway restaurants and work well for a short break, though many travellers drive straight through. Near Coimbatore, the Isha Yoga Center and Marudamalai Temple are popular detours if you have time.',
    season:
      'Summer is hot on this plains corridor, so a morning drive is more comfortable. Monsoon rain can slow the highway in spells, and the approach to Coimbatore is at its greenest after the rains. Winter is generally the most pleasant season for the drive.',
    faqs: [
      {
        question: 'Can the taxi drop me at Coimbatore airport or Junction?',
        answer: 'Yes, Coimbatore airport and Junction station are common drop and pickup points on this route. Share your flight or train time so the car is timed to you.',
      },
      {
        question: 'Can I continue from Coimbatore to Ooty in the same booking?',
        answer: 'Coimbatore is the gateway to Ooty via Mettupalayam and Coonoor. If Ooty or Valparai is your final destination, tell us while booking so the route and fare are confirmed for the complete journey.',
      },
      {
        question: 'Do you pick up from textile markets and businesses in Erode?',
        answer: 'Yes, pickup is door-to-door from shops, godowns, offices, hotels and homes across Erode. Share the exact address and a landmark when you book.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare includes the car and driver batta for the one way drive. Toll charges on the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
  [key('madurai', 'tirunelveli')]: {
    intro: [
      'The {from} to {to} drive runs south from the temple city of Madurai to Tirunelveli on the banks of the Thamirabarani. It is booked for family visits, weddings, temple trips, business, and onward journeys to Courtallam, Tenkasi and Kanniyakumari. Many travellers go one way by cab and return by train, which is exactly what a drop taxi is for.',
      'The road is NH44 through Virudhunagar, Sattur and Kovilpatti, a divided national highway through the dry southern plains with the Western Ghats visible in the distance as you approach Tirunelveli. It is steady highway driving with toll plazas at intervals.',
    ],
    timing:
      'A morning start from {from} reaches Tirunelveli with the day ahead of you and avoids the hottest part of the plains drive. Evening departures after functions in Madurai are also common; festival periods in both cities make the city stretches busier, so allow extra time at either end.',
    pickupA:
      'In Madurai, common pickups are Madurai Airport, Madurai Junction, the Mattuthavani and Arapalayam bus stands, and areas around the Meenakshi Temple, Anna Nagar and KK Nagar. Share your flight or train details if the pickup is timed to an arrival.',
    pickupB:
      'In Tirunelveli, common pickups are Tirunelveli Junction, the new bus stand, and areas such as Palayamkottai, Pettai and the Nellaiappar Temple side of the city. If you are continuing to Courtallam, Tenkasi or Kanniyakumari, mention the final destination while booking.',
    breaks:
      'Virudhunagar and Kovilpatti are the usual refreshment stops, both known for their local snacks and sweets. In Tirunelveli, the Nellaiappar Temple and the famous halwa shops near the junction are where most visitors head first.',
    season:
      'The southern plains are hot for much of the year, so carry water and plan shaded breaks. The north-east monsoon brings rain to this region, and the Thamirabarani side is at its greenest afterwards. Courtallam season, roughly June to September, makes onward hill travel from Tirunelveli especially popular.',
    faqs: [
      {
        question: 'Can I continue from Tirunelveli to Courtallam or Kanniyakumari?',
        answer: 'Yes, Tirunelveli is the gateway to Courtallam, Tenkasi and the Kanniyakumari coast. If your final destination is beyond Tirunelveli, tell us while booking so the full route and fare are confirmed.',
      },
      {
        question: 'Can the taxi pick me up from Madurai airport or station?',
        answer: 'Yes, Madurai airport, Madurai Junction and Tirunelveli Junction are common pickup and drop points on this route. Share your flight or train details so the car is timed to you.',
      },
      {
        question: 'Where do drivers usually stop for food between {from} and {to}?',
        answer: 'Virudhunagar and Kovilpatti are the usual highway stops. Tell the driver when you would like to break and the stop can be planned around your schedule.',
      },
      {
        question: 'Are toll charges included in the {from} to {to} fare?',
        answer: 'No. The fare includes the car and driver batta for the one way drive. Toll charges on the highway are extra and paid as per actuals during the trip.',
      },
    ],
  },
};

/** Deep sections + extra FAQs for a pair, direction-filled, or null when the pair has none. */
export function deepContent(
  fromSlug: string,
  toSlug: string,
  from: string,
  to: string,
): { sections: DeepSection[]; faqs: Faq[] } | null {
  const d = DEEP[key(fromSlug, toSlug)];
  if (!d) return null;
  // Pickup text belongs to the origin city: pickupA is for the alphabetically-first slug of the key.
  const [first] = [fromSlug, toSlug].sort();
  const fill = (s: string) => s.replace(/\{from\}/g, from).replace(/\{to\}/g, to);
  return {
    sections: [
      { heading: `Planning your ${from} to ${to} trip`, paragraphs: d.intro.map(fill) },
      { heading: `Best time to start from ${from}`, paragraphs: [fill(d.timing)] },
      { heading: `Pickup and drop points`, paragraphs: [fill(fromSlug === first ? d.pickupA : d.pickupB)] },
      { heading: `Breaks and places on the way`, paragraphs: [fill(d.breaks)] },
      { heading: `Season and weather notes`, paragraphs: [fill(d.season)] },
    ],
    faqs: d.faqs.map((f) => ({ question: fill(f.question), answer: fill(f.answer) })),
  };
}
