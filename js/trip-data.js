/**
 * Central travel catalog, blog stories, and testimonial data for Trips Planner.
 * Image assets match the local images/ directory.
 */
window.TRIP_DATA = (function () {
  var destinations = [
    {
      id: "redwood-forest-trail",
      title: "Redwood Canopy & Mist Trail",
      location: "Northern California & Oregon, USA",
      region: "North America",
      category: "Forest & Hiking",
      price: 290,
      durationDays: 3,
      durationLabel: "3 Days / 2 Nights",
      difficulty: "Moderate",
      groupSize: "Max 10 Travelers",
      rating: 4.9,
      reviews: 128,
      bestSeason: "May – October",
      image: "images/img_1.jpg",
      gallery: ["images/img_1.jpg", "images/img_6.jpg", "images/hero_1.jpg"],
      shortDesc: "Walk beneath 300-foot ancient redwoods, cross fern-draped river valleys, and camp along misty Pacific coves.",
      description: [
        "Step into the quiet cathedral of the Pacific Northwest's oldest coastal redwood groves. Guided by local naturalists, you will trace moss-lined singletrack through old-growth Sitka spruce, fern canyons, and wildflower meadows.",
        "Evenings settle around warm cedar-plank dinners and stargazing by driftwood beaches where the forest meets the Pacific swell. Every trail pace is thoughtfully balanced so you have time for photography, quiet reflection, and restorative rest."
      ],
      highlights: [
        "Sunrise guided walk through Fern Canyon & James Irvine Trail",
        "Private eco-cabin stay tucked inside old-growth forest",
        "Pacific tidepool exploration with a marine ecologist",
        "Locally sourced Pacific Northwest campfire dinners"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Arrival & Emerald Grove Walk",
          details: "Meet in Eureka at 9:30 AM, transfer into Prairie Creek Redwoods, and take an acclimatization hike beneath 1,500-year-old coastal redwoods before settling into your timber lodge."
        },
        {
          day: "Day 2",
          title: "Fern Canyon & Coastal Bluffs",
          details: "Early morning departure into mist-filled Fern Canyon before day crowds arrive, followed by a ridge traverse out to Gold Bluffs Beach and a sunset picnic."
        },
        {
          day: "Day 3",
          title: "Howland Hill & Farewell Brunch",
          details: "Final morning stroll along Boy Scout Tree Trail, artisanal coffee and coastal brunch, and comfortable return transfer by 3:00 PM."
        }
      ],
      included: [
        "2 nights boutique forest lodge accommodation",
        "All park permits, shuttle transfers & trail snacks",
        "Certified wilderness & naturalist guide",
        "Daily breakfast and 2 artisan dinners"
      ],
      bring: [
        "Broken-in waterproof hiking boots",
        "Breathable rain shell & warm fleece layer",
        "Reusable 1.5L water bottle & daypack"
      ]
    },
    {
      id: "dolomites-alpine-ridge",
      title: "Dolomites Seceda Alpine Ridge",
      location: "South Tyrol, Italy",
      region: "Europe",
      category: "Alpine & Peaks",
      price: 540,
      durationDays: 5,
      durationLabel: "5 Days / 4 Nights",
      difficulty: "Challenging",
      groupSize: "Max 8 Travelers",
      rating: 4.9,
      reviews: 214,
      bestSeason: "June – September",
      image: "images/img_2.jpg",
      gallery: ["images/img_2.jpg", "images/img_6.jpg", "images/insta_1.jpg"],
      shortDesc: "Traverse jagged limestone spires, emerald alpine meadows, and historic Ladin mountain rifugios across northern Italy.",
      description: [
        "Few mountain ranges match the dramatic silhouettes of the Italian Dolomites. Starting in the charming valley of Val Gardena, this five-day ridge journey connects iconic panoramic passes including Seceda, Alpe di Siusi, and Passo Gardena.",
        "By day you hike crisp high-altitude trails framed by pale dolomite towers; by night you savor Ladin mountain cuisine, warm hospitality, and quiet alpine sunrises from cozy family-run rifugios."
      ],
      highlights: [
        "Golden-hour ridge traverse along the iconic Seceda Odle peaks",
        "Handpicked alpine rifugio & boutique Tyrolean chalet stays",
        "Luggage transfers between mountain huts — hike light",
        "Authentic Ladin tasting dinner in Val Gardena"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Ortisei Welcome & Alpe di Siusi Warm-Up",
          details: "Check into your Ortisei chalet, gear briefing with your UIMLA mountain leader, and an afternoon wildflower loop across Europe's highest alpine plateau."
        },
        {
          day: "Day 2",
          title: "Seceda Ridge & Pieralongia Spires",
          details: "Ascend early to the 2,518m Seceda ridgeline for uninterrupted views of the Odle group, descending past alpine dairy huts for fresh ricotta and strudel."
        },
        {
          day: "Day 3",
          title: "Puez-Odle High Traverse",
          details: "Cross lunar karst plateaus and dramatic limestone amphitheaters to Rifugio Puez, watching alpenglow ignite the peaks at dusk."
        },
        {
          day: "Day 4",
          title: "Passo Gardena & Sella Towers",
          details: "Scenic descent toward Passo Gardena with optional via ferrata taster or ridge photography walk, followed by wellness sauna time."
        },
        {
          day: "Day 5",
          title: "Val Gardena Morning & Departure",
          details: "Leisurely espresso on the terrace, local woodcarving village visit, and midday transfer to Bolzano rail station."
        }
      ],
      included: [
        "4 nights (2 boutique hotel, 2 private-room alpine rifugios)",
        "Daily hearty alpine breakfasts & 4 multi-course dinners",
        "Cable car passes & daily luggage shuttle",
        "Certified International Mountain Leader"
      ],
      bring: [
        "Ankle-supporting trekking boots with Vibram sole",
        "Trekking poles, windproof jacket & sun protection",
        "30L daypack & lightweight sleeping liner"
      ]
    },
    {
      id: "oahu-emerald-crest",
      title: "Koolau Emerald Ridge Sunrise",
      location: "Oahu, Hawaii",
      region: "Pacific Islands",
      category: "Scenic Trails",
      price: 240,
      durationDays: 2,
      durationLabel: "2 Days / 1 Night",
      difficulty: "Moderate",
      groupSize: "Max 8 Travelers",
      rating: 4.8,
      reviews: 96,
      bestSeason: "Year-Round",
      image: "images/img_3.jpg",
      gallery: ["images/img_3.jpg", "images/img_5.jpg", "images/insta_3.jpg"],
      shortDesc: "Climb velvet green volcanic ridgelines above golden morning clouds with sweeping views over turquoise Pacific bays.",
      description: [
        "Experience Oahu far beyond the crowded resort strip. Before dawn, ascend the lush Koolau mountain crest as trade winds sweep mist across razor-sharp volcanic ridges and golden sunrise light spills over Kaneohe Bay.",
        "Your two-day escape pairs invigorating ridge hikes with hidden waterfall pools, local North Shore farm-to-table tastings, and relaxed coastal time."
      ],
      highlights: [
        "Guided pre-dawn ascent for panoramic Koolau ridge sunrise",
        "Private access waterfall swimming hole & botanical valley walk",
        "North Shore poke & tropical fruit farm tasting",
        "Small-group photography coaching along the crest"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Windward Coast & Valley Waterfalls",
          details: "Morning coastal drive along the Pali cliffs, lush rainforest hike to secluded cascades, and boutique coastal bungalow check-in."
        },
        {
          day: "Day 2",
          title: "Emerald Ridge Sunrise & North Shore",
          details: "5:00 AM guided ridge hike with headlamps to catch first light over the Pacific, followed by recovery brunch and afternoon snorkel cove."
        }
      ],
      included: [
        "1 night boutique windward coast bungalow",
        "Permitted local trail guide & headlamp kit",
        "Island transport, breakfast & farm lunch"
      ],
      bring: [
        "High-traction trail runners",
        "Swimwear, reef-safe sunscreen & light windbreaker",
        "Camera with wrist strap"
      ]
    },
    {
      id: "moab-red-rock-overland",
      title: "Red Rock Canyon Campervan Loop",
      location: "Moab & Arches, Utah",
      region: "North America",
      category: "Road Trip",
      price: 620,
      durationDays: 6,
      durationLabel: "6 Days / 5 Nights",
      difficulty: "Easy",
      groupSize: "2–4 per Campervan",
      rating: 4.9,
      reviews: 185,
      bestSeason: "March – November",
      image: "images/img_4.jpg",
      gallery: ["images/img_4.jpg", "images/img_6.jpg", "images/hero_1.jpg"],
      shortDesc: "Roll down desert ribbons in a custom retro campervan through sandstone arches, canyon overlooks, and dark-sky camps.",
      description: [
        "Built for unhurried desert wanderers, this curated 6-day overland route puts you behind the wheel of a fully outfitted classic campervan with pre-booked dark-sky campsites and secret canyon viewpoints.",
        "Spend mornings hiking under natural sandstone arches, afternoons floating gentle stretches of the Colorado River, and nights beneath some of the clearest Milky Way skies in North America."
      ],
      highlights: [
        "Fully equipped vintage-inspired campervan with cozy bedding & kitchen",
        "Guaranteed campsite reservations inside Arches & Canyonlands corridors",
        "Curated offline GPS map with sunrise pullouts & hidden slot canyons",
        "Optional guided sunset canyoneering & stargazing telescope session"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Moab Pick-up & Castle Valley",
          details: "Collect your stocked campervan in Moab, enjoy a quick orientation, and cruise Scenic Byway 128 along the Colorado River to your first red-rock camp."
        },
        {
          day: "Day 2",
          title: "Arches Windows & Delicate Arch Sunset",
          details: "Beat the heat with an early Devils Garden hike, picnic in the shade of Balanced Rock, and hike up to Delicate Arch for golden hour."
        },
        {
          day: "Day 3",
          title: "Canyonlands Island in the Sky",
          details: "Drive to Mesa Arch for sunrise, explore Grand View Point, and camp on quiet BLM slickrock beneath Bortle-2 dark skies."
        },
        {
          day: "Day 4",
          title: "Colorado River Rafting & Dead Horse Point",
          details: "Half-day mellow river float through Fisher Towers, followed by a panoramic overlook dinner at Dead Horse Point."
        },
        {
          day: "Day 5",
          title: "La Sal Mountain Loop & Hidden Pools",
          details: "Escape desert warmth into cool aspen groves of the La Sal Mountains before returning to a celebratory Moab camp."
        },
        {
          day: "Day 6",
          title: "Morning Coffee & Van Return",
          details: "Final canyon espresso, easy van drop-off by 11:00 AM, and airport shuttle options."
        }
      ],
      included: [
        "6-day custom campervan rental with unlimited mileage",
        "Complete camp kitchen, Yeti cooler, bedding & camp chairs",
        "All national park timed-entry passes & 5 reserved campsites",
        "24/7 roadside concierge & custom digital route book"
      ],
      bring: [
        "Valid driver's license",
        "Wide-brim sun hat, polarized sunglasses & lip balm",
        "Warm layers for crisp desert nights"
      ]
    },
    {
      id: "krabi-limestone-voyage",
      title: "Andaman Limestone Island Hop",
      location: "Krabi & Phi Phi, Thailand",
      region: "Asia",
      category: "Coastal & Island",
      price: 380,
      durationDays: 4,
      durationLabel: "4 Days / 3 Nights",
      difficulty: "Easy",
      groupSize: "Max 12 Travelers",
      rating: 4.8,
      reviews: 167,
      bestSeason: "November – April",
      image: "images/img_5.jpg",
      gallery: ["images/img_5.jpg", "images/img_3.jpg", "images/insta_5.jpg"],
      shortDesc: "Sail turquoise Andaman waters past towering karst cliffs, snorkel coral gardens, and kayak hidden mangrove lagoons.",
      description: [
        "Set sail from Ao Nang on a private shaded boat tailored to reach the Andaman Sea's most breathtaking limestone islands before the midday tour rush.",
        "Drift between emerald lagoons, kayak through sea caves at Railay, snorkel vibrant reefs, and unwind in beachfront eco-villas with fresh Southern Thai seafood at sunset."
      ],
      highlights: [
        "Early-bird private boat charter to Hong Islands & Koh Phi Phi Leh",
        "Guided sea kayaking through Ao Thalane limestone canyons",
        "3 nights beachfront eco-resort steps from Railay West",
        "Sunset beach barbecue & bioluminescent night swim"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Krabi Arrival & Railay Sunset",
          details: "Longtail transfer across calm waters to Railay Peninsula, cliffside viewpoint walk, and welcome Thai feast by lantern light."
        },
        {
          day: "Day 2",
          title: "Hong Lagoon & Coral Reef Snorkel",
          details: "7:30 AM sail into Hong Lagoon's hidden emerald chamber, coral garden snorkeling, and sandy spit lunch on Koh Poda."
        },
        {
          day: "Day 3",
          title: "Ao Thalane Mangrove Kayaks",
          details: "Paddle quietly beneath 200-meter limestone overhangs spotting hornbills and monkeys, followed by afternoon Thai massage."
        },
        {
          day: "Day 4",
          title: "Morning Swim & Departure",
          details: "Sunrise paddleboard session, tropical fruit breakfast, and smooth speedboat transfer back to Krabi Airport."
        }
      ],
      included: [
        "3 nights beachfront eco-villa accommodation",
        "Private shaded boat excursions & kayak gear",
        "Snorkel equipment, national marine park fees & transfers",
        "Daily breakfast & 3 freshly prepared island lunches"
      ],
      bring: [
        "Quick-dry swimwear & rash guard",
        "Waterproof dry bag (10L) & sandals with heel strap",
        "Reef-safe mineral sunscreen"
      ]
    },
    {
      id: "yosemite-granite-valley",
      title: "Yosemite Granite Peaks & Valley",
      location: "Sierra Nevada, California",
      region: "North America",
      category: "Alpine & Peaks",
      price: 460,
      durationDays: 4,
      durationLabel: "4 Days / 3 Nights",
      difficulty: "Moderate",
      groupSize: "Max 10 Travelers",
      rating: 4.9,
      reviews: 203,
      bestSeason: "May – October",
      image: "images/img_6.jpg",
      gallery: ["images/img_6.jpg", "images/img_1.jpg", "images/hero_1.jpg"],
      shortDesc: "Hike beneath towering granite monoliths, mist-filled waterfalls, and high-country alpine lakes in Yosemite.",
      description: [
        "Carved by glaciers and framed by El Capitan and Half Dome, Yosemite Valley is even more magical when explored with a seasoned Sierra guide who knows the quietest trails and best light.",
        "Combine classic valley waterfall hikes with high-elevation Tuolumne granite domes, golden meadow strolls, and cozy evenings beside a roaring lodge hearth."
      ],
      highlights: [
        "Sunset viewing at Glacier Point & Taft Point granite ledges",
        "Guided hike up the Mist Trail past Vernal and Nevada Falls",
        "High-country day trek among alpine lakes along Tioga Pass",
        "Comfortable timber lodge stay near the valley entrance"
      ],
      itinerary: [
        {
          day: "Day 1",
          title: "Tunnel View & Valley Floor",
          details: "Arrive at Tunnel View for sweeping monolith vistas, stroll Bridalveil Fall & Cook's Meadow, and gather for welcome dinner."
        },
        {
          day: "Day 2",
          title: "The Mist Trail & Panorama Ridge",
          details: "Ascend stone steps beside thunderous Vernal and Nevada Falls, pausing on sunlit granite slabs above the canyon."
        },
        {
          day: "Day 3",
          title: "High Country Domes & Glacier Point",
          details: "Cool alpine hike to Cathedral Lakes or Sentinel Dome, capping the evening with alpenglow over Half Dome from Glacier Point."
        },
        {
          day: "Day 4",
          title: "Mariposa Giant Sequoias & Farewell",
          details: "Morning walk among 2,000-year-old giant sequoias in Mariposa Grove before afternoon departure."
        }
      ],
      included: [
        "3 nights mountain lodge accommodation",
        "Yosemite entrance & peak-hours reservation permits",
        "Guided hikes, picnic lunches & park shuttle logistics"
      ],
      bring: [
        "Sturdy hiking shoes with good wet-granite grip",
        "Light rain layer for Mist Trail spray",
        "Headlamp for sunset/sunrise viewpoints"
      ]
    }
  ];

  var blogPosts = [
    {
      id: "packing-light-for-alpine-ridges",
      title: "How to Pack Under 7kg for a 5-Day Alpine Hut Trek",
      date: "October 14, 2026",
      author: "Elena Rossi",
      authorRole: "Lead Alpine Guide",
      authorImg: "images/person_2.jpg",
      readTime: "5 min read",
      category: "Packing & Gear",
      image: "images/img_2.jpg",
      excerpt: "Every gram matters at 2,500 meters. Here is our field-tested layering system for staying warm, dry, and nimble in the Dolomites.",
      lead: "Walking between mountain rifugios without a heavy pack transforms an exhausting slog into pure alpine joy. The secret isn't buying ultralight gadgets — it's eliminating 'just-in-case' duplicates.",
      paragraphs: [
        "Start with a strict three-layer upper-body system: a breathable merino base layer, a midweight grid fleece, and a packable 3-layer waterproof shell. Merino wool naturally resists odor across multi-day treks, letting you bring just two shirts for five days.",
        "Footwear deserves 80% of your attention. Choose broken-in boots with stiff midsoles for scree slopes, paired with two rotations of cushioned merino socks so one pair always dries in the sun.",
        "Finally, swap bulky toiletry bottles for solid shampoo bars and decant sunscreen into a 30ml dropper. Your shoulders will thank you on every switchback up to Seceda."
      ],
      tags: ["#alpine", "#packing", "#dolomites"]
    },
    {
      id: "golden-hour-oahu-ridge-trails",
      title: "Chasing First Light Along Oahu's Emerald Ridges",
      date: "September 28, 2026",
      author: "Marcus Vance",
      authorRole: "Coastal & Trail Specialist",
      authorImg: "images/person_1.jpg",
      readTime: "4 min read",
      category: "Trail Guides",
      image: "images/img_3.jpg",
      excerpt: "Why setting a 4:30 AM alarm on Oahu rewards you with empty volcanic crests, trade-wind clouds, and unforgettable sunrise color.",
      lead: "While Waikiki sleeps, the Koolau mountain crest comes alive with cool mist, singing honeycreepers, and dramatic ribbons of Pacific light.",
      paragraphs: [
        "Timing a ridge hike for dawn isn't just about avoiding midday humidity — it gives you soft directional sunlight that brings out the velvety texture of every valley fold.",
        "Always check windward rain radar the evening before. Oahu's volcanic ridges are narrow and clay-rich, meaning a dry forecast makes footing crisp and safe while recent squalls require patience and extra traction.",
        "Pack a thermos of local Kona coffee to sip at the summit saddle as clouds part over Kaneohe Bay."
      ],
      tags: ["#hawaii", "#sunrise", "#hiking"]
    },
    {
      id: "moab-campervan-slow-travel",
      title: "Why Slow Campervan Loops Beat Rushed National Park Hopping",
      date: "September 11, 2026",
      author: "Claire Dormey",
      authorRole: "Overland Route Designer",
      authorImg: "images/person_3.jpg",
      readTime: "6 min read",
      category: "Overland",
      image: "images/img_4.jpg",
      excerpt: "Five days in one desert corridor beats five states in a week. Here is how to build breathing room into your Utah road trip.",
      lead: "Most travelers try to cram Arches, Bryce, Zion, and the Grand Canyon into six frantic days, spending half their vacation staring at highway asphalt.",
      paragraphs: [
        "Anchoring yourself in a single red-rock hub like Moab lets you wake up 15 minutes from trailheads, brew espresso beside sandstone cliffs, and linger after tour buses depart at 5 PM.",
        "A campervan turns roadside pullouts into living rooms. With a well-organized camp kitchen and pre-reserved dark-sky spots, dinner happens wherever the light hits Castle Valley best.",
        "Leave one afternoon completely unscheduled on every road trip — that's usually when you discover the quietest river bend or slot canyon."
      ],
      tags: ["#roadtrip", "#utah", "#campervan"]
    },
    {
      id: "beating-crowds-andaman-islands",
      title: "A Quiet Dawn on the Andaman Sea: Island Hopping Done Right",
      date: "August 22, 2026",
      author: "Marcus Vance",
      authorRole: "Coastal & Trail Specialist",
      authorImg: "images/person_1.jpg",
      readTime: "5 min read",
      category: "Island Hopping",
      image: "images/img_5.jpg",
      excerpt: "Departing 90 minutes earlier than the standard flotilla opens up Thailand's hidden lagoons in near-total silence.",
      lead: "Standing on the bow as limestone towers rise out of glassy turquoise water is pure magic — provided you aren't sharing the cove with forty speedboats.",
      paragraphs: [
        "Local captains in Ao Nang know the tide tables like clockwork. Leaving dock at 7:15 AM means gliding into Hong Lagoon when only bird calls echo off the cliffs.",
        "Between swims, spend an afternoon paddling sea kayaks into Ao Thalane's narrow mangrove canyons where large boats cannot follow.",
        "Bring a dry bag, biodegradable reef-safe sunscreen, and an appetite for freshly grilled sea bass on quiet sandbars."
      ],
      tags: ["#thailand", "#islands", "#kayaking"]
    },
    {
      id: "old-growth-forest-bathing-redwoods",
      title: "Into the Mist: Three Days Beneath California's Giant Redwoods",
      date: "August 03, 2026",
      author: "Elena Rossi",
      authorRole: "Lead Alpine Guide",
      authorImg: "images/person_2.jpg",
      readTime: "4 min read",
      category: "Trail Guides",
      image: "images/img_1.jpg",
      excerpt: "How coastal fog sustains the tallest living trees on Earth — and why autumn and late spring offer the best solitude.",
      lead: "In Prairie Creek, silence has weight. Damp needles cushion every footstep while shafts of silver fog filter through 300-foot canopies.",
      paragraphs: [
        "Coastal redwoods pull up to a third of their moisture directly from Pacific marine fog, creating an emerald understory of sword ferns and sorrel year-round.",
        "Instead of rushing between roadside pullouts, commit to a 10-mile loop linking James Irvine Trail to Fern Canyon and Gold Bluffs Beach.",
        "You move from deep twilight forest straight out onto wild surf in a single afternoon."
      ],
      tags: ["#redwoods", "#forest", "#california"]
    },
    {
      id: "photographing-granite-walls-yosemite",
      title: "Framing Scale in Yosemite: Practical Tips for Mountain Photos",
      date: "July 19, 2026",
      author: "Claire Dormey",
      authorRole: "Overland Route Designer",
      authorImg: "images/person_3.jpg",
      readTime: "5 min read",
      category: "Photography",
      image: "images/img_6.jpg",
      excerpt: "Granite cliffs can flatten in midday sun. Use human scale, foreground pines, and blue-hour reflections to capture their true height.",
      lead: "Everyone snaps El Capitan from the road, yet the photos that make friends gasp usually include a trail companion pointing toward a mist-wrapped canyon.",
      paragraphs: [
        "Place hikers in the lower third of your frame wearing warm-toned jackets or hats that pop against cool granite and deep evergreens.",
        "Skip harsh noon light in favor of misty mornings right after a Sierra shower or the final 20 minutes of alpenglow at Glacier Point.",
        "A lightweight 24–70mm zoom covers sweeping canyon walls without weighing down your daypack on the Mist Trail."
      ],
      tags: ["#yosemite", "#photography", "#mountains"]
    }
  ];

  var testimonials = [
    {
      name: "Daniel Mercer",
      trip: "Dolomites Seceda Alpine Ridge",
      image: "images/person_1.jpg",
      quote: "Every rifugio transfer and ridge route felt effortless. Waking up above the clouds at Seceda with fresh espresso was the highlight of our year."
    },
    {
      name: "Sophie Laurent",
      trip: "Red Rock Canyon Campervan Loop",
      image: "images/person_2.jpg",
      quote: "Having dark-sky campsites and hidden canyon pullouts pre-mapped saved us hours of stress. Best road trip UI and itinerary we have ever used."
    },
    {
      name: "Liam O'Connor",
      trip: "Andaman Limestone Island Hop",
      image: "images/person_3.jpg",
      quote: "Our early-morning boat charter reached Hong Lagoon before anyone else arrived. Thoughtful pacing, warm local guides, and crystal-clear pricing."
    },
    {
      name: "Hannah Takahashi",
      trip: "Yosemite Granite Peaks & Valley",
      image: "images/person_4.jpg",
      quote: "From the interactive itinerary down to exact gear notes, every detail was spot on. We saved three trips to our plan and booked Yosemite in minutes."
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
