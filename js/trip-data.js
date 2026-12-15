/**
 * Central travel catalog, blog stories, and testimonial data for Northeast India Trips Planner.
 * Includes curated treks, overland loops, river cruises, and motorcycle expeditions in INR.
 */
window.TRIP_DATA = (function () {
  var destinations = [
    {
      id: "meghalaya-living-root-trail",
      title: "Meghalaya Living Root & Mist Trail",
      location: "Cherrapunji & Nongriat, Meghalaya",
      region: "Meghalaya",
      category: "Forest & Hiking",
      price: 11900,
      durationDays: 3,
      durationLabel: "3 Days / 2 Nights",
      difficulty: "Moderate",
      groupSize: "Max 10 Travelers",
      rating: 4.9,
      reviews: 142,
      bestSeason: "October – April",
      image: "images/meghalaya-root-bridge.jpg",
      gallery: ["images/meghalaya-root-bridge.jpg", "images/bike-meghalaya.jpg", "images/dzukou-valley.jpg"],
      shortDesc: "Descend through emerald Khasi Hills rainforests to century-old living root bridges, turquoise plunge pools, and cloud-wrapped canyons.",
      description: [
        "Step into the lush cloud forests of Meghalaya's East Khasi Hills. Guided by local Khasi trail hosts, you will walk moss-lined stone stairways down into Nongriat valley to cross the iconic double-decker living root bridge woven over generations.",
        "Evenings unwind in cozy timber eco-homestays overlooking mist-filled gorges with warm Jadoh rice, smoked bamboo-shoot curries, and quiet stargazing above Sohra's waterfalls."
      ],
      highlights: [
        "Early-morning trek to Nongriat Double-Decker Living Root Bridge & Rainbow Falls",
        "Private Khasi heritage homestay nestled inside Sohra valley",
        "Crystal-clear river kayaking & cliffside swim along Dawki – Shnongpdeng",
        "Home-cooked Khasi culinary evening with local wildflower tea"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Guwahati to Sohra & Sacred Forest Walk",
          details: "Depart Guwahati at 8:00 AM across Umiam Lake viewpoints, walk the ancient Mawphlang Sacred Grove with a Khasi elder, and check into your Sohra ridge eco-lodge."
        },
        {
          day: "Day 2",
          title: "Nongriat Living Root Bridges & Rainbow Falls",
          details: "Start early from Tyrna village down 3,500 stone steps through lush canopy to the Double-Decker root bridge, continuing further into tranquil turquoise pools at Rainbow Falls."
        },
        {
          day: "Day 3",
          title: "Shnongpdeng Clear Waters & Return",
          details: "Morning drive to Umngot River at Shnongpdeng for tranquil bamboo-rafting or kayaking over glass-clear pebbles before returning to Guwahati by 6:00 PM."
        }
      ],
      included: [
        "2 nights boutique Khasi eco-lodge accommodation",
        "All Guwahati transfers, village permits & trail snacks",
        "Certified local Khasi naturalist guide",
        "Daily breakfast and 2 traditional dinners"
      ],
      bring: [
        "High-grip trekking shoes for damp stone steps",
        "Breathable rain jacket & lightweight fleece",
        "Reusable 1.5L water bottle & daypack"
      ]
    },
    {
      id: "dzukou-valley-alpine-ridge",
      title: "Dzukou Valley & Japfu Alpine Ridge",
      location: "Kohima & Viswema, Nagaland",
      region: "Nagaland",
      category: "Alpine & Peaks",
      price: 18500,
      durationDays: 5,
      durationLabel: "5 Days / 4 Nights",
      difficulty: "Challenging",
      groupSize: "Max 8 Travelers",
      rating: 4.9,
      reviews: 218,
      bestSeason: "June – September & Nov – Feb",
      image: "images/dzukou-valley.jpg",
      gallery: ["images/dzukou-valley.jpg", "images/ziro-valley.jpg", "images/loktak-manipur.jpg"],
      shortDesc: "Cross rolling emerald bamboo ridges, windswept alpine meadows, and historic Angami Naga villages in Nagaland's famed high valley.",
      description: [
        "Straddling the Nagaland–Manipur border at 2,450 meters, Dzukou Valley feels like an untouched Himalayan amphitheater carpeted in dwarf bamboo and seasonal Dzukou lilies.",
        "This five-day ridge expedition links Viswema's steep forest climb with panoramic cross-valley traverses, overnight mountain basecamp stays, and rich cultural immersion in Khonoma—Asia's first green village."
      ],
      highlights: [
        "Sunrise ridge hike overlooking Dzukou's serpentine river valley",
        "Guided heritage walk through Khonoma Green Village & terraced fields",
        "Porter support for shared camp gear — hike light with your daypack",
        "Authentic Naga hearth dinner in Kohima"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Dimapur Arrival & Khonoma Green Village",
          details: "Pick-up from Dimapur Airport or station, scenic climb into the Naga Hills, and evening fireside welcome at a community homestay in Khonoma."
        },
        {
          day: "Day 2",
          title: "Ascent via Viswema to Dzukou Crest",
          details: "Steady climb through rhododendron woodland onto the sweeping Dzukou plateau, arriving in time for golden hour light across the bamboo hills."
        },
        {
          day: "Day 3",
          title: "Deep Valley Exploration & Helipad Ridge",
          details: "Full day traversing river streams, natural caves, and the upper valley rim before returning for hot stew and stargazing."
        },
        {
          day: "Day 4",
          title: "Descent via Jakhama & Kohima Heritage",
          details: "Crisp morning descent along the scenic Jakhama ridge, hot shower at your Kohima boutique stay, and afternoon visit to Kohima War Cemetery & local market."
        },
        {
          day: "Day 5",
          title: "Kisama Village & Departure",
          details: "Leisurely breakfast, visit to Kisama Heritage Village, and smooth transfer down to Dimapur for afternoon flights."
        }
      ],
      included: [
        "4 nights (2 boutique homestays, 2 Dzukou rest-house/camp stays)",
        "Daily hearty mountain breakfasts & 4 Naga dinners",
        "Inner Line Permit (ILP) assistance & Dimapur transfers",
        "Experienced Naga mountain leader & porters"
      ],
      bring: [
        "Ankle-supporting trekking boots with solid grip",
        "Trekking poles, windproof jacket & warm thermal layer",
        "30L daypack & headlamp"
      ]
    },
    {
      id: "tawang-sela-bike-expedition",
      title: "Tawang & Sela Pass Himalayan Bike Expedition",
      location: "Guwahati – Dirang – Tawang – Bumla, Arunachal",
      region: "Arunachal Pradesh",
      category: "Bike Expeditions",
      price: 32500,
      durationDays: 7,
      durationLabel: "7 Days / 6 Nights",
      difficulty: "Challenging",
      groupSize: "Max 10 Riders",
      rating: 5.0,
      reviews: 184,
      bestSeason: "March – June & Oct – Nov",
      image: "images/bike-tawang.jpg",
      gallery: ["images/bike-tawang.jpg", "images/tawang-sela.jpg", "images/bike-ziro-assam.jpg"],
      shortDesc: "Throttle a Royal Enfield Himalayan across 13,700-ft Sela Pass, prayer-flag switchbacks, glacial lakes, and Bumla high-altitude borders.",
      description: [
        "Built for riders craving crisp Eastern Himalayan tarmac and gravel switchbacks, this 7-day guided motorcycle expedition takes you from Guwahati's river plains up through Dirang's pine valleys to Tawang at 10,000 feet.",
        "Every ride includes a dedicated sweep mechanic vehicle carrying luggage and spares, Royal Enfield Himalayan 450/411 motorcycles, Inner Line Permits, and warm Monpa lodge stays."
      ],
      highlights: [
        "Royal Enfield Himalayan 450/411 motorcycle with aluminum panniers & fuel included",
        "High-altitude ride across Sela Pass (13,700 ft) & glacial Sangestar Tso",
        "Dedicated backup SUV with sweep mechanic, spare parts & luggage transfer",
        "Guided monastery visit & hot-stone bath recovery in Dirang"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Guwahati Briefing & Ride to Nameri / Bhalukpong",
          details: "Rider check-in, motorcycle allocation, safety briefing, and a smooth 220 km warm-up ride through Assam tea gardens to the Arunachal foothills."
        },
        {
          day: "Day 2",
          title: "Bhalukpong to Sangti Valley (Dirang)",
          details: "Climb sweeping mountain hairpins past Bomdila waterfalls into peaceful Sangti Valley for acclimatization."
        },
        {
          day: "Day 3",
          title: "Conquer Sela Pass to Tawang",
          details: "Ride past fluttering prayer flags and frozen Sela Lake at 13,700 ft, descending through Jaswant Garh to Tawang."
        },
        {
          day: "Day 4",
          title: "Sangestar Lake & Bumla Corridor Loop",
          details: "Exhilarating high-altitude riding around turquoise glacial lakes and granite ridges flanking the eastern frontier."
        },
        {
          day: "Day 5",
          title: "Tawang Monastery & Ride to Bomdila",
          details: "Sunrise monastery visit followed by a thrilling afternoon ride past Nuranang Falls back toward Bomdila ridge."
        },
        {
          day: "Day 6",
          title: "Bomdila to Kaziranga Foothills",
          details: "Descend misty cloud forests back into Assam's Brahmaputra plains for a celebratory rider bonfire."
        },
        {
          day: "Day 7",
          title: "Return Ride to Guwahati",
          details: "Relaxed morning highway cruise back to Guwahati base by 2:00 PM for bike handover and evening departures."
        }
      ],
      included: [
        "Royal Enfield Himalayan motorcycle + fuel for entire route",
        "Backup 4x4 sweep SUV, certified mechanic & medical oxygen kit",
        "6 nights rider lodges/homestays, breakfast & dinner daily",
        "Arunachal ILP permits, riding jacket & knee-guard rental option"
      ],
      bring: [
        "Valid motorcycle driving license & government photo ID",
        "DOT/ECE certified full-face helmet & waterproof riding gloves",
        "Thermal base layers & ankle-high riding boots"
      ]
    },
    {
      id: "tawang-bumla-overland",
      title: "Tawang & Sela Pass Overland SUV Loop",
      location: "Bomdila, Dirang & Tawang, Arunachal Pradesh",
      region: "Arunachal Pradesh",
      category: "Road Trip",
      price: 24900,
      durationDays: 6,
      durationLabel: "6 Days / 5 Nights",
      difficulty: "Easy",
      groupSize: "4–6 per Expedition SUV",
      rating: 4.9,
      reviews: 197,
      bestSeason: "March – June & Oct – Dec",
      image: "images/tawang-sela.jpg",
      gallery: ["images/tawang-sela.jpg", "images/bike-tawang.jpg", "images/ziro-valley.jpg"],
      shortDesc: "Cross the 13,700-foot Sela Pass in a private 4x4 SUV past turquoise glacial lakes, ancient Tawang Monastery, and Monpa villages.",
      description: [
        "Built for unhurried Himalayan road-trippers, this 6-day overland loop climbs from Assam's plains through Dirang's apple orchards and dramatic Sela Pass prayer flags all the way to Tawang.",
        "Travel comfortably in a high-clearance expedition SUV with an experienced mountain driver, stopping at hidden Monpa stone villages, turquoise high-altitude lakes, and 400-year-old monasteries."
      ],
      highlights: [
        "High-altitude crossing over snow-dusted Sela Pass (13,700 ft) & Sela Lake",
        "Morning prayers & butter-lamp tour at historic Tawang Monastery",
        "Excursion to glacial Sangestar (Madhuri) Lake & Bumla Corridor",
        "Sangti Valley black-necked crane habitat & hot-stone bath in Dirang"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Guwahati to Sangti Valley (Dirang)",
          details: "Early departure across the Brahmaputra valley into Arunachal's cool pine hills, settling beside the quiet river meadows of Sangti Valley."
        },
        {
          day: "Day 2",
          title: "Sela Pass Crossing & Arrival in Tawang",
          details: "Ascend past alpine yak pastures and frozen Sela Lake through colorful prayer-flag gateways, arriving in Tawang by late afternoon."
        },
        {
          day: "Day 3",
          title: "Glacial Lakes & High Himalayan Passes",
          details: "Full-day overland excursion to emerald Sangestar Tso and high-altitude viewpoints flanked by dramatic granite ridges."
        },
        {
          day: "Day 4",
          title: "Tawang Monastery & Monpa Villages",
          details: "Dawn chanting at India's largest Buddhist monastery, Urgelling birthplace of the 6th Dalai Lama, and handmade paper workshop."
        },
        {
          day: "Day 5",
          title: "Nuranang Falls & Bomdila Ridge",
          details: "Stop at thundering Jang (Nuranang) Waterfall on the return leg, staying overnight in panoramic Bomdila."
        },
        {
          day: "Day 6",
          title: "Descent to Guwahati",
          details: "Morning monastery viewpoint, scenic descent through tea estates, and Guwahati Airport drop-off by evening."
        }
      ],
      included: [
        "5 nights handpicked Himalayan boutique stays & homestays",
        "Dedicated 4x4 / Innova expedition vehicle with mountain driver",
        "Arunachal Inner Line Permit (ILP) & Bumla pass logistics",
        "Daily breakfast & 5 warm local dinners"
      ],
      bring: [
        "Valid government photo ID (required for ILP permits)",
        "Heavy down jacket, thermals, gloves & polarized sunglasses",
        "Personal altitude hydration salts & lip balm"
      ]
    },
    {
      id: "meghalaya-canyons-bike-loop",
      title: "Meghalaya Misty Canyons Bike Loop",
      location: "Guwahati – Shillong – Sohra – Dawki, Meghalaya",
      region: "Meghalaya",
      category: "Bike Expeditions",
      price: 21800,
      durationDays: 5,
      durationLabel: "5 Days / 4 Nights",
      difficulty: "Moderate",
      groupSize: "Max 10 Riders",
      rating: 4.9,
      reviews: 135,
      bestSeason: "October – May",
      image: "images/bike-meghalaya.jpg",
      gallery: ["images/bike-meghalaya.jpg", "images/meghalaya-root-bridge.jpg", "images/bike-ziro-assam.jpg"],
      shortDesc: "Carve cloud-kissed cliffside twisties past roaring Nohkalikai Falls, emerald Laitlum ridges, and crystal Dawki river crossings.",
      description: [
        "Meghalaya's rolling Khasi and Jaintia hill roads offer some of India's cleanest tarmac curves framed by canyon waterfalls and drifting mountain mist.",
        "Ride from pine-scented Shillong plateaus down to Cherrapunji's dramatic escarpments, camp beside Shnongpdeng's transparent river, and discover hidden caves in Jaintia Hills."
      ],
      highlights: [
        "Curated 550 km hill-curve route with scenic waterfall & canyon pullouts",
        "Royal Enfield Himalayan / Scram motorcycle + fuel & support vehicle",
        "Riverside camping & cliff jumping at Shnongpdeng (Dawki)",
        "Sunset ride to Laitlum Grand Canyon & Krang Suri blue falls"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Guwahati to Shillong & Laitlum Canyon",
          details: "Pick up motorcycles in Guwahati, ride along Umiam Lake pine bends, and catch sunset over Laitlum Grand Canyon."
        },
        {
          day: "Day 2",
          title: "Shillong to Sohra (Cherrapunji) Cliffside",
          details: "Carve dramatic plateau roads past Nohkalikai Falls, Wei Sawdong tiers, and limestone Mawsmai caves."
        },
        {
          day: "Day 3",
          title: "Sohra to Dawki & Shnongpdeng River Camp",
          details: "Descend scenic switchbacks bordering Bangladesh plains to pitch tents beside emerald Umngot waters."
        },
        {
          day: "Day 4",
          title: "Krang Suri Falls & Jaintia Hills",
          details: "Ride across turquoise Krang Suri waterfall country and quiet pine meadows back toward Shillong."
        },
        {
          day: "Day 5",
          title: "Morning Pine Cruise to Guwahati",
          details: "Crisp morning ride down NH6 curves back to Guwahati base by 1:00 PM."
        }
      ],
      included: [
        "Motorcycle rental + fuel for 550 km circuit",
        "Backup luggage/mechanic van & ride captain",
        "4 nights (3 boutique stays + 1 Shnongpdeng riverside camp)",
        "Daily breakfast & welcome Khasi dinner"
      ],
      bring: [
        "Valid two-wheeler license & photo ID",
        "Rain-resistant riding shell & waterproof gloves",
        "Action camera mount & dry pouch"
      ]
    },
    {
      id: "majuli-brahmaputra-voyage",
      title: "Brahmaputra & Majuli River Island Cruise",
      location: "Jorhat, Majuli & Kaziranga, Assam",
      region: "Assam",
      category: "Coastal & River",
      price: 14200,
      durationDays: 4,
      durationLabel: "4 Days / 3 Nights",
      difficulty: "Easy",
      groupSize: "Max 12 Travelers",
      rating: 4.8,
      reviews: 163,
      bestSeason: "November – April",
      image: "images/majuli-brahmaputra.jpg",
      gallery: ["images/majuli-brahmaputra.jpg", "images/loktak-manipur.jpg", "images/bike-ziro-assam.jpg"],
      shortDesc: "Cross the mighty Brahmaputra to Majuli—the world's largest river island—and spot one-horned rhinos across Kaziranga's wetlands.",
      description: [
        "Drift across the wide golden waters of the Brahmaputra by ferry to Majuli, a serene cultural island dotted with centuries-old Vaishnavite Satras, bamboo stilt homes, and mask-making artisans.",
        "Pair quiet island cycling along lotus ponds with thrilling open-jeep safaris in UNESCO-listed Kaziranga National Park at golden hour."
      ],
      highlights: [
        "Private river crossing & sunset sandbar tea on the Brahmaputra",
        "Samaguri Satra traditional mask-making workshop & Mising village lunch",
        "2 guided open-jeep safaris in Kaziranga National Park (Central & Western ranges)",
        "Stay in eco-friendly bamboo cottages & heritage Assam tea bungalow"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Jorhat Arrival & Ferry to Majuli Island",
          details: "Board the Nimati Ghat ferry across the Brahmaputra to Majuli, cycling past tranquil wetlands to your bamboo eco-cottage."
        },
        {
          day: "Day 2",
          title: "Satra Monasteries & Mising Stilt Villages",
          details: "Visit Auniati Satra and Samaguri mask artisans, savor a traditional Mising lunch on banana leaves, and watch river dolphins at dusk."
        },
        {
          day: "Day 3",
          title: "Kaziranga Rhino Safari & Tea Garden Walk",
          details: "Cross back to mainland Assam for an afternoon open-jeep safari through Kaziranga's tall elephant grass and wetlands."
        },
        {
          day: "Day 4",
          title: "Dawn Safari & Departure",
          details: "Early morning Western Range safari spotting one-horned rhinos and swamp deer before transfer to Jorhat or Guwahati."
        }
      ],
      included: [
        "3 nights (bamboo eco-cottage in Majuli + Kaziranga jungle lodge)",
        "Brahmaputra ferry tickets, cycles & 2 Kaziranga jeep safaris",
        "Park permits, naturalist guide & all intercity transfers",
        "Daily breakfast & 3 authentic Assamese lunches"
      ],
      bring: [
        "Neutral-colored breathable cotton layers for safaris",
        "Binoculars, wide-brim hat & insect repellent",
        "Light windcheater for morning river crossings"
      ]
    },
    {
      id: "loktak-emerald-crest",
      title: "Loktak Lake & Shirui Ridge Sunrise",
      location: "Ukhrul & Loktak, Manipur",
      region: "Manipur",
      category: "Scenic Trails",
      price: 9800,
      durationDays: 3,
      durationLabel: "3 Days / 2 Nights",
      difficulty: "Moderate",
      groupSize: "Max 8 Travelers",
      rating: 4.8,
      reviews: 94,
      bestSeason: "April – June & Oct – Feb",
      image: "images/loktak-manipur.jpg",
      gallery: ["images/loktak-manipur.jpg", "images/dzukou-valley.jpg", "images/majuli-brahmaputra.jpg"],
      shortDesc: "Glide past Loktak Lake's floating phumdi islands at sunrise and hike Manipur's velvet Shirui Kashong ridgelines.",
      description: [
        "Discover Manipur's dramatic contrast of misty Tangkhul hilltops and serene freshwater horizons. Glide across Loktak Lake—home to the world's only floating national park, Keibul Lamjao—at first light.",
        "Continue into Ukhrul's mountain country to hike Shirui Kashong Peak as golden sunrise breaks over endless emerald mountain folds."
      ],
      highlights: [
        "Sunrise canoe ride past Loktak Lake's floating phumdi rings",
        "Guided dawn ascent up Shirui Kashong ridge in Ukhrul",
        "Keibul Lamjao National Park Sangai deer lookout",
        "Traditional Manipuri Eromba & black-rice tasting meal"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Imphal to Loktak Floating Lake",
          details: "Airport pick-up and drive to Sendra Island overlooking Loktak's floating villages, sunset wooden canoe excursion, and lakeside cottage stay."
        },
        {
          day: "Day 2",
          title: "Keibul Lamjao & Ukhrul Hill Country",
          details: "Dawn Sangai deer sighting in Keibul Lamjao National Park followed by a scenic mountain drive to Ukhrul."
        },
        {
          day: "Day 3",
          title: "Shirui Kashong Sunrise & Imphal Departure",
          details: "Early morning ridge walk for sweeping sunrise views across eastern Manipur, Ima Keithel market visit, and Imphal drop-off."
        }
      ],
      included: [
        "2 nights (Loktak lakeside cottage + Ukhrul hill lodge)",
        "Local mountain & boat guides, park entry fees",
        "Private SUV transport from Imphal, breakfasts & lunches"
      ],
      bring: [
        "High-traction trail shoes",
        "Light windbreaker, binoculars & sun hat",
        "Camera with wrist strap"
      ]
    },
    {
      id: "ziro-pine-granite-valley",
      title: "Ziro Valley & Apatani Pine Terraces",
      location: "Ziro & Talley Valley, Arunachal Pradesh",
      region: "Arunachal Pradesh",
      category: "Alpine & Peaks",
      price: 19600,
      durationDays: 4,
      durationLabel: "4 Days / 3 Nights",
      difficulty: "Moderate",
      groupSize: "Max 10 Travelers",
      rating: 4.9,
      reviews: 176,
      bestSeason: "March – October",
      image: "images/ziro-valley.jpg",
      gallery: ["images/ziro-valley.jpg", "images/bike-ziro-assam.jpg", "images/tawang-sela.jpg"],
      shortDesc: "Walk misty blue-pine ridges, Apatani terraced rice paddies, and quiet bamboo trails in Arunachal's highland valley.",
      description: [
        "Tucked into the Eastern Himalayas far from mass tourism, Ziro Valley pairs UNESCO-nominated Apatani wet-rice terraces with sweeping pine hills and mist-draped ridges.",
        "Walk peaceful village trails alongside local Apatani hosts, hike up to Talley Valley Wildlife Sanctuary ridges, and unwind in warm timber valley homes."
      ],
      highlights: [
        "Guided village walk through Hong & Hari Apatani settlements",
        "Pine & bamboo ridge trek inside Talley Valley Sanctuary",
        "Sunset overlook above Ziro's shimmering terraced paddy bowl",
        "Timber eco-lodge stay with local bamboo-steamed cuisine"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Itanagar / Naharlagun to Ziro Plateau",
          details: "Morning train or flight arrival, scenic climb into the Apatani plateau, and sunset stroll above Ziro's terraced valley."
        },
        {
          day: "Day 2",
          title: "Apatani Living Heritage & Bamboo Groves",
          details: "Morning trail linking Hong and Hari villages to learn sustainable paddy-fish farming, followed by a pine-forest picnic."
        },
        {
          day: "Day 3",
          title: "Talley Valley Mist Trek",
          details: "Full-day guided hike under towering silver fir and giant bamboo canopies inside Talley Valley Wildlife Sanctuary."
        },
        {
          day: "Day 4",
          title: "Kile Pakho Ridge Sunrise & Departure",
          details: "Dawn walk up Kile Pakho ridge for sweeping Himalayan views before afternoon descent to Naharlagun station or Hollongi Airport."
        }
      ],
      included: [
        "3 nights boutique pine-valley lodge in Ziro",
        "Arunachal ILP permits & Talley Valley sanctuary fees",
        "Guided treks, local meals & station/airport transfers"
      ],
      bring: [
        "Sturdy waterproof hiking boots",
        "Light rain shell for highland mist",
        "Headlamp & reusable water bottle"
      ]
    },
    {
      id: "assam-ziro-dual-sport-bike",
      title: "Upper Assam Tea & Ziro Valley Bike Expedition",
      location: "Guwahati – Kaziranga – Majuli – Ziro, Assam & Arunachal",
      region: "Assam & Arunachal",
      category: "Bike Expeditions",
      price: 28900,
      durationDays: 6,
      durationLabel: "6 Days / 5 Nights",
      difficulty: "Moderate",
      groupSize: "Max 10 Riders",
      rating: 4.9,
      reviews: 112,
      bestSeason: "October – April",
      image: "images/bike-ziro-assam.jpg",
      gallery: ["images/bike-ziro-assam.jpg", "images/ziro-valley.jpg", "images/majuli-brahmaputra.jpg"],
      shortDesc: "Ride emerald Upper Assam tea estates, cross the Brahmaputra with your motorcycle by ferry to Majuli, and climb into Ziro's pine valley.",
      description: [
        "Combine Assam's lush tea-garden corridors and river-island ferries with Arunachal's quiet blue-pine hill roads on one unforgettable dual-sport motorcycle circuit.",
        "Roll onto the Nimati Ghat wooden ferry with your bike to explore Majuli Island before climbing scenic Subansiri switchbacks up to Ziro's terraced plateau."
      ],
      highlights: [
        "Ferry crossing across the Brahmaputra with motorcycles onboard to Majuli",
        "Sweeping hill climb through Subansiri forests into Ziro Valley",
        "Royal Enfield Himalayan / Scram 411 + fuel & sweep mechanic SUV",
        "Evening tea-bungalow & Apatani heritage homestay experiences"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Guwahati to Kaziranga Tea Corridor",
          details: "Motorcycle allocation and 210 km ride east through Kaziranga's lush forest fringe."
        },
        {
          day: "Day 2",
          title: "Jorhat Tea Estates & Ferry to Majuli",
          details: "Ride past heritage Assam tea gardens to Nimati Ghat and load bikes onto the ferry for Majuli Island."
        },
        {
          day: "Day 3",
          title: "Majuli to Ziro Valley Pine Climb",
          details: "Cross Subansiri river valley and climb 120 km of winding pine switchbacks into cool Ziro plateau."
        },
        {
          day: "Day 4",
          title: "Ziro Terraces & Kile Pakho Loop",
          details: "Explore Apatani villages and ride forest trails up to Kile Pakho ridge overlooking snow peaks."
        },
        {
          day: "Day 5",
          title: "Ziro to Tezpur Riverbank",
          details: "Scenic descent via Potin and Itanagar hills back to historic Tezpur beside the Brahmaputra."
        },
        {
          day: "Day 6",
          title: "Tezpur to Guwahati Return",
          details: "Smooth morning ride back to Guwahati base by 2:00 PM."
        }
      ],
      included: [
        "Motorcycle + fuel, ILP permits & Majuli bike ferry fees",
        "Support vehicle with luggage transport & road captain",
        "5 nights heritage stays, bamboo cottages & Ziro lodges",
        "Daily breakfast & dinner"
      ],
      bring: [
        "Valid motorcycle license & government photo ID",
        "Helmet, riding gloves & protective jacket",
        "Rain liner & sunglasses"
      ]
    }
  ];

  var blogPosts = [
    {
      id: "packing-light-for-dzukou-valley",
      title: "How to Pack Under 7kg for Dzukou Valley's Ridge Trek",
      date: "October 14, 2026",
      author: "Tenzin Wangchuk",
      authorRole: "Lead Himalayan Guide",
      authorImg: "images/person_2.jpg",
      readTime: "5 min read",
      category: "Packing & Gear",
      image: "images/dzukou-valley.jpg",
      excerpt: "Every gram counts climbing Viswema's steep stairs to 2,450 meters. Here is our field-tested layering system for Nagaland's winds and mist.",
      lead: "Walking across Dzukou's bamboo ridgelines without an oversized pack turns a grueling climb into pure mountain joy. The secret isn't expensive gear — it's eliminating unnecessary duplicates.",
      paragraphs: [
        "Start with a crisp three-layer system: a quick-dry merino or synthetic base layer, a midweight grid fleece for chilly valley evenings, and a packable waterproof shell for sudden Naga squalls.",
        "Footwear deserves top priority. Choose broken-in boots with deep lugs for damp forest clay on the Viswema ascent, paired with two rotations of cushioned wool socks.",
        "Keep a 1-liter insulated bottle and dry-sack inside a 30L daypack so your camera and spare layers stay bone-dry even when ridge clouds roll in."
      ],
      tags: ["#nagaland", "#dzukou", "#packing"]
    },
    {
      id: "riding-sela-pass-motorcycle-guide",
      title: "First-Timer's Field Guide to Riding Sela Pass on Two Wheels",
      date: "October 02, 2026",
      author: "Neha Baruah",
      authorRole: "Overland Route Designer",
      authorImg: "images/person_3.jpg",
      readTime: "6 min read",
      category: "Bike Expeditions",
      image: "images/bike-tawang.jpg",
      excerpt: "From black-ice timing at 13,700 feet to Dirang acclimatization and ILP checkpoints, here is everything riders need before Tawang.",
      lead: "Pointing a Royal Enfield Himalayan up the prayer-flag switchbacks of Sela Pass is a rite of passage for Northeast India riders—provided you respect altitude and weather windows.",
      paragraphs: [
        "Always clear Dirang by 7:30 AM so you cross Sela Top before midday cloudbanks roll in and before afternoon winds freeze wet meltwater patches.",
        "Layer with windproof textile armor over breathable thermals rather than bulky winter coats that restrict handlebar movement in tight hairpins.",
        "Keep physical copies of your Arunachal Inner Line Permit and driving license in an easy-access tank-bag pocket for smooth checkpoint clearances."
      ],
      tags: ["#bikeexpedition", "#tawang", "#selapass"]
    },
    {
      id: "tawang-sela-pass-slow-overland",
      title: "Why Slow Overland Loops Beat Rushed Arunachal Checklists",
      date: "September 11, 2026",
      author: "Neha Baruah",
      authorRole: "Overland Route Designer",
      authorImg: "images/person_3.jpg",
      readTime: "6 min read",
      category: "Overland",
      image: "images/tawang-sela.jpg",
      excerpt: "Giving yourself six unhurried days from Dirang to Tawang lets you acclimatize gently and discover quiet Monpa villages.",
      lead: "Many travelers race straight from Guwahati to Tawang in back-to-back 11-hour drives, arriving exhausted and under-acclimatized at 10,000 feet.",
      paragraphs: [
        "Breaking the climb in Dirang's peaceful Sangti Valley lets your body adjust naturally while enjoying pine rivers, apple orchards, and local hot springs.",
        "By the time you cross 13,700-foot Sela Pass, you can linger beside prayer flags and frozen lakes without watching the clock.",
        "Leave half a morning free in Tawang for quiet monastery courtyards and freshly steamed thukpa in the old market."
      ],
      tags: ["#arunachal", "#tawang", "#roadtrip"]
    },
    {
      id: "dawn-ferry-majuli-river-island",
      title: "A Quiet Dawn on the Brahmaputra: Exploring Majuli Slowly",
      date: "August 22, 2026",
      author: "Karan Bordoloi",
      authorRole: "River & Island Specialist",
      authorImg: "images/person_1.jpg",
      readTime: "5 min read",
      category: "River & Culture",
      image: "images/majuli-brahmaputra.jpg",
      excerpt: "Catching the morning ferry from Nimati Ghat opens up bamboo stilt villages, Satra monasteries, and unhurried island cycling.",
      lead: "Watching the sun burn off river fog as your boat glides toward Majuli's sandy banks is one of Northeast India's finest travel rituals.",
      paragraphs: [
        "Skip day-trip rushing and stay at least two nights in a bamboo eco-cottage so you can cycle quiet embankments between wetland bird sanctuaries.",
        "Spend an unhurried afternoon with Samaguri Satra artisans watching bamboo and clay transform into expressive Bhaona theatrical masks.",
        "Pair Majuli seamlessly with Kaziranga's elephant-grass safaris just across the river."
      ],
      tags: ["#assam", "#majuli", "#brahmaputra"]
    },
    {
      id: "walking-living-root-bridges-meghalaya",
      title: "Into the Mist: Three Days Walking Meghalaya's Living Bridges",
      date: "August 03, 2026",
      author: "Tenzin Wangchuk",
      authorRole: "Lead Himalayan Guide",
      authorImg: "images/person_2.jpg",
      readTime: "4 min read",
      category: "Trail Guides",
      image: "images/meghalaya-root-bridge.jpg",
      excerpt: "How Khasi communities coax aerial ficus roots into living suspension bridges — and the best hours to walk Nongriat in peace.",
      lead: "Deep below Sohra's misty cliffs, generations of Khasi builders have guided rubber fig roots across rushing jungle rivers to create bridges that grow stronger each decade.",
      paragraphs: [
        "Start down the Tyrna trailhead before 7:30 AM to hear hornbills and waterfall roar before day-hikers arrive from Shillong.",
        "Continue 45 minutes beyond the Double-Decker bridge to Rainbow Falls, where turquoise spray catches mid-morning sunbeams.",
        "Always stay on stone paths and pack out every wrapper to support Nongriat's community conservation efforts."
      ],
      tags: ["#meghalaya", "#nongriat", "#khasi"]
    },
    {
      id: "ziro-valley-pine-photography",
      title: "Framing Mist & Terraces in Ziro Valley & Loktak",
      date: "July 19, 2026",
      author: "Karan Bordoloi",
      authorRole: "River & Island Specialist",
      authorImg: "images/person_1.jpg",
      readTime: "5 min read",
      category: "Photography",
      image: "images/ziro-valley.jpg",
      excerpt: "Morning valley fog and shimmering rice paddies reward patience. Capture authentic depth across Arunachal and Manipur.",
      lead: "Steep Eastern Himalayan valleys can look flat in harsh midday glare, yet five minutes of drifting dawn mist transforms them into layered paintings.",
      paragraphs: [
        "Arrive at Kile Pakho or Loktak's Sendra lookout 20 minutes before sunrise when woodsmoke rises softly over timber stilt homes.",
        "Include bamboo fences, footpaths, or wooden canoes in the lower third to give immediate scale to distant pine hills.",
        "A weather-sealed 24–70mm lens handles both wide canyon panoramas and intimate village portraits without swapping glass in damp air."
      ],
      tags: ["#ziro", "#arunachal", "#photography"]
    }
  ];

  var testimonials = [
    {
      name: "Aarav Sharma",
      trip: "Dzukou Valley & Japfu Alpine Ridge",
      image: "images/person_1.jpg",
      quote: "Our Naga guide timed the Viswema climb perfectly—we reached the crest right as golden clouds cleared across the bamboo valley."
    },
    {
      name: "Meera Nair",
      trip: "Tawang & Sela Pass Himalayan Bike Expedition",
      image: "images/person_2.jpg",
      quote: "Riding a Himalayan over Sela Pass with a backup mechanic van and ILPs sorted in advance made it the ride of a lifetime."
    },
    {
      name: "Rohan Borah",
      trip: "Brahmaputra & Majuli River Island Cruise",
      image: "images/person_4.jpg",
      quote: "Cycling Majuli's quiet wetlands and seeing one-horned rhinos at dawn in Kaziranga felt effortless from start to finish."
    },
    {
      name: "Ananya Sen",
      trip: "Meghalaya Living Root & Mist Trail",
      image: "images/person_3.jpg",
      quote: "From Nongriat's misty steps to clear INR pricing with zero hidden fees, saving trips to My Plan and booking took just minutes."
    }
  ];

  function getDestinationById(id) {
    if (!id) return destinations[0];
    for (var i = 0; i < destinations.length; i++) {
      if (destinations[i].id === id) return destinations[i];
    }
    return destinations[0];
  }

  function getBlogPostById(id) {
    if (!id) return blogPosts[0];
    for (var i = 0; i < blogPosts.length; i++) {
      if (blogPosts[i].id === id) return blogPosts[i];
    }
    return blogPosts[0];
  }

  return {
    destinations: destinations,
    blogPosts: blogPosts,
    testimonials: testimonials,
    getDestinationById: getDestinationById,
    getBlogPostById: getBlogPostById
  };
})();
