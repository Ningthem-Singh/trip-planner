# Northeast India Trips Planner

An interactive static web application for discovering, customizing, and planning nature, overland, river, and motorcycle trips across **Northeast India** with transparent **INR (`₹`)** pricing.

---

## Features

- **Curated Northeast India Catalog (`js/trip-data.js`)**
  - **9 destinations** across Meghalaya, Nagaland, Arunachal Pradesh, Assam, and Manipur — including **3 guided motorcycle expeditions** (Tawang & Sela Pass, Meghalaya Misty Canyons, and Upper Assam Tea & Ziro Valley).
  - Dedicated regional photography, difficulty & season details, highlights, included gear/permits, and packing lists.
- **Quick Trip Finder & Live Filtering (`index.html`, `trips.html`)**
  - Filter destinations by travel style (`Bike Expeditions`, `Alpine & Peaks`, `Forest & Hiking`, `Road Trip`, `Coastal & River`, `Scenic Trails`), keyword/state search, INR budget caps, and sorting (featured, price, duration, rating).
- **Dynamic Destination Detail & Price Calculator (`trip-single.html?trip=<id>`)**
  - Smooth CSS Grid **Day-by-Day Itinerary** accordion with *Expand All / Collapse All* support.
  - Sticky **Plan & Book This Trip** sidebar with departure date picker, traveler stepper (`1–12`), comfort tier selector (*Explorer Standard*, *Boutique Lodge +25%*, *Private Luxury +60%*), optional add-ons (Guwahati/airport transfers, sunrise photo guide), and live INR total calculation.
- **Persistent "My Trip Plan" Drawer (`js/trip-planner.js`)**
  - Save, compare, and remove trips from any page via `localStorage` (`trips_saved_plan_v1`), view estimated totals, and forward your saved shortlist directly to the inquiry form on `contact.html`.
- **Northeast Travel Journal & Comments (`blog.html`, `single.html`)**
  - Searchable, category-filtered field notes and packing guides with per-article persistent comments (`localStorage`).

---

## Tech Stack

- **HTML5 & CSS3** (`css/style.css`, `css/custom.css`)
- **Bootstrap v5.3.9** (`css/bootstrap.min.css`, `js/bootstrap.bundle.min.js`)
- **jQuery v3.7.1** (`js/jquery-3.7.1.min.js`)
- **UI Libraries:** Owl Carousel, Fancybox, Bootstrap Datepicker, AOS (Animate On Scroll), jQuery Sticky, IcoMoon icons

---

## Project Structure

```text
trip_planner/
├── index.html          # Home page (hero, quick finder, curated grid, team, testimonials, blog preview)
├── trips.html          # Filterable & sortable Northeast India destinations catalog
├── trip-single.html    # Dynamic single-destination detail, itinerary accordion & INR planner
├── about.html          # Story, mission, and Northeast India team profiles
├── blog.html           # Searchable & paginated travel journal
├── single.html         # Dynamic blog article view with comments
├── contact.html        # Custom trip & saved-plan inquiry form
├── css/
│   ├── bootstrap.min.css
│   ├── style.css
│   └── custom.css      # Bootstrap 5 theme tokens, cards, drawer, smooth accordion & responsive polish
├── js/
│   ├── trip-data.js    # Destinations, blog articles, and testimonials catalog
│   ├── trip-planner.js # Filtering, dynamic page rendering, INR estimator & My Plan drawer
│   └── main.js         # Menu, carousel, datepicker, sticky header & scroll setup
├── fonts/icomoon/      # Icon font assets
└── images/             # Destination, bike expedition, and team photography
```

---

## Running Locally

Since this is a pure static frontend project (no build step required), serve the folder with any static HTTP server so query parameters and local assets resolve cleanly:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/index.html](http://localhost:8080/index.html) in your browser.
