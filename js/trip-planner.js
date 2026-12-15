/**
 * Interactive Trip Planner UI Controller
 * Handles destination routing, trip shortlist drawer, filtering, dynamic single-trip planner,
 * blog & comment interactivity, contact inquiry prefill, and global UI fixes.
 */
(function ($) {
  "use strict";

  var STORAGE_KEY = "trips_saved_plan_v1";
  var COMMENTS_KEY = "trips_post_comments_v1";
  var DATA = window.TRIP_DATA || { destinations: [], blogPosts: [], testimonials: [] };

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getParams() {
    var params = {};
    var search = window.location.search.substring(1);
    if (!search) return params;
    search.split("&").forEach(function (pair) {
      if (!pair) return;
      var parts = pair.split("=");
      var key = decodeURIComponent(parts[0] || "");
      var val = decodeURIComponent((parts[1] || "").replace(/\+/g, " "));
      if (key) params[key] = val;
    });
    return params;
  }

  function formatMoney(num) {
    var n = Math.round(Number(num) || 0);
    return "\u20B9" + n.toLocaleString("en-IN");
  }

  /* -----------------------------------------------------------
   * Saved Trip Plan State (localStorage)
   * --------------------------------------------------------- */
  function loadPlan() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function savePlan(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // ignore storage quota errors
    }
    updatePlanUI();
  }

  function isTripSaved(tripId) {
    var list = loadPlan();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === tripId) return true;
    }
    return false;
  }

  function toggleTripInPlan(tripId, options) {
    var list = loadPlan();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === tripId) {
        idx = i;
        break;
      }
    }
    var dest = DATA.getDestinationById(tripId);
    if (idx > -1 && !options) {
      list.splice(idx, 1);
      savePlan(list);
      showToast("Removed \"" + dest.title + "\" from My Trip Plan");
      return false;
    }

    var entry = {
      id: tripId,
      travelers: (options && options.travelers) ? Number(options.travelers) : 2,
      date: (options && options.date) ? options.date : "",
      tier: (options && options.tier) ? options.tier : "standard"
    };

    if (idx > -1) {
      list[idx] = entry;
      savePlan(list);
      showToast("Updated \"" + dest.title + "\" in My Trip Plan");
    } else {
      list.push(entry);
      savePlan(list);
      showToast("Saved \"" + dest.title + "\" to My Trip Plan");
    }
    return true;
  }

  function removeTripFromPlan(tripId) {
    var list = loadPlan().filter(function (item) {
      return item.id !== tripId;
    });
    savePlan(list);
  }

  function getTierMultiplier(tier) {
    if (tier === "boutique") return 1.25;
    if (tier === "luxury") return 1.6;
    return 1.0;
  }

  function getTierLabel(tier) {
    if (tier === "boutique") return "Boutique Lodge (+25%)";
    if (tier === "luxury") return "Private Luxury (+60%)";
    return "Explorer Standard";
  }

  /* -----------------------------------------------------------
   * Toast Notifications
   * --------------------------------------------------------- */
  var toastTimer = null;
  function ensureToastContainer() {
    if ($("#tp-toast").length === 0) {
      $("body").append('<div id="tp-toast" class="tp-toast" role="status" aria-live="polite"></div>');
    }
  }

  function showToast(message, type) {
    ensureToastContainer();
    var $toast = $("#tp-toast");
    $toast
      .removeClass("tp-toast-error tp-toast-show")
      .addClass(type === "error" ? "tp-toast-error" : "")
      .text(message);
    // force reflow
    void $toast[0].offsetWidth;
    $toast.addClass("tp-toast-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.removeClass("tp-toast-show");
    }, 3000);
  }

  /* -----------------------------------------------------------
   * Global Trip Plan Drawer & Legal Modals
   * --------------------------------------------------------- */
  function injectGlobalDrawerAndModals() {
    if ($("#tp-plan-drawer").length === 0) {
      var drawerHtml =
        '<div id="tp-plan-backdrop" class="tp-drawer-backdrop" aria-hidden="true"></div>' +
        '<aside id="tp-plan-drawer" class="tp-drawer" aria-label="My Trip Plan" aria-hidden="true">' +
          '<div class="tp-drawer-header">' +
            '<div>' +
              '<span class="tp-drawer-kicker">Your Shortlist</span>' +
              '<h4 class="mb-0">My Trip Plan</h4>' +
            '</div>' +
            '<button type="button" class="tp-drawer-close" id="tp-close-drawer" aria-label="Close Trip Plan">&times;</button>' +
          '</div>' +
          '<div class="tp-drawer-body" id="tp-drawer-body"></div>' +
          '<div class="tp-drawer-footer" id="tp-drawer-footer"></div>' +
        '</aside>';
      $("body").append(drawerHtml);
    }

    if ($("#tp-legal-modal").length === 0) {
      var modalHtml =
        '<div class="modal fade" id="tp-legal-modal" tabindex="-1" role="dialog" aria-labelledby="tp-legal-title" aria-hidden="true">' +
          '<div class="modal-dialog modal-dialog-centered modal-lg" role="document">' +
            '<div class="modal-content border-0 shadow-lg">' +
              '<div class="modal-header border-bottom">' +
                '<h5 class="modal-title fw-bold" id="tp-legal-title">Information</h5>' +
                '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
              '</div>' +
              '<div class="modal-body p-4" id="tp-legal-body"></div>' +
              '<div class="modal-footer border-top">' +
                '<button type="button" class="btn btn-primary text-white" data-bs-dismiss="modal">Close</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      $("body").append(modalHtml);
    }
  }

  function openDrawer() {
    renderDrawerContents();
    $("#tp-plan-backdrop").addClass("open").attr("aria-hidden", "false");
    $("#tp-plan-drawer").addClass("open").attr("aria-hidden", "false");
    $("body").addClass("tp-drawer-open");
  }

  function closeDrawer() {
    $("#tp-plan-backdrop").removeClass("open").attr("aria-hidden", "true");
    $("#tp-plan-drawer").removeClass("open").attr("aria-hidden", "true");
    $("body").removeClass("tp-drawer-open");
  }

  function renderDrawerContents() {
    var list = loadPlan();
    var $body = $("#tp-drawer-body");
    var $footer = $("#tp-drawer-footer");
    if (!$body.length) return;

    if (list.length === 0) {
      $body.html(
        '<div class="tp-drawer-empty">' +
          '<div class="tp-empty-icon"><span class="icon-compass"></span></div>' +
          '<h5>Your trip plan is empty</h5>' +
          '<p class="text-muted small mb-4">Explore our curated destinations and tap the heart icon on any trip to save and compare itineraries here.</p>' +
          '<a href="trips.html" class="btn btn-primary text-white">Browse Destinations</a>' +
        '</div>'
      );
      $footer.html("");
      return;
    }

    var totalEstimate = 0;
    var itemsHtml = list
      .map(function (entry) {
        var dest = DATA.getDestinationById(entry.id);
        var mult = getTierMultiplier(entry.tier);
        var sub = Math.round(dest.price * mult * (entry.travelers || 1));
        totalEstimate += sub;
        return (
          '<div class="tp-plan-item" data-trip-id="' + escapeHtml(dest.id) + '">' +
            '<a href="trip-single.html?trip=' + encodeURIComponent(dest.id) + '" class="tp-plan-thumb">' +
              '<img src="' + escapeHtml(dest.image) + '" alt="' + escapeHtml(dest.title) + '">' +
            '</a>' +
            '<div class="tp-plan-info">' +
              '<div class="d-flex justify-content-between align-items-start">' +
                '<a href="trip-single.html?trip=' + encodeURIComponent(dest.id) + '" class="tp-plan-title">' + escapeHtml(dest.title) + '</a>' +
                '<button type="button" class="tp-plan-remove js-remove-plan-item" data-trip-id="' + escapeHtml(dest.id) + '" aria-label="Remove ' + escapeHtml(dest.title) + '">&times;</button>' +
              '</div>' +
              '<div class="tp-plan-meta">' + escapeHtml(dest.location) + ' &bull; ' + escapeHtml(dest.durationLabel) + '</div>' +
              '<div class="tp-plan-controls">' +
                '<span class="tp-plan-pill">' + (entry.travelers || 2) + ' Travelers</span>' +
                '<span class="tp-plan-pill">' + escapeHtml(getTierLabel(entry.tier)) + '</span>' +
                (entry.date ? '<span class="tp-plan-pill">' + escapeHtml(entry.date) + '</span>' : '') +
              '</div>' +
              '<div class="tp-plan-price">Est. ' + formatMoney(sub) + '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    $body.html(itemsHtml);
    $footer.html(
      '<div class="d-flex justify-content-between align-items-center mb-3">' +
        '<span class="text-muted">Estimated Plan Total</span>' +
        '<strong class="h5 mb-0 text-black">' + formatMoney(totalEstimate) + '</strong>' +
      '</div>' +
      '<a href="contact.html?from=plan" class="btn btn-primary w-100 text-white py-3 mb-2">Request Custom Itinerary</a>' +
      '<button type="button" class="btn btn-outline-secondary btn-sm w-100 js-clear-plan">Clear Saved Plan</button>'
    );
  }

  function updatePlanUI() {
    var list = loadPlan();
    var count = list.length;
    $(".js-plan-count").text(count);
    $(".js-open-plan-drawer").toggleClass("has-items", count > 0);

    // Sync bookmark buttons across page
    $(".js-bookmark-trip").each(function () {
      var id = $(this).data("trip-id");
      var saved = isTripSaved(id);
      $(this).toggleClass("saved", saved);
      $(this).attr("aria-pressed", saved ? "true" : "false");
      $(this).attr("title", saved ? "Saved in My Trip Plan" : "Save to My Trip Plan");
    });

    // Sync single page save button if present
    var $singleSave = $("#js-single-save-btn");
    if ($singleSave.length) {
      var sid = $singleSave.data("trip-id");
      var isSaved = isTripSaved(sid);
      $singleSave
        .toggleClass("btn-dark", isSaved)
        .toggleClass("btn-outline-dark", !isSaved)
        .html(
          isSaved
            ? '<span class="icon-heart me-2 text-danger"></span>Saved in My Plan'
            : '<span class="icon-heart-o me-2"></span>Save to My Plan'
        );
    }

    if ($("#tp-plan-drawer").hasClass("open")) {
      renderDrawerContents();
    }
  }

  /* -----------------------------------------------------------
   * Destination Card Template (used on Home, Trips, Related)
   * --------------------------------------------------------- */
  function buildDestinationCardHtml(dest, extraQuery) {
    var saved = isTripSaved(dest.id);
    var href = "trip-single.html?trip=" + encodeURIComponent(dest.id) + (extraQuery ? "&" + extraQuery : "");
    return (
      '<div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up">' +
        '<article class="listing-item tp-trip-card">' +
          '<div class="listing-image">' +
            '<img src="' + escapeHtml(dest.image) + '" alt="' + escapeHtml(dest.title) + '" class="img-fluid">' +
          '</div>' +
          '<div class="tp-card-top">' +
            '<span class="tp-badge-duration">' + escapeHtml(dest.durationLabel) + '</span>' +
            '<button type="button" class="tp-bookmark-btn js-bookmark-trip' + (saved ? ' saved' : '') + '" data-trip-id="' + escapeHtml(dest.id) + '" aria-label="Save ' + escapeHtml(dest.title) + ' to My Trip Plan" aria-pressed="' + (saved ? 'true' : 'false') + '">' +
              '<span class="icon-heart"></span>' +
            '</button>' +
          '</div>' +
          '<div class="listing-item-content">' +
            '<span class="px-3 mb-2 category bg-primary">' + formatMoney(dest.price) + ' <small>/ person</small></span>' +
            '<h2 class="mb-1"><a href="' + href + '" class="stretched-link">' + escapeHtml(dest.title) + '</a></h2>' +
            '<p class="tp-card-loc mb-0"><span class="icon-map-marker me-1"></span>' + escapeHtml(dest.location) + ' &bull; &#9733; ' + dest.rating.toFixed(1) + '</p>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  /* -----------------------------------------------------------
   * Home Page Initialization
   * --------------------------------------------------------- */
  function initHomePage() {
    var $featured = $("#featured-trips-grid");
    var $homePills = $("#home-category-pills");
    if ($featured.length && DATA.destinations.length) {
      var renderHomeGrid = function (category) {
        var list = DATA.destinations.filter(function (d) {
          return !category || category === "all" || d.category === category;
        });
        $featured.html(
          list
            .map(function (d) {
              return buildDestinationCardHtml(d);
            })
            .join("")
        );
        if (window.AOS && typeof window.AOS.refreshHard === "function") {
          window.AOS.refreshHard();
        }
      };

      if ($homePills.length) {
        var cats = ["all"];
        DATA.destinations.forEach(function (d) {
          if (cats.indexOf(d.category) === -1) cats.push(d.category);
        });
        $homePills.html(
          cats
            .map(function (cat, idx) {
              var label = cat === "all" ? "All Trips (" + DATA.destinations.length + ")" : cat;
              return '<button type="button" class="tp-filter-pill' + (idx === 0 ? " active" : "") + '" data-category="' + escapeHtml(cat) + '">' + escapeHtml(label) + "</button>";
            })
            .join("")
        );
        $homePills.on("click", ".tp-filter-pill", function () {
          $homePills.find(".tp-filter-pill").removeClass("active");
          $(this).addClass("active");
          renderHomeGrid($(this).data("category"));
        });
      }

      renderHomeGrid("all");
    }

    // Quick Trip Finder Form
    var $quickForm = $("#quick-trip-form");
    if ($quickForm.length) {
      $quickForm.on("submit", function (e) {
        e.preventDefault();
        var cat = $("#qf-category").val() || "all";
        var date = $("#qf-date").val() || "";
        var travelers = $("#qf-travelers").val() || "2";
        var maxPrice = $("#qf-budget").val() || "all";

        var qs = [];
        if (cat && cat !== "all") qs.push("category=" + encodeURIComponent(cat));
        if (date) qs.push("date=" + encodeURIComponent(date));
        if (travelers) qs.push("travelers=" + encodeURIComponent(travelers));
        if (maxPrice && maxPrice !== "all") qs.push("maxPrice=" + encodeURIComponent(maxPrice));

        window.location.href = "trips.html" + (qs.length ? "?" + qs.join("&") : "");
      });
    }

    // Home Blog Grid (first 3 posts)
    var $homeBlog = $("#home-blog-grid");
    if ($homeBlog.length && DATA.blogPosts.length) {
      $homeBlog.html(
        DATA.blogPosts
          .slice(0, 3)
          .map(function (post) {
            return buildBlogCardHtml(post);
          })
          .join("")
      );
    }
  }

  /* -----------------------------------------------------------
   * Trips / Destinations Catalog Page
   * --------------------------------------------------------- */
  function initTripsCatalogPage() {
    var $grid = $("#trips-catalog-grid");
    if (!$grid.length) return;

    var params = getParams();
    var state = {
      q: params.q || "",
      category: params.category || "all",
      maxPrice: params.maxPrice || "all",
      sort: params.sort || "featured",
      date: params.date || "",
      travelers: params.travelers || ""
    };

    // Hydrate controls
    $("#trips-search").val(state.q);
    $("#trips-budget").val(state.maxPrice);
    $("#trips-sort").val(state.sort);

    // Build category pills
    var categories = ["all"];
    DATA.destinations.forEach(function (d) {
      if (categories.indexOf(d.category) === -1) categories.push(d.category);
    });
    var $pills = $("#trips-category-pills");
    if ($pills.length) {
      $pills.html(
        categories
          .map(function (cat) {
            var label = cat === "all" ? "All Destinations" : cat;
            var active = state.category === cat ? " active" : "";
            return '<button type="button" class="tp-filter-pill' + active + '" data-category="' + escapeHtml(cat) + '">' + escapeHtml(label) + '</button>';
          })
          .join("")
      );
    }

    function applyFiltersAndRender() {
      var qLower = (state.q || "").trim().toLowerCase();
      var list = DATA.destinations.filter(function (d) {
        if (state.category !== "all" && d.category !== state.category) return false;
        if (state.maxPrice !== "all" && d.price > Number(state.maxPrice)) return false;
        if (qLower) {
          var hay = (d.title + " " + d.location + " " + d.region + " " + d.category + " " + d.shortDesc).toLowerCase();
          if (hay.indexOf(qLower) === -1) return false;
        }
        return true;
      });

      list.sort(function (a, b) {
        if (state.sort === "price-asc") return a.price - b.price;
        if (state.sort === "price-desc") return b.price - a.price;
        if (state.sort === "duration-asc") return a.durationDays - b.durationDays;
        if (state.sort === "rating-desc") return b.rating - a.rating;
        return 0;
      });

      var extraQueryParts = [];
      if (state.date) extraQueryParts.push("date=" + encodeURIComponent(state.date));
      if (state.travelers) extraQueryParts.push("travelers=" + encodeURIComponent(state.travelers));
      var extraQuery = extraQueryParts.join("&");

      $("#trips-results-count").text(
        list.length + (list.length === 1 ? " destination" : " destinations") + " available" +
        (state.date ? " • Departure: " + state.date : "") +
        (state.travelers ? " • " + state.travelers + " travelers" : "")
      );

      if (list.length === 0) {
        $grid.html(
          '<div class="col-12">' +
            '<div class="tp-empty-state text-center py-5">' +
              '<h4>No destinations match your current filters</h4>' +
              '<p class="text-muted mb-4">Try broadening your budget or clearing your search keywords.</p>' +
              '<button type="button" class="btn btn-primary text-white" id="trips-reset-btn">Reset All Filters</button>' +
            '</div>' +
          '</div>'
        );
      } else {
        $grid.html(
          list
            .map(function (d) {
              return buildDestinationCardHtml(d, extraQuery);
            })
            .join("")
        );
      }
      if (window.AOS && typeof window.AOS.refreshHard === "function") {
        window.AOS.refreshHard();
      }
    }

    $("#trips-search").on("input", function () {
      state.q = $(this).val();
      applyFiltersAndRender();
    });

    $("#trips-budget").on("change", function () {
      state.maxPrice = $(this).val();
      applyFiltersAndRender();
    });

    $("#trips-sort").on("change", function () {
      state.sort = $(this).val();
      applyFiltersAndRender();
    });

    $pills.on("click", ".tp-filter-pill", function () {
      $pills.find(".tp-filter-pill").removeClass("active");
      $(this).addClass("active");
      state.category = $(this).data("category");
      applyFiltersAndRender();
    });

    $grid.on("click", "#trips-reset-btn", function () {
      state.q = "";
      state.category = "all";
      state.maxPrice = "all";
      state.sort = "featured";
      $("#trips-search").val("");
      $("#trips-budget").val("all");
      $("#trips-sort").val("featured");
      $pills.find(".tp-filter-pill").removeClass("active").first().addClass("active");
      applyFiltersAndRender();
    });

    applyFiltersAndRender();
  }

  /* -----------------------------------------------------------
   * Single Destination Detail & Interactive Planner Page
   * --------------------------------------------------------- */
  function initTripSinglePage() {
    var $app = $("#trip-single-app");
    if (!$app.length) return;

    var params = getParams();
    var dest = DATA.getDestinationById(params.trip || params.id);
    var savedList = loadPlan();
    var existingSaved = null;
    for (var i = 0; i < savedList.length; i++) {
      if (savedList[i].id === dest.id) {
        existingSaved = savedList[i];
        break;
      }
    }

    var travelers = Number(params.travelers || (existingSaved && existingSaved.travelers) || 2);
    if (isNaN(travelers) || travelers < 1) travelers = 2;
    var selectedDate = params.date || (existingSaved && existingSaved.date) || "";
    var selectedTier = (existingSaved && existingSaved.tier) || "standard";

    document.title = dest.title + " — Trips Planner";

    // Hero Section
    $("#ts-hero-cover").css("background-image", "url('" + dest.image + "')");
    $("#ts-hero-category").text(dest.category + " • " + dest.location);
    $("#ts-hero-price").text(formatMoney(dest.price) + " / person");
    $("#ts-hero-title").text(dest.title);
    $("#ts-hero-subtitle").text(dest.shortDesc);
    $("#ts-breadcrumb-current").text(dest.title);

    // Quick Facts Strip
    $("#ts-fact-duration").text(dest.durationLabel);
    $("#ts-fact-difficulty").text(dest.difficulty);
    $("#ts-fact-group").text(dest.groupSize);
    $("#ts-fact-season").text(dest.bestSeason);
    $("#ts-fact-rating").text(dest.rating.toFixed(1) + " (" + dest.reviews + " reviews)");

    // Description & Highlights
    $("#ts-overview-body").html(
      dest.description
        .map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        })
        .join("")
    );

    $("#ts-highlights-list").html(
      dest.highlights
        .map(function (h) {
          return '<li><span class="icon-check text-primary me-2"></span>' + escapeHtml(h) + "</li>";
        })
        .join("")
    );

    // Itinerary Accordion (smooth CSS grid-template-rows transitions)
    $("#ts-itinerary-list").html(
      dest.itinerary
        .map(function (item, index) {
          var isOpen = index === 0;
          return (
            '<div class="tp-itinerary-item' + (isOpen ? " open" : "") + '">' +
              '<button type="button" class="tp-itinerary-trigger" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
                '<span><strong class="text-primary me-2">' + escapeHtml(item.day) + ':</strong> ' + escapeHtml(item.title) + '</span>' +
                '<span class="tp-itinerary-chevron" aria-hidden="true"></span>' +
              '</button>' +
              '<div class="tp-itinerary-collapse">' +
                '<div class="tp-itinerary-collapse-inner">' +
                  '<div class="tp-itinerary-panel">' +
                    '<p class="mb-0">' + escapeHtml(item.details) + '</p>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        })
        .join("")
    );

    function syncExpandAllLabel() {
      var anyClosed = $("#ts-itinerary-list .tp-itinerary-item:not(.open)").length > 0;
      $("#ts-expand-all-days").text(anyClosed ? "Expand All" : "Collapse All");
    }

    $("#ts-itinerary-list").on("click", ".tp-itinerary-trigger", function () {
      var $item = $(this).closest(".tp-itinerary-item");
      var willOpen = !$item.hasClass("open");
      $item.toggleClass("open", willOpen);
      $(this).attr("aria-expanded", willOpen ? "true" : "false");
      syncExpandAllLabel();
    });

    $("#ts-expand-all-days").on("click", function () {
      var $items = $("#ts-itinerary-list .tp-itinerary-item");
      var anyClosed = $items.filter(":not(.open)").length > 0;
      $items.each(function () {
        var $it = $(this);
        $it.toggleClass("open", anyClosed);
        $it.find(".tp-itinerary-trigger").attr("aria-expanded", anyClosed ? "true" : "false");
      });
      syncExpandAllLabel();
    });

    // Included & Bring
    $("#ts-included-list").html(
      dest.included
        .map(function (i) {
          return '<li><span class="icon-check text-success me-2"></span>' + escapeHtml(i) + "</li>";
        })
        .join("")
    );

    $("#ts-bring-list").html(
      dest.bring
        .map(function (b) {
          return '<li><span class="icon-compass text-primary me-2"></span>' + escapeHtml(b) + "</li>";
        })
        .join("")
    );

    // Gallery
    $("#ts-gallery-grid").html(
      dest.gallery
        .map(function (img, idx) {
          return (
            '<div class="col-4 mb-3">' +
              '<a href="' + escapeHtml(img) + '" data-fancybox="trip-gallery" data-caption="' + escapeHtml(dest.title) + ' — Photo ' + (idx + 1) + '" class="tp-gallery-thumb">' +
                '<img src="' + escapeHtml(img) + '" alt="' + escapeHtml(dest.title) + ' gallery ' + (idx + 1) + '" class="img-fluid">' +
              '</a>' +
            '</div>'
          );
        })
        .join("")
    );

    // Sticky Booking & Trip Customizer Sidebar
    $("#ts-sidebar-rate").text(formatMoney(dest.price));
    $("#ts-date-input").val(selectedDate);
    $("#ts-travelers-input").val(travelers);
    $("#ts-tier-select").val(selectedTier);
    $("#js-single-save-btn").data("trip-id", dest.id);

    function recalculateSidebar() {
      var count = Number($("#ts-travelers-input").val()) || 1;
      var tier = $("#ts-tier-select").val() || "standard";
      var mult = getTierMultiplier(tier);
      var perPerson = Math.round(dest.price * mult);
      var baseTotal = perPerson * count;
      var transfers = $("#ts-addon-transfers").is(":checked") ? 1800 * count : 0;
      var photoGuide = $("#ts-addon-photo").is(":checked") ? 3500 : 0;
      var grandTotal = baseTotal + transfers + photoGuide;

      $("#ts-calc-base-label").text(formatMoney(perPerson) + " × " + count + (count === 1 ? " traveler" : " travelers"));
      $("#ts-calc-base-val").text(formatMoney(baseTotal));

      if (transfers > 0) {
        $("#ts-calc-transfers-row").show();
        $("#ts-calc-transfers-val").text(formatMoney(transfers));
      } else {
        $("#ts-calc-transfers-row").hide();
      }

      if (photoGuide > 0) {
        $("#ts-calc-photo-row").show();
        $("#ts-calc-photo-val").text(formatMoney(photoGuide));
      } else {
        $("#ts-calc-photo-row").hide();
      }

      $("#ts-calc-total").text(formatMoney(grandTotal));

      // Update contact link
      var dVal = $("#ts-date-input").val() || "";
      var contactHref =
        "contact.html?trip=" + encodeURIComponent(dest.id) +
        "&travelers=" + encodeURIComponent(count) +
        "&tier=" + encodeURIComponent(tier) +
        (dVal ? "&date=" + encodeURIComponent(dVal) : "");
      $("#ts-inquire-link").attr("href", contactHref);
    }

    $("#ts-travelers-minus").on("click", function () {
      var cur = Number($("#ts-travelers-input").val()) || 1;
      if (cur > 1) {
        $("#ts-travelers-input").val(cur - 1);
        recalculateSidebar();
      }
    });

    $("#ts-travelers-plus").on("click", function () {
      var cur = Number($("#ts-travelers-input").val()) || 1;
      if (cur < 12) {
        $("#ts-travelers-input").val(cur + 1);
        recalculateSidebar();
      }
    });

    $("#ts-tier-select, #ts-date-input, #ts-addon-transfers, #ts-addon-photo").on("change changeDate", recalculateSidebar);

    $("#js-single-save-btn").on("click", function () {
      if (isTripSaved(dest.id)) {
        toggleTripInPlan(dest.id);
      } else {
        toggleTripInPlan(dest.id, {
          travelers: Number($("#ts-travelers-input").val()) || 2,
          date: $("#ts-date-input").val() || "",
          tier: $("#ts-tier-select").val() || "standard"
        });
      }
    });

    $("#ts-booking-form").on("submit", function (e) {
      e.preventDefault();
      var dateVal = ($("#ts-date-input").val() || "").trim();
      var count = Number($("#ts-travelers-input").val()) || 2;
      var tier = $("#ts-tier-select").val() || "standard";

      if (!dateVal) {
        showToast("Please choose a preferred departure date first.", "error");
        $("#ts-date-input").focus();
        return;
      }

      toggleTripInPlan(dest.id, {
        travelers: count,
        date: dateVal,
        tier: tier
      });

      var totalText = $("#ts-calc-total").text();
      $("#ts-booking-feedback")
        .html(
          '<div class="alert alert-success mt-3 mb-0" role="alert">' +
            '<strong>Itinerary Reserved in Your Plan!</strong><br>' +
            '<span class="small">' + escapeHtml(dest.title) + ' for ' + count + ' traveler(s) starting <strong>' + escapeHtml(dateVal) + '</strong> (' + escapeHtml(getTierLabel(tier)) + ') — Est. <strong>' + escapeHtml(totalText) + '</strong>.</span>' +
            '<div class="mt-2"><a href="contact.html?trip=' + encodeURIComponent(dest.id) + '&date=' + encodeURIComponent(dateVal) + '&travelers=' + count + '&tier=' + encodeURIComponent(tier) + '" class="btn btn-sm btn-success text-white">Finalize with a Specialist</a></div>' +
          '</div>'
        )
        .show();
    });

    recalculateSidebar();
    updatePlanUI();

    // Related Destinations (exclude current)
    var related = DATA.destinations
      .filter(function (d) {
        return d.id !== dest.id;
      })
      .slice(0, 3);
    $("#ts-related-grid").html(
      related
        .map(function (d) {
          return buildDestinationCardHtml(d);
        })
        .join("")
    );
  }

  /* -----------------------------------------------------------
   * Blog Listing & Single Article Pages
   * --------------------------------------------------------- */
  function buildBlogCardHtml(post) {
    var href = "single.html?post=" + encodeURIComponent(post.id);
    return (
      '<div class="col-lg-4 col-md-6 mb-4">' +
        '<article class="post-entry-1 h-100 tp-blog-card">' +
          '<a href="' + href + '" class="tp-blog-thumb">' +
            '<img src="' + escapeHtml(post.image) + '" alt="' + escapeHtml(post.title) + '" class="img-fluid">' +
          '</a>' +
          '<div class="post-entry-1-contents">' +
            '<span class="tp-blog-cat">' + escapeHtml(post.category) + ' &bull; ' + escapeHtml(post.readTime) + '</span>' +
            '<h2><a href="' + href + '">' + escapeHtml(post.title) + '</a></h2>' +
            '<span class="meta d-inline-block mb-3">' + escapeHtml(post.date) + ' <span class="mx-2">by</span> <a href="about.html#team">' + escapeHtml(post.author) + '</a></span>' +
            '<p>' + escapeHtml(post.excerpt) + '</p>' +
          '</div>' +
        '</article>' +
      '</div>'
    );
  }

  function initBlogPage() {
    var $grid = $("#blog-posts-grid");
    if (!$grid.length) return;

    var params = getParams();
    var state = {
      q: params.q || "",
      category: params.category || "all",
      page: Number(params.page) || 1,
      perPage: 3
    };

    var categories = ["all"];
    DATA.blogPosts.forEach(function (p) {
      if (categories.indexOf(p.category) === -1) categories.push(p.category);
    });

    $("#blog-search").val(state.q);
    var $pills = $("#blog-category-pills");
    $pills.html(
      categories
        .map(function (cat) {
          var label = cat === "all" ? "All Stories" : cat;
          var active = state.category === cat ? " active" : "";
          return '<button type="button" class="tp-filter-pill' + active + '" data-category="' + escapeHtml(cat) + '">' + escapeHtml(label) + "</button>";
        })
        .join("")
    );

    function renderBlog() {
      var qLower = (state.q || "").trim().toLowerCase();
      var filtered = DATA.blogPosts.filter(function (p) {
        if (state.category !== "all" && p.category !== state.category) return false;
        if (qLower) {
          var hay = (p.title + " " + p.excerpt + " " + p.category + " " + p.author).toLowerCase();
          if (hay.indexOf(qLower) === -1) return false;
        }
        return true;
      });

      var totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
      if (state.page > totalPages) state.page = totalPages;
      if (state.page < 1) state.page = 1;

      var start = (state.page - 1) * state.perPage;
      var pageItems = filtered.slice(start, start + state.perPage);

      if (pageItems.length === 0) {
        $grid.html(
          '<div class="col-12 text-center py-5">' +
            '<h4>No stories found</h4>' +
            '<p class="text-muted mb-3">Try another category or clear your search.</p>' +
            '<button type="button" class="btn btn-primary text-white" id="blog-reset-btn">Show All Stories</button>' +
          '</div>'
        );
        $("#blog-pagination").html("");
        return;
      }

      $grid.html(pageItems.map(buildBlogCardHtml).join(""));

      // Pagination
      var pagHtml = "";
      for (var i = 1; i <= totalPages; i++) {
        if (i === state.page) {
          pagHtml += '<span class="tp-page-btn active">' + i + "</span>";
        } else {
          pagHtml += '<button type="button" class="tp-page-btn js-blog-page" data-page="' + i + '">' + i + "</button>";
        }
      }
      $("#blog-pagination").html(pagHtml);
    }

    $("#blog-search").on("input", function () {
      state.q = $(this).val();
      state.page = 1;
      renderBlog();
    });

    $pills.on("click", ".tp-filter-pill", function () {
      $pills.find(".tp-filter-pill").removeClass("active");
      $(this).addClass("active");
      state.category = $(this).data("category");
      state.page = 1;
      renderBlog();
    });

    $("#blog-pagination").on("click", ".js-blog-page", function () {
      state.page = Number($(this).data("page"));
      renderBlog();
      $("html, body").animate({ scrollTop: $grid.offset().top - 110 }, 300);
    });

    $grid.on("click", "#blog-reset-btn", function () {
      state.q = "";
      state.category = "all";
      state.page = 1;
      $("#blog-search").val("");
      $pills.find(".tp-filter-pill").removeClass("active").first().addClass("active");
      renderBlog();
    });

    renderBlog();
  }

  function loadCommentsForPost(postId) {
    try {
      var raw = localStorage.getItem(COMMENTS_KEY);
      var all = raw ? JSON.parse(raw) : {};
      if (Array.isArray(all[postId])) return all[postId];
    } catch (e) {
      // ignore
    }
    return [
      {
        name: "Vikramaditya Das",
        avatar: "images/person_1.jpg",
        date: "October 16, 2026 at 10:15am",
        message: "This breakdown saved me from overpacking for Dzukou Valley. The tip on sticking to quick-dry layers for Naga hill mist is spot on."
      },
      {
        name: "Ananya Sen",
        avatar: "images/person_4.jpg",
        date: "October 18, 2026 at 4:40pm",
        message: "Booked our autumn Northeast route after reading this — sunrise above the cloud inversion was unforgettable."
      }
    ];
  }

  function saveCommentsForPost(postId, comments) {
    try {
      var raw = localStorage.getItem(COMMENTS_KEY);
      var all = raw ? JSON.parse(raw) : {};
      all[postId] = comments;
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(all));
    } catch (e) {
      // ignore
    }
  }

  function initSinglePostPage() {
    var $app = $("#single-post-app");
    if (!$app.length) return;

    var params = getParams();
    var post = DATA.getBlogPostById(params.post);
    document.title = post.title + " — Trips Journal";

    $("#sp-hero").css("background-image", "url('" + post.image + "')");
    $("#sp-meta").html(escapeHtml(post.date) + ' <span class="mx-2 text-primary">&bullet;</span> by ' + escapeHtml(post.author) + ' <span class="mx-2 text-primary">&bullet;</span> ' + escapeHtml(post.readTime));
    $("#sp-title").text(post.title);

    var bodyHtml =
      '<div class="mb-4"><img src="' + escapeHtml(post.image) + '" alt="' + escapeHtml(post.title) + '" class="img-fluid rounded"></div>' +
      '<p class="lead">' + escapeHtml(post.lead) + "</p>" +
      "<p>" + escapeHtml(post.paragraphs[0]) + "</p>" +
      '<blockquote><p>"' + escapeHtml(post.excerpt) + '"</p></blockquote>' +
      post.paragraphs
        .slice(1)
        .map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        })
        .join("");
    $("#sp-article-body").html(bodyHtml);

    $("#sp-tags").html(
      'Category: <a href="blog.html?category=' + encodeURIComponent(post.category) + '">' + escapeHtml(post.category) + "</a> &nbsp;&bull;&nbsp; Tags: " +
      post.tags
        .map(function (t) {
          return '<a href="blog.html?q=' + encodeURIComponent(t.replace("#", "")) + '">' + escapeHtml(t) + "</a>";
        })
        .join(", ")
    );

    // Author sidebar
    $("#sp-author-img").attr("src", post.authorImg).attr("alt", post.author);
    $("#sp-author-name").text(post.author + " — " + post.authorRole);

    // Categories count sidebar
    var counts = {};
    DATA.blogPosts.forEach(function (p) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    $("#sp-categories-list").html(
      Object.keys(counts)
        .map(function (cat) {
          return '<li><a href="blog.html?category=' + encodeURIComponent(cat) + '">' + escapeHtml(cat) + " <span>(" + counts[cat] + ")</span></a></li>";
        })
        .join("")
    );

    // Sidebar search
    $("#sp-sidebar-search-form").on("submit", function (e) {
      e.preventDefault();
      var q = ($("#sp-sidebar-search-input").val() || "").trim();
      window.location.href = "blog.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });

    function getInitials(name) {
      var parts = (name || "T").trim().split(/\s+/);
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }

    // Comments
    function renderComments() {
      var comments = loadCommentsForPost(post.id);
      $("#sp-comments-count").text(comments.length + (comments.length === 1 ? " Comment" : " Comments"));
      $("#sp-comments-list").html(
        comments
          .map(function (c) {
            var avatarHtml = c.avatar
              ? '<img src="' + escapeHtml(c.avatar) + '" alt="' + escapeHtml(c.name) + '">'
              : '<span class="tp-comment-initials" aria-hidden="true">' + escapeHtml(getInitials(c.name)) + "</span>";
            return (
              '<li class="comment">' +
                '<div class="vcard bio">' + avatarHtml + "</div>" +
                '<div class="comment-body">' +
                  "<h3>" + escapeHtml(c.name) + "</h3>" +
                  '<div class="meta">' + escapeHtml(c.date) + "</div>" +
                  "<p>" + escapeHtml(c.message) + "</p>" +
                  '<p><button type="button" class="reply border-0 js-reply-btn" data-author="' + escapeHtml(c.name) + '">Reply</button></p>' +
                "</div>" +
              "</li>"
            );
          })
          .join("")
      );
    }

    $("#sp-comments-list").on("click", ".js-reply-btn", function () {
      var author = $(this).data("author");
      var $msg = $("#message");
      $msg.val("@" + author + " " + $msg.val()).focus();
      $("html, body").animate({ scrollTop: $("#sp-comment-form").offset().top - 110 }, 300);
    });

    $("#sp-comment-form").on("submit", function (e) {
      e.preventDefault();
      var name = ($("#name").val() || "").trim();
      var email = ($("#email").val() || "").trim();
      var message = ($("#message").val() || "").trim();
      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and comment.", "error");
        return;
      }
      var comments = loadCommentsForPost(post.id);
      comments.push({
        name: name,
        avatar: "",
        date: "Just now",
        message: message
      });
      saveCommentsForPost(post.id, comments);
      renderComments();
      this.reset();
      showToast("Your comment has been posted!");
    });

    renderComments();
  }

  /* -----------------------------------------------------------
   * Contact / Inquiry Page
   * --------------------------------------------------------- */
  function initContactPage() {
    var $form = $("#contact-inquiry-form");
    if (!$form.length) return;

    var params = getParams();
    var $tripSelect = $("#contact-trip-select");
    if ($tripSelect.length) {
      var opts = '<option value="">General Inquiry / Custom Northeast India Trip</option>';
      DATA.destinations.forEach(function (d) {
        opts += '<option value="' + escapeHtml(d.id) + '">' + escapeHtml(d.title) + " (" + escapeHtml(d.durationLabel) + " — " + formatMoney(d.price) + ")</option>";
      });
      $tripSelect.html(opts);
    }

    if (params.trip) {
      $tripSelect.val(params.trip);
      var dest = DATA.getDestinationById(params.trip);
      var msgParts = ["Hi Trips team, I'd love to plan \"" + dest.title + "\"."];
      if (params.date) msgParts.push("Preferred departure: " + params.date + ".");
      if (params.travelers) msgParts.push("Travelers: " + params.travelers + ".");
      if (params.tier) msgParts.push("Comfort tier: " + getTierLabel(params.tier) + ".");
      $("#contact-message").val(msgParts.join(" "));
    } else if (params.from === "plan") {
      var plan = loadPlan();
      if (plan.length > 0) {
        $tripSelect.val(plan[0].id);
        var summary = plan
          .map(function (entry) {
            var d = DATA.getDestinationById(entry.id);
            return "- " + d.title + " (" + (entry.travelers || 2) + " travelers, " + getTierLabel(entry.tier) + (entry.date ? ", " + entry.date : "") + ")";
          })
          .join("\n");
        $("#contact-message").val("Hi Trips team, please help me finalize my saved trip plan:\n" + summary);
      }
    }

    $form.on("submit", function (e) {
      e.preventDefault();
      var first = ($("#contact-first").val() || "").trim();
      var last = ($("#contact-last").val() || "").trim();
      var email = ($("#contact-email").val() || "").trim();
      var msg = ($("#contact-message").val() || "").trim();

      if (!first || !last || !email || email.indexOf("@") === -1 || !msg) {
        showToast("Please complete your name, valid email, and message.", "error");
        return;
      }

      $("#contact-form-feedback").html(
        '<div class="alert alert-success p-4 mt-3" role="alert">' +
          '<h5 class="alert-heading mb-2">Inquiry Received, ' + escapeHtml(first) + '!</h5>' +
          '<p class="mb-0">Our travel specialists have received your trip request and will reply to <strong>' + escapeHtml(email) + '</strong> within 24 hours with a tailored day-by-day proposal.</p>' +
        '</div>'
      ).show();
      showToast("Inquiry sent successfully!");
      this.reset();
    });
  }

  /* -----------------------------------------------------------
   * Global Navigation, Footer & Event Bindings
   * --------------------------------------------------------- */
  function bindGlobalInteractions() {
    // Open / Close Trip Plan Drawer
    $(document).on("click", ".js-open-plan-drawer", function (e) {
      e.preventDefault();
      // Close mobile menu if open
      $("body").removeClass("offcanvas-menu");
      openDrawer();
    });

    $(document).on("click", "#tp-close-drawer, #tp-plan-backdrop", function () {
      closeDrawer();
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape") {
        closeDrawer();
        $("body").removeClass("offcanvas-menu");
      }
    });

    // Close mobile menu when clicking a nav link inside it
    $(document).on("click", ".site-mobile-menu a.nav-link", function () {
      $("body").removeClass("offcanvas-menu");
    });

    // Bookmark toggle on cards
    $(document).on("click", ".js-bookmark-trip", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var id = $(this).data("trip-id");
      toggleTripInPlan(id);
    });

    // Remove item inside drawer
    $(document).on("click", ".js-remove-plan-item", function (e) {
      e.preventDefault();
      var id = $(this).data("trip-id");
      removeTripFromPlan(id);
      showToast("Trip removed from your plan");
    });

    // Clear plan inside drawer
    $(document).on("click", ".js-clear-plan", function () {
      savePlan([]);
      showToast("Cleared saved trip plan");
    });

    // Footer Newsletter subscription
    $(document).on("submit", ".js-newsletter-form", function (e) {
      e.preventDefault();
      var $input = $(this).find('input[type="email"], input[type="text"]');
      var email = ($input.val() || "").trim();
      if (!email || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        showToast("Please enter a valid email address.", "error");
        $input.focus();
        return;
      }
      $input.val("");
      showToast("Subscribed! Weekly trail & destination notes are on the way.");
    });

    // Footer Legal Modal triggers
    $(document).on("click", ".js-open-legal", function (e) {
      e.preventDefault();
      var kind = $(this).data("legal");
      if (kind === "terms") {
        $("#tp-legal-title").text("Terms of Service");
        $("#tp-legal-body").html(
          "<p><strong>1. Trip Planning & Reservations:</strong> All itineraries, price estimates, and custom dates displayed in Trips Planner are flexible proposals tailored to your group size and travel window.</p>" +
          "<p><strong>2. Flexible Cancellations:</strong> Confirmed departures may be rescheduled free of charge up to 30 days prior to departure.</p>" +
          "<p class=\"mb-0\"><strong>3. Travel Preparedness:</strong> Travelers are encouraged to review difficulty ratings and recommended packing lists on each destination page before booking.</p>"
        );
      } else {
        $("#tp-legal-title").text("Privacy Policy");
        $("#tp-legal-body").html(
          "<p><strong>1. Local Storage:</strong> Your saved trip shortlist and blog comments are stored locally in your browser so your trip plan persists as you browse destinations.</p>" +
          "<p><strong>2. Inquiry Details:</strong> Information submitted through the Contact or Newsletter forms is used solely to prepare your requested itinerary or send travel dispatches.</p>" +
          "<p class=\"mb-0\"><strong>3. Zero Third-Party Selling:</strong> We never sell or share traveler contact details with outside marketers.</p>"
        );
      }
      var modalEl = document.getElementById("tp-legal-modal");
      if (modalEl && window.bootstrap && window.bootstrap.Modal) {
        window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    });
  }

  $(function () {
    injectGlobalDrawerAndModals();
    bindGlobalInteractions();
    initHomePage();
    initTripsCatalogPage();
    initTripSinglePage();
    initBlogPage();
    initSinglePostPage();
    initContactPage();
    updatePlanUI();
  });
})(jQuery);
