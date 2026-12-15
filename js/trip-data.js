/**
 * Central travel catalog, blog stories, and testimonial data for Northeast India Trips Planner.
 * Prices are in Indian Rupees (INR). Image assets match the local images/ directory.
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
      image: "images/img_1.jpg",
      gallery: ["images/img_1.jpg", "images/img_6.jpg", "images/hero_1.jpg"],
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
      image: "images/img_2.jpg",
      gallery: ["images/img_2.jpg", "images/img_6.jpg", "images/insta_1.jpg"],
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
      id: "loktak-emerald-crest",
      title: "Shirui Lily & Emerald Ridge Sunrise",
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
      image: "images/img_3.jpg",
      gallery: ["images/img_3.jpg", "images/img_5.jpg", "images/insta_3.jpg"],
      shortDesc: "Hike Manipur's velvet Shirui Kashong ridgelines at dawn and glide across Loktak Lake's floating phumdi islands.",
      description: [
        "Discover Manipur's dramatic contrast of misty Tangkhul hilltops and serene freshwater horizons. Ascend Shirui Kashong Peak before sunrise as golden light breaks over endless emerald mountain folds.",
        "Combine ridge trekking with a tranquil stay beside Loktak Lake—home to the world's only floating national park, Keibul Lamjao, and vibrant Meitei lakeside hospitality."
      ],
      highlights: [
        "Guided dawn ascent up Shirui Kashong ridge in Ukhrul",
        "Sunrise canoe ride past Loktak Lake's floating phumdis",
        "Keibul Lamjao National Park Sangai deer lookout",
        "Traditional Manipuri Eromba & black-rice tasting meal"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Imphal to Ukhrul Hill Country",
          details: "Scenic drive from Imphal Airport through winding mountain valleys to Ukhrul, evening stroll and Tangkhul dinner."
        },
        {
          day: "Day 2",
          title: "Shirui Kashong Sunrise & Transfer to Loktak",
          details: "4:45 AM guided ridge walk for sweeping sunrise views across eastern Manipur, followed by drive down to Loktak lakeside cottages."
        },
        {
          day: "Day 3",
          title: "Loktak Floating Lake & Imphal Departure",
          details: "Morning wooden boat glide across Loktak, visit to Ima Keithel women's market in Imphal, and airport drop by 3:00 PM."
        }
      ],
      included: [
        "2 nights (Ukhrul hill lodge + Loktak lakeside cottage)",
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
      id: "tawang-bumla-overland",
      title: "Tawang & Sela Pass Overland Loop",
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
      image: "images/img_4.jpg",
      gallery: ["images/img_4.jpg", "images/img_6.jpg", "images/hero_1.jpg"],
      shortDesc: "Cross the 13,700-foot Sela Pass along dramatic eastern Himalayan highways to ancient Tawang Monastery and glacial alpine lakes.",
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
      image: "images/img_5.jpg",
      gallery: ["images/img_5.jpg", "images/img_3.jpg", "images/insta_5.jpg"],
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
      id: "ziro-pine-granite-valley",
      title: "Ziro Valley & Mechuka Pine Canyon",
      location: "Ziro & Shi Yomi, Arunachal Pradesh",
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
      image: "images/img_6.jpg",
      gallery: ["images/img_6.jpg", "images/img_1.jpg", "images/hero_1.jpg"],
      shortDesc: "Walk misty blue-pine ridges, Apatani terraced rice paddies, and dramatic river canyons in Arunachal's quietest highland valley.",
      description: [
        "Tucked into the Eastern Himalayas far from mass tourism, Ziro Valley pairs UNESCO-nominated Apatani wet-rice terraces with sweeping pine hills and mist-draped granite canyons.",
        "Walk peaceful village trails alongside local Apatani hosts, hike up to Talley Valley Wildlife Sanctuary ridges, and camp beside sparkling mountain streams."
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
      image: "images/img_2.jpg",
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
      id: "sunrise-on-manipur-emerald-ridges",
      title: "Chasing First Light Along Manipur's Shirui Emerald Ridges",
      date: "September 28, 2026",
      author: "Karan Bordoloi",
      authorRole: "River & Island Specialist",
      authorImg: "images/person_1.jpg",
      readTime: "4 min read",
      category: "Trail Guides",
      image: "images/img_3.jpg",
      excerpt: "Why a 4:45 AM start in Ukhrul rewards you with empty volcanic crests, valley cloud inversions, and the rare Shirui lily.",
      lead: "While Ukhrul sleeps, the Shirui Kashong ridgeline comes alive with cool eastern breezes and golden ribbons of dawn spilling across Manipur.",
      paragraphs: [
        "Timing your summit climb for first light gives you cool climbing temperatures and directional sunlight that reveals every contour of the velvet hills.",
        "In late May and June, the endemic Shirui lily blooms exclusively on these upper slopes — nowhere else on Earth.",
        "Pair your ridge morning with an afternoon descent toward Loktak Lake for sunset tea overlooking floating phumdis."
      ],
      tags: ["#manipur", "#ukhrul", "#sunrise"]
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
      image: "images/img_4.jpg",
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
      image: "images/img_5.jpg",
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
      image: "images/img_1.jpg",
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
      title: "Framing Scale in Ziro & Arunachal: Notes for Mountain Photos",
      date: "July 19, 2026",
      author: "Neha Baruah",
      authorRole: "Overland Route Designer",
      authorImg: "images/person_3.jpg",
      readTime: "5 min read",
      category: "Photography",
      image: "images/img_6.jpg",
      excerpt: "Morning valley fog and towering blue pines reward patience. Use human scale and warm layers to capture Northeast canyon depth.",
      lead: "Steep Eastern Himalayan valleys can look flat in harsh midday glare, yet five minutes of drifting mist transforms them into layered ink paintings.",
      paragraphs: [
        "Place trail companions in the lower third wearing warm earth or amber jackets that contrast naturally against cool granite and emerald pines.",
        "Shoot Kile Pakho and Talley Valley ridges right after dawn when low cloud ribbons weave between Apatani bamboo groves.",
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
      trip: "Tawang & Sela Pass Overland Loop",
      image: "images/person_2.jpg",
      quote: "ILP permits, Dirang acclimatization, and cozy Monpa homestays were handled seamlessly. Best Himalayan road trip we have ever taken."
    },
    {
      name: "Rohan Borah",
      trip: "Brahmaputra & Majuli River Island Cruise",
      image: "images/person_3.jpg",
      quote: "Cycling Majuli's quiet wetlands and seeing one-horned rhinos at dawn in Kaziranga felt effortless from start to finish."
    },
    {
      name: "Ananya Sen",
      trip: "Meghalaya Living Root & Mist Trail",
      image: "images/person_4.jpg",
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
