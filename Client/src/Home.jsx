import { useEffect, useRef, useState } from "react";
import logo from "./assets/logo.png";
import events25_1 from "./assets/et-25-1.jpg";
import events25_2 from "./assets/et-25-2.jpg";
import events25_3 from "./assets/et-25-3.jpg";
import directorImg from "./assets/rachna.png";
import DDBTA from "./assets/sponsors/DDBTA.png";
import FSNL from "./assets/sponsors/FSNL.jpeg";
import SFLWF from "./assets/sponsors/SFLWF.jpeg";
import CSTA from "./assets/sponsors/CSTA.jpeg"
import konoke from "./assets/sponsors/konoke.png";
import Dargan from "./assets/Dragan.jpeg"


const NAV_SECTIONS = [
  { id: "championship-hero", label: "Overview" },

  {
    label: "About Us",
    children: [
      { id: "about-championship", label: "About The Championship" },
      { id: "kizuna", label: "Kizuna" },
      { id: "core-values", label: "Core Values" },
    ],
  },

  {
    label: "Tournament",
    children: [
      { id: "tournament-details", label: "tournament-details" },
      { id: "tournament-categories", label: "tournament-categories" },
      { id: "schedule", label: "Schedule" },
      { id: "special-attraction", label: "Special Attraction" },

    ],
  },

 

  { id: "Events", label: "Events" },

  { id: "sponsors", label: "Sponsors" },
];


/* ============================================================
   TOURNAMENT CATEGORIES DATA
   ============================================================ */
const JUNIOR_CATEGORIES = [
  { age: "8",  nickname: "Tiny Todd's",       discipline: "Boys & Girls", extra: "Red Ball" },
  { age: "10", nickname: "Next Generation",   discipline: "Boys & Girls", extra: "Orange Ball" },
  { age: "12", nickname: "Green Arrows",      discipline: "Boys & Girls", extra: "Green Ball" },
  { age: "14", nickname: "Junior Performance", discipline: "Boys & Girls", extra: "Yellow Ball" },
  { age: "18", nickname: "Challengers",       discipline: "Boys & Girls", extra: "Yellow Ball" },
];

const SENIOR_CATEGORIES = [
  { title: "Men's Singles",      icon: "person",          type: "Singles" },
  { title: "Women's Singles",    icon: "person",          type: "Singles" },
  { title: "40+ Doubles Open",   icon: "group",           type: "Doubles", age: "40+" },
  { title: "55+ Doubles Open",   icon: "group",           type: "Doubles", age: "55+" },
];
const BALL_COLORS = {
  "Red Ball":    { bg: "bg-red-50",    border: "border-red-300",    text: "text-red-600" },
  "Orange Ball": { bg: "bg-orange-50", border: "border-orange-300", text: "text-orange-600" },
  "Green Ball":  { bg: "bg-green-50",  border: "border-green-300",  text: "text-green-600" },
  "Yellow Ball": { bg: "bg-yellow-50", border: "border-yellow-300", text: "text-yellow-700" },
};


/* ============================================================
   TOURNAMENT EXPERIENCE – TAKEAWAYS DATA
   ============================================================ */
const IconTennisBall = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M5.6 5.6c2.8 2.8 2.8 10 0 12.8" />
    <path d="M18.4 5.6c-2.8 2.8-2.8 10 0 12.8" />
  </svg>
);

const IconVipStar = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.8 6.4 19.7l1.1-6.2L3 9.1l6.2-.9L12 2.5z" />
  </svg>
);

const IconCalendar = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const IconTshirt = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 3.5L12 6l3.5-2.5 4.5 2.8-1.8 4-2.2-.9v10.1H8v-10.1l-2.2.9-1.8-4 4.5-2.8z" />
  </svg>
);

const IconGift = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="10" width="16" height="10.5" rx="2" />
    <path d="M3 7h18v3H3zM12 7v13.5" />
    <path d="M12 7c-1.5-2.2-4-2.5-4.5-.5S9 7 12 7zM12 7c1.5-2.2 4-2.5 4.5-.5S15 7 12 7z" />
  </svg>
);

const IconCertificate = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="4" width="17" height="12" rx="2" />
    <path d="M7.5 8h9M7.5 11.5h5.5" />
    <circle cx="16.5" cy="17.5" r="2.5" />
    <path d="M15.2 19.6l-.7 2.2 2-1 2 1-.7-2.2" />
  </svg>
);

const IconHospitality = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16a8 8 0 01-16 0z" />
    <path d="M8 19h8M12 20v1.5" />
    <path d="M9 8c0-1.5 1-2.5 1-4M12 8c0-1.5 1-2.5 1-4M15 8c0-1.5 1-2.5 1-4" />
  </svg>
);

const IconTrophyCustom = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 4h10v5.5a5 5 0 01-10 0V4z" />
    <path d="M7 6H4.5a2.5 2.5 0 005 1.2M17 6h2.5a2.5 2.5 0 01-5 1.2" />
    <path d="M12 14.5v3.5M8.5 20.5h7M10 20.5a2 2 0 014 0" />
  </svg>
);

const IconRupeeCash = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="6" width="18" height="12" rx="2.5" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M7 9.5v5M17 9.5v5" />
  </svg>
);

/* ============================================================
   DATA
   ============================================================ */
const EXPERIENCE_TAKEAWAYS = [
  {
    Icon: IconTshirt,
    title: "Official Tournament T-shirt",
    text: "A specially designed tournament T-shirt for every registered participant.",
  },
  {
    Icon: IconGift,
    title: "Participant Gifts",
    text: "Special tournament gifts for all registered players as a memory of their participation.",
  },
  {
    Icon: IconCertificate,
    title: "Certificates for All",
    text: "Every participant will receive a certificate recognising their involvement.",
  },
  {
    Icon: IconHospitality,
    title: "Player Hospitality",
    text: "Snacks and lunch will be provided to participating players during the tournament.",
  },
  {
    Icon: IconTrophyCustom,
    title: "Trophies & Medals",
    text: "Recognition and awards for outstanding performances across tournament categories.",
  },
  {
    Icon: IconRupeeCash,
    title: "Exciting Cash Prizes",
    text: "Cash prizes worth up to",
    highlight: "₹2,00,000",
    highlightSuffix: "across the championship.",
    featured: true,
  },
];

/* ============================================================
   COLOR ACCENTS
   ============================================================ */
const CARD_ACCENTS = [
  {
    bar: "from-blue-500 via-sky-400 to-cyan-400",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    iconShadow: "shadow-[0_8px_20px_-6px_rgba(59,130,246,0.75)]",
    cardBg: "bg-gradient-to-br from-blue-50 via-white to-white",
    border: "border-blue-200",
    hover: "hover:border-blue-400 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.5)]",
  },
  {
    bar: "from-rose-500 via-pink-400 to-fuchsia-400",
    iconBg: "bg-gradient-to-br from-rose-500 to-pink-500",
    iconShadow: "shadow-[0_8px_20px_-6px_rgba(244,63,94,0.75)]",
    cardBg: "bg-gradient-to-br from-rose-50 via-white to-white",
    border: "border-rose-200",
    hover: "hover:border-rose-400 hover:shadow-[0_12px_32px_-12px_rgba(244,63,94,0.5)]",
  },
  {
    bar: "from-amber-500 via-orange-400 to-yellow-400",
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-500",
    iconShadow: "shadow-[0_8px_20px_-6px_rgba(245,158,11,0.75)]",
    cardBg: "bg-gradient-to-br from-amber-50 via-white to-white",
    border: "border-amber-200",
    hover: "hover:border-amber-400 hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.5)]",
  },
  {
    bar: "from-emerald-500 via-green-400 to-teal-400",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
    iconShadow: "shadow-[0_8px_20px_-6px_rgba(16,185,129,0.75)]",
    cardBg: "bg-gradient-to-br from-emerald-50 via-white to-white",
    border: "border-emerald-200",
    hover: "hover:border-emerald-400 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.5)]",
  },
  {
    bar: "from-violet-500 via-purple-500 to-fuchsia-500",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    iconShadow: "shadow-[0_8px_20px_-6px_rgba(139,92,246,0.75)]",
    cardBg: "bg-gradient-to-br from-violet-50 via-white to-white",
    border: "border-violet-200",
    hover: "hover:border-violet-400 hover:shadow-[0_12px_32px_-12px_rgba(139,92,246,0.5)]",
  },
];

/* ============================================================
   ANIMATION STYLES — stronger / darker highlight
   ============================================================ */
const FEATURED_ANIMATIONS = `
  @keyframes featured-float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  @keyframes featured-glow {
    0%, 100% {
      box-shadow:
        0 14px 36px -10px rgba(180,130,0,0.75),
        0 0 0 0 rgba(212,175,55,0.65);
    }
    50% {
      box-shadow:
        0 26px 60px -10px rgba(180,130,0,1),
        0 0 0 14px rgba(212,175,55,0);
    }
  }
  @keyframes featured-icon-pulse {
    0%, 100% { transform: scale(1); filter: brightness(1); }
    50% { transform: scale(1.16); filter: brightness(1.2); }
  }
  @keyframes featured-shimmer {
    0%   { transform: translateX(-120%) skewX(-15deg); }
    60%  { transform: translateX(320%)  skewX(-15deg); }
    100% { transform: translateX(320%)  skewX(-15deg); }
  }
  @keyframes featured-ring-pulse {
    0%, 100% { opacity: 0.9; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(1.03); }
  }

  .featured-card {
    animation:
      featured-float 3.6s ease-in-out infinite,
      featured-glow  2.2s ease-in-out infinite;
    will-change: transform, box-shadow;
  }
  .featured-ring {
    animation: featured-ring-pulse 2.2s ease-in-out infinite;
  }
  .featured-icon {
    animation: featured-icon-pulse 1.6s ease-in-out infinite;
    will-change: transform;
  }
  .featured-shimmer {
    animation: featured-shimmer 2.4s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .featured-card,
    .featured-icon,
    .featured-shimmer,
    .featured-ring {
      animation: none !important;
    }
  }
`;




export default function Home() {
  const [activeSection, setActiveSection] = useState(NAV_SECTIONS[0].id);
  const clickLockRef = useRef(false);
  const clickTimeoutRef = useRef(null);
  

  // Scroll-spy: whichever section is in view -> its nav link turns gold,
  // all other links go back to the default light-on-primary-container (white).
  useEffect(() => {
    const header = document.querySelector("header");
    const getOffset = () => (header ? header.offsetHeight : 0) + 8;

    const getActiveId = () => {
      const offset = getOffset();
      let current = NAV_SECTIONS[0].id;
      let bestTop = -Infinity;

      for (const { id } of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;

        // section must have reached/passed the header offset;
        // pick the one whose top is closest to the offset (largest top <= offset)
        if (top - offset <= 2 && top > bestTop) {
          bestTop = top;
          current = id;
        }
      }

      // bottom of page => force last existing section active
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        const existing = NAV_SECTIONS.filter((s) => document.getElementById(s.id));
        if (existing.length) current = existing[existing.length - 1].id;
      }

      return current;
    };

    let raf = 0;
    const onScroll = () => {
      if (clickLockRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setActiveSection(getActiveId()));
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (NAV_SECTIONS.some((s) => s.id === hash)) {
        setActiveSection(hash);
      }
    };

    setActiveSection(getActiveId());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(clickTimeoutRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);

    // Lock scroll-spy briefly so smooth scroll doesn't make other links glow mid-scroll
    clickLockRef.current = true;
    clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      clickLockRef.current = false;
    }, 700);

    const el = document.getElementById(id);
    if (!el) return;

    const header = document.querySelector("header");
    const offset = (header ? header.offsetHeight : 0) + 8;
    const targetTop = el.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top: targetTop, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const navLinkClass = (id) =>
    "transition-colors duration-state-change ease-state-change " +
    (activeSection === id
      ? "text-gold"
      : "text-light-on-primary-container hover:text-light-on-primary");

  useEffect(() => {
    const ac = new AbortController();

    // Search toggle
    const searchToggle = document.getElementById("search-toggle");
    const searchClose = document.getElementById("search-close");
    const searchBar = document.getElementById("header-search-bar");
    const searchInput = document.getElementById("global-search-input");

    if (searchToggle && searchBar) {
      searchToggle.addEventListener(
        "click",
        () => {
          const isHidden = searchBar.hasAttribute("hidden");
          if (isHidden) {
            searchBar.removeAttribute("hidden");
            searchToggle.setAttribute("aria-expanded", "true");
            if (searchInput) searchInput.focus();
          } else {
            searchBar.setAttribute("hidden", "");
            searchToggle.setAttribute("aria-expanded", "false");
          }
        },
        { signal: ac.signal }
      );
    }
    if (searchClose && searchBar) {
      searchClose.addEventListener(
        "click",
        () => {
          searchBar.setAttribute("hidden", "");
          if (searchToggle) searchToggle.setAttribute("aria-expanded", "false");
        },
        { signal: ac.signal }
      );
    }

    // Language switcher
    const langBtns = document.querySelectorAll(".lang-btn");
    langBtns.forEach((btn) => {
      btn.addEventListener(
        "click",
        () => {
          langBtns.forEach((b) => {
            b.classList.remove("bg-gold", "text-light-primary");
            b.classList.add("text-light-on-primary-container");
          });
          btn.classList.add("bg-gold", "text-light-primary");
          btn.classList.remove("text-light-on-primary-container");
        },
        { signal: ac.signal }
      );
    });

    // Schedule day tabs
    const dayTabs = document.querySelectorAll(".day-tab");
    const dayPanels = document.querySelectorAll(".day-panel");
    dayTabs.forEach((tab) => {
      tab.addEventListener(
        "click",
        () => {
          const target = tab.getAttribute("data-day-tab");
          dayTabs.forEach((t) => {
            t.setAttribute("aria-selected", "false");
            t.classList.remove("bg-light-primary-container", "text-gold");
            t.classList.add(
              "bg-light-surface-container-low",
              "text-light-on-surface-variant"
            );
          });
          tab.setAttribute("aria-selected", "true");
          tab.classList.add("bg-light-primary-container", "text-gold");
          tab.classList.remove(
            "bg-light-surface-container-low",
            "text-light-on-surface-variant"
          );

          dayPanels.forEach((panel) => {
            if (panel.getAttribute("data-day-panel") === target) {
              panel.removeAttribute("hidden");
            } else {
              panel.setAttribute("hidden", "");
            }
          });
        },
        { signal: ac.signal }
      );
    });

    // Academy registration form
    const academyForm = document.getElementById("academy-form");
    const academyStatus = document.getElementById("academy-status");
    if (academyForm && academyStatus) {
      academyForm.addEventListener(
        "submit",
        (e) => {
          e.preventDefault();
          academyStatus.removeAttribute("hidden");
        },
        { signal: ac.signal }
      );
    }

    return () => ac.abort();
  }, []);

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased">
      <div
        className={"min-h-[1024px] flex flex-col"}
        data-stitch-vh={"min-h-[1024px]===min-h-screen"}
      >
       
        <header className={"sticky top-0 z-30 bg-light-primary-container text-light-on-primary border-b border-gold/30"}>
          <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-lg"}>
                      <a href={"#championship-hero"} className={"flex items-center gap-gutter-sm shrink-0"}>
              <img
                src={logo}
                alt={"FSNL–KONOIKE Tennis Championship 2027 Logo"}
                className={"w-14 h-14 sm:w-20 sm:h-20 rounded-full object-contain shrink-0"}
              />
              <div className={"flex flex-col"}>
                <span
                  data-design-text-token={"title-lg"}
                  className={"font-headline text-title-md sm:text-title-lg tracking-wide text-light-on-primary leading-none"}
                >
                  FSNL–KONOIKE <span className="uppercase text-gold">SPORT</span> 
                </span>
             
              </div>
            </a>
<nav
  aria-label={"Championship sections"}
  className={"hidden lg:flex items-center gap-gutter-lg"}
>
  {/* Overview */}
  <a
    href="#championship-hero"
    data-nav-link="championship-hero"
    aria-current={activeSection === "championship-hero" ? "true" : undefined}
    onClick={(e) => handleNavClick(e, "championship-hero")}
    className={navLinkClass("championship-hero")}
  >
    <span className="font-label text-label-lg uppercase">
      Overview
    </span>
  </a>

  {/* About Us Dropdown */}
  <div className="relative group">
    <button
      type="button"
      className={navLinkClass("about-us")}
    >
      <span className="font-label text-label-lg uppercase flex items-center gap-2">
        About Us
        <svg
          className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m19 9-7 7-7-7"
          />
        </svg>
      </span>
    </button>

    <div className="absolute left-0 top-full pt-2 w-48 hidden group-hover:block group-focus-within:block z-50">
      <div className="bg-white border border-light-outline-variant rounded-md shadow-lg py-2">
        {[
          { id: "about-championship", label: "About The Championship" },
          { id: "kizuna", label: "Kizuna (絆)" },
          { id: "core-values", label: "Core Values" },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-nav-link={item.id}
            aria-current={activeSection === item.id ? "true" : undefined}
            onClick={(e) => handleNavClick(e, item.id)}
            className="block px-4 py-3 text-sm text-black font-medium uppercase hover:bg-gray-100 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  </div>

  {/* Tournament Dropdown */}
  <div className="relative group">
    <button
      type="button"
      className={navLinkClass("tournament")}
    >
      <span className="font-label text-label-lg uppercase flex items-center gap-2">
        Tournament
        <svg
          className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m19 9-7 7-7-7"
          />
        </svg>
      </span>
    </button>

    <div className="absolute left-0 top-full pt-2 w-52 hidden group-hover:block group-focus-within:block z-50">
      <div className="bg-white border border-light-outline-variant rounded-md shadow-lg py-2">

        {[
          { id: "tournament-details", label: "Details" },
          { id: "tournament-categories", label: "Categories" },
          { id: "schedule", label: "Schedule" },
          { id: "special-attraction", label: "Special Attraction" },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-nav-link={item.id}
            aria-current={activeSection === item.id ? "true" : undefined}
            onClick={(e) => handleNavClick(e, item.id)}
            className="block px-4 py-3 text-sm text-black font-medium uppercase hover:bg-gray-100 transition-colors"
          >
            {item.label}
          </a>
        ))}

      </div>
    </div>
  </div>

   {/* Sponsors */}
  <a
    href="#sponsors"
    data-nav-link="sponsors"
    aria-current={activeSection === "sponsors" ? "true" : undefined}
    onClick={(e) => handleNavClick(e, "sponsors")}
    className={navLinkClass("sponsors")}
  >
    <span className="font-label text-label-lg uppercase">
      Sponsors & Partners
    </span>
  </a>

  {/* Events */}
  <a
    href="#Events"
    data-nav-link="Events"
    aria-current={activeSection === "Events" ? "true" : undefined}
    onClick={(e) => handleNavClick(e, "Events")}
    className={navLinkClass("Events")}
  >
    <span className="font-label text-label-lg uppercase">
      Events
    </span>
  </a>
</nav>
            <div className={"flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0"}>
              {/* <button id={"search-toggle"} data-component-id={"button-icon"} data-component-type={"button"} data-component-variant={"icon"} type={"button"} aria-label={"Search Championship"} aria-expanded={"false"} aria-controls={"header-search-bar"} className={"inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-light-on-primary-container/30 bg-light-primary text-light-on-primary hover:border-gold transition-colors duration-state-change ease-state-change"}>
                <span className={"material-symbols-outlined text-title-md sm:text-title-lg"}>search</span>
              </button> */}

            <a
  href={"tel:9303537600"}
  data-component-id={"button-gold"}
  data-component-type={"button"}
  data-component-variant={"secondary"}
  className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-sm sm:px-gutter-md md:px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change shrink-0"}
>
  <span className={"material-symbols-outlined text-body-md"} aria-hidden={"true"}>
    call
  </span>

  <span data-design-text-token={"label-lg"} className={"font-label text-label-sm sm:text-label-lg uppercase"}>
    +91 9303537600
  </span>
</a>
            </div>
          </div>

          <div id={"header-search-bar"} hidden className={"border-t border-light-on-primary-container/20 bg-light-primary"}>
            <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center gap-gutter-md"}>
              <span className={"material-symbols-outlined text-gold text-title-lg"} aria-hidden={"true"}>
                search
              </span>
              <input
                type={"search"}
                id={"global-search-input"}
                placeholder={"Search championship details, Bhilai Tennis Complex, or core values..."}
                className={"w-full bg-transparent border-0 text-light-on-primary placeholder:text-light-on-primary-container font-body text-body-lg focus:ring-0"}
              />
              <button type={"button"} id={"search-close"} className={"text-light-on-primary-container hover:text-light-on-primary"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>
                  Close
                </span>
              </button>
            </div>
          </div>
        </header>

        <main className={"flex-1"}>
          {/* HERO: full screen height (minus topbar + header) so next section doesn't peek */}
     <section
  id={"championship-hero"}
  className={"relative bg-light-primary-container text-light-on-primary overflow-hidden scroll-mt-[96px] min-h-[calc(100vh-104px)] flex"}
>
  <div className={"w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch"}>

    {/* ---------- LEFT COLUMN ---------- */}
    <div className={"lg:col-span-6 px-gutter-md md:px-page-margin py-section lg:py-section-lg flex flex-col justify-center gap-gutter-lg relative z-10"}>

      {/* Badges */}
      <div className={"flex flex-wrap items-center gap-gutter-sm"}>
        <span
          data-component-id={"badge-gold"}
          data-component-type={"badge"}
          data-component-variant={"status"}
          role={"status"}
          className={"inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-gold text-light-primary"}
        >
          <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>
            13–17 Jan 2027
          </span>
        </span>
        <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-vibrant-blue"}>
          Bhilai Tennis Complex • Sector 5
        </span>
      </div>

      {/* Heading */}
      <h1
        data-design-text-token={"display-lg"}
        className={"font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"}
      >
        FSNL–KONOIKE Chhattisgarh State Championship Tennis Tournament 2027
      </h1>

      {/* Lead */}
      <p
        data-design-text-token={"body-lg"}
        className={"font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty"}
      >
        In association with the District Durg – Bhilai Tennis Association (DDBTA) and Serve For Life Welfare Foundation, Bhilai.
      </p>

      {/* ============================================================
          BUTTON GROUP — improved hierarchy & polish
          ============================================================ */}
      <div className={"flex flex-col gap-gutter-md pt-gutter-xs"}>

        {/* Primary pair: Singles (solid) + Doubles (outline) */}
        <div className={"flex flex-wrap items-stretch gap-gutter-sm"}>

          {/* --- Singles — primary CTA --- */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSe5Y0-MiuiZH6OKSYRF6PPgu_pnGuMgflAO5_wqATvo-yDwLw/viewform"
            data-component-id={"button-singles"}
            data-component-type={"button"}
            data-component-variant={"primary"}
            className={
              "group inline-flex items-center justify-center gap-gutter-sm " +
              "px-gutter-lg py-gutter-sm rounded-md " +
              "bg-gold text-light-primary " +
              "font-label text-label-lg uppercase tracking-wide " +
              "shadow-[0_8px_24px_-8px_rgba(212,175,55,0.6)] " +
              "hover:bg-gold-bright hover:shadow-[0_12px_32px_-8px_rgba(212,175,55,0.85)] " +
              "hover:-translate-y-0.5 " +
              "transition-all duration-300 ease-state-change"
            }
          >
            <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
              person
            </span>
            <span>Register for Singles</span>
            <span
              className={"material-symbols-outlined text-title-md opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300"}
              aria-hidden={"true"}
            >
              arrow_forward
            </span>
          </a>

          {/* --- Doubles — secondary CTA (outline) --- */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSeJsVC2eWi1m5EpGqHfylFbPsnsCdW-l-LAWjuETw7DwgkEMw/viewform"
            data-component-id={"button-doubles"}
            data-component-type={"button"}
            data-component-variant={"outline"}
            className={
              "group inline-flex items-center justify-center gap-gutter-sm " +
              "px-gutter-lg py-gutter-sm rounded-md " +
              "border-2 border-gold/70 text-gold " +
              "font-label text-label-lg uppercase tracking-wide " +
              "hover:border-gold hover:bg-gold hover:text-light-primary " +
              "hover:-translate-y-0.5 " +
              "transition-all duration-300 ease-state-change"
            }
          >
            <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
              group
            </span>
            <span>Register for Doubles</span>
            <span
              className={"material-symbols-outlined text-title-md opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300"}
              aria-hidden={"true"}
            >
              arrow_forward
            </span>
          </a>

        </div>

        {/* ============================================================
            Tertiary: Previous Event — polished ghost button
            ============================================================ */}
        <div className={"flex items-center gap-gutter-sm"}>
          <span className={"h-px flex-1 bg-light-on-primary-container/20"} aria-hidden={"true"} />

          <a
            href={"#Events"}
            data-component-id={"button-previous"}
            data-component-type={"button"}
            data-component-variant={"ghost"}
            className={
              "group inline-flex items-center justify-center gap-gutter-sm " +
              "px-gutter-lg py-gutter-xs rounded-md " +
              "border border-light-on-primary-container/30 " +
              "bg-light-on-primary-container/5 backdrop-blur-sm " +
              "text-light-on-primary/85 hover:text-gold " +
              "font-label text-label-md uppercase tracking-wide " +
              "hover:border-gold hover:bg-gold/10 " +
              "hover:-translate-y-0.5 " +
              "transition-all duration-300 ease-state-change"
            }
          >
            <span
              className={"material-symbols-outlined text-title-sm text-gold"}
              aria-hidden={"true"}
            >
              history
            </span>
            <span>Previous Event</span>
            <span
              className={"material-symbols-outlined text-body-md text-gold transition-transform duration-300 group-hover:translate-x-1"}
              aria-hidden={"true"}
            >
              arrow_forward
            </span>
          </a>

          <span className={"h-px flex-1 bg-light-on-primary-container/20"} aria-hidden={"true"} />
        </div>
        {/* ============================================================
            PREVIOUS EVENT END
            ============================================================ */}

      </div>
      {/* ============================================================
          BUTTON GROUP END
          ============================================================ */}

      {/* ============================================================
          T-SHIRT NOTICE — highlighted, naya add kiya hua
          ============================================================ */}
      <div
        role={"alert"}
        data-component-id={"tshirt-notice"}
        data-component-type={"notice"}
        data-component-variant={"highlight"}
        className={"relative mt-gutter-sm flex items-start gap-gutter-md p-gutter-md rounded-lg border-l-4 border-gold bg-light-primary/10 backdrop-blur-sm pl-gutter-md"}
      >
        {/* Icon */}
        <span
          className={"inline-flex items-center justify-center shrink-0 w-10 h-10 rounded-full bg-gold text-light-primary"}
          aria-hidden={"true"}
        >
          <span className={"material-symbols-outlined text-title-md"}>
            apparel
          </span>
        </span>

        {/* Text */}
        <div className={"flex flex-col gap-gutter-xs"}>
          <span
            data-design-text-token={"label-sm"}
            className={"font-label text-label-md font-bold uppercase text-red-600 tracking-widest"}
          >
            Important —
          </span>

          <p
            data-design-text-token={"body-md"}
            className={"font-body text-body-md text-light-on-primary leading-relaxed text-pretty"}
          >
            We will be placing the <strong className={"text-gold"}>T-shirt order by 5th January</strong>.
            Entries received before this date will be considered for ordering the respective
            T-shirt sizes as submitted in the registration form.
          </p>

          <p
            data-design-text-token={"body-sm"}
            className={"font-body text-body-sm text-light-on-primary-container leading-relaxed text-pretty"}
          >
            For entries received after the deadline, T-shirts will be provided based on the{" "}
            <strong className={"text-light-on-primary"}>available sizes ordered</strong>.
          </p>
        </div>
      </div>
      {/* ============================================================
          T-SHIRT NOTICE END
          ============================================================ */}

    </div>

    {/* ---------- RIGHT COLUMN — image (unchanged) ---------- */}
 <div
  className={
    "lg:col-span-6 relative self-center " +
    "h-52 sm:h-64 lg:h-[420px] xl:h-[480px] " +
    "max-w-[90%] mx-auto"
  }
>
  <img
    src={"/images/Monogram.png"}
    alt={"Championship outdoor royal blue tennis stadium court"}
    className={"w-full h-full object-cover rounded-xl"}
  />
 
</div>

  </div>
</section>

          <section className={"bg-light-surface-container-low border-b border-light-outline-variant py-gutter-xl"}>
            <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"}>
              <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                  Tournament Dates
                </span>
                <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  13–17 January 2027
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                  Five days of championship tennis
                </span>
              </div>

              <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
                  Championship Venue
                </span>
                <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  Bhilai Tennis Complex
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                  Sector 5, Bhilai, Chhattisgarh
                </span>
              </div>

              <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                  Slogan
                </span>
                <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  Kizuna (絆)
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                  Together In Sport
                </span>
              </div>

              <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
                  Tournament Theme
                </span>
                <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  The Champions Within
                </span>
       
              </div>
            </div>
          </section>

    <section
  id={"about-championship"}
  className={"relative bg-white text-slate-900 overflow-hidden scroll-mt-[96px] py-section lg:py-section-lg"}
>
  {/* Giant decorative "2027" in background */}
  <span
    aria-hidden={"true"}
    className={
      "pointer-events-none select-none absolute -top-10 right-[-2%] " +
      "font-headline font-bold text-[280px] leading-none tracking-tighter " +
      "text-gold/[0.06]"
    }
  >
    2027
  </span>

  {/* Thin gold vertical rule on far left (desktop) */}
  <div
    aria-hidden={"true"}
    className={"hidden lg:block absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-gold via-gold/40 to-transparent"}
  />

  <div className={"w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin relative"}>

    <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg"}>

      {/* ============================================================
          LEFT — sticky-style heading block
          ============================================================ */}
      <div className={"lg:col-span-4 lg:sticky lg:top-32 self-start"}>

        {/* Eyebrow */}
        <div className={"flex items-center gap-gutter-xs mb-gutter-md"}>
          <span className={"material-symbols-outlined text-title-md text-gold"} aria-hidden={"true"}>
            emoji_events
          </span>
          <span
            data-design-text-token={"label-sm"}
            className={"font-label text-label-sm uppercase tracking-widest text-gold"}
          >
            About the Championship
          </span>
        </div>

        {/* Heading */}
        <h2
          data-design-text-token={"display-md"}
          className={"font-headline text-display-md leading-[1.05] text-balance text-slate-900"}
        >
          Bringing{" "}
          <span className={"italic font-light"}>Chhattisgarh</span>{" "}
          Together Through{" "}
          <span className={"text-gold"}>Tennis</span>
        </h2>

        {/* Meta chips */}
        <div className={"mt-gutter-lg flex flex-wrap gap-gutter-xs"}>
          <span
            className={
              "inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full " +
              "bg-slate-50 border border-slate-200 " +
              "font-label text-label-sm uppercase tracking-wider text-slate-600"
            }
          >
            <span className={"material-symbols-outlined text-body-sm text-gold"} aria-hidden={"true"}>
              calendar_month
            </span>
            13–17 Jan 2027
          </span>
          <span
            className={
              "inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full " +
              "bg-slate-50 border border-slate-200 " +
              "font-label text-label-sm uppercase tracking-wider text-slate-600"
            }
          >
            <span className={"material-symbols-outlined text-body-sm text-gold"} aria-hidden={"true"}>
              location_on
            </span>
            Bhilai
          </span>
        </div>

      </div>

      {/* ============================================================
          RIGHT — clean paragraph flow (no numbers, no sequence)
          ============================================================ */}
      <div className={"lg:col-span-8 flex flex-col gap-gutter-lg"}>

        {/* Paragraph 1 — lead */}
        <p
          data-design-text-token={"body-lg"}
          className={"font-body text-body-lg leading-relaxed text-pretty text-slate-800 m-0"}
        >
          The FSNL–KONOIKE Chhattisgarh State Championship Tennis Tournament 2027 is a
          flagship state-level tennis event bringing together players from schools, clubs
          and academies across Chhattisgarh.
        </p>

        {/* Paragraph 2 */}
        <p
          data-design-text-token={"body-md"}
          className={"font-body text-body-md leading-relaxed text-pretty text-slate-700 m-0"}
        >
          Scheduled from <strong className={"text-slate-900"}>13 to 17, January 2027</strong> at the
          Bhilai Tennis Complex, Sector 5, Bhilai, the championship aims to create a
          professionally organised competitive platform that celebrates talent, encourages
          participation and strengthens the tennis ecosystem across the state.
        </p>

        {/* Paragraph 3 — pull-quote style */}
        <blockquote
          className={
            "m-0 p-gutter-md rounded-r-lg border-l-4 border-gold bg-gold/5"
          }
        >
          <p
            data-design-text-token={"body-lg"}
            className={"font-headline text-body-lg leading-relaxed text-pretty text-slate-900 m-0"}
          >
            The 2027 State Championship will be the flagship event alongside{" "}
            <strong className={"text-gold"}>three CSTA-approved State Ranking Tournaments</strong>,
            with a structured ranking-points framework being introduced from 2027 to
            encourage competitive progression and recognise player performance.
          </p>
        </blockquote>

        {/* Paragraph 4 */}
        <p
          data-design-text-token={"body-md"}
          className={"font-body text-body-md leading-relaxed text-pretty text-slate-700 m-0"}
        >
          Organised by <strong className={"text-slate-900"}>DDBTA – Smriti Nagar Tennis Academy, Bhilai,</strong>,
          and <strong className={"text-slate-900"}>Serve For Life Welfare Foundation, Bhilai</strong>, in association with the <strong className={"text-slate-900"}>District
          Durg–Bhilai Tennis Association</strong>, the championship aspires to make tennis more
          accessible, competitive and engaging for players across generations.
        </p>

        {/* ============================================================
            Bottom — organiser credit strip
            ============================================================ */}
        <div
          className={
            "pt-gutter-md border-t border-slate-200 " +
            "flex flex-wrap items-center gap-gutter-md " +
            "font-label text-label-sm uppercase tracking-widest text-slate-500"
          }
        >
          <span className={"inline-flex items-center gap-gutter-xs"}>
            <span className={"material-symbols-outlined text-body-md text-gold"} aria-hidden={"true"}>
              groups
            </span>
            Organised by DDBTA – Smriti Nagar Tennis Academy, Bhilai &amp; Serve For Life Welfare Foundation, Bhilai
          </span>
          <span className={"hidden sm:block h-3 w-px bg-slate-300"} aria-hidden={"true"} />
          <span className={"inline-flex items-center gap-gutter-xs"}>
            <span className={"material-symbols-outlined text-body-md text-gold"} aria-hidden={"true"}>
              handshake
            </span>
            In association with District Durg–Bhilai Tennis Association (DDBTA)
          </span>
        </div>

      </div>

    </div>

  </div>
</section>

         <section id={"kizuna"} className={"py-section max-w-7xl mx-auto px-gutter-md md:px-page-margin scroll-mt-[96px]"}>
  <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"}>
    <div className={"lg:col-span-7 flex flex-col gap-gutter-xl"}>
      <div className={"flex flex-col gap-gutter-md"}>
        <div className={"flex items-center gap-gutter-sm"}>
          <span className={"material-symbols-outlined text-light-secondary text-title-xxl"} aria-hidden={"true"}>
            handshake
          </span>
          <span data-design-text-token={"label-sm"} className={"font-label font-bold text-label-md uppercase text-light-secondary"}>
            Kizuna (絆) – Together in Sport
          </span>
        </div>
        <h2
          data-design-text-token={"display-md"}
          className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance"}
        >
          Building Bonds Across Academies, Families and Nations
        </h2>
        <p
          data-design-text-token={"body-lg"}
          className={"font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty"}
        >
          <span className="font-bold">KIZUNA (絆)</span> is a Japanese word representing connection, bonds, unity and togetherness.

          It reflects the power of sport to bring players, families, communities and nations together through a shared love of tennis. Beyond the competition, KIZUNA celebrates the relationships, experiences and shared values that make sport meaningful.
        </p>
      </div>

      <div className={"p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md"}>
        <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
          Championship Theme
        </span>
        <h3 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-light-on-surface"}>
          The Champions Within
        </h3>
        <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant text-pretty"}>
          Being a champion is about much more than winning trophies. It is about believing in yourself, embracing challenges, learning from setbacks, and finding the courage to keep moving forward.
        </p>
        <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant text-pretty"}>
          Every player who steps onto the court carries a unique journey, dream and aspiration. This championship is an opportunity to showcase talent, challenge personal limits and celebrate the spirit of the game. <br /> <br />

          We encourage players to compete with confidence, give their best and respect the game, their opponents and officials. We invite coaches and parents to celebrate not only victories, but also the effort, commitment, discipline and courage behind every performance.
        </p>
      </div>
    </div>

    <div className={"lg:col-span-5 flex flex-col gap-gutter-lg"}>
      <article
        data-component-id={"card-elevated"}
        data-component-type={"card"}
        data-component-variant={"elevated"}
        className={"flex-1 flex flex-col rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"}
      >
        <div className={"flex-1 min-h-[16rem] overflow-hidden"}>
          <img
            src={"/images/G24.jpeg"}
            alt={"Tennis players shaking hands warmly at the net after a match in golden hour light"}
            className={"w-full h-full object-cover"}
          />
        </div>
      </article>

      <article
        data-component-id={"card-elevated"}
        data-component-type={"card"}
        data-component-variant={"elevated"}
        className={"flex-1 flex flex-col rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"}
      >
        <div className={"flex-1 min-h-[16rem] overflow-hidden"}>
          <img
            src={"/images/G25.jpg"}
            alt={"Tennis player serving on a royal blue hardcourt"}
            className={"w-full h-full object-cover"}
          />
        </div>
      </article>
    </div>
  </div>
</section>


         
          <section id={"core-values"} className={"bg-light-primary-container text-light-on-primary py-section scroll-mt-[96px]"}>
            <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>
              <div className={"flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-on-primary-container/20 pb-gutter-md"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                    Championship Charter
                  </span>
                  <h2
                    data-design-text-token={"display-md"}
                    className={"font-headline text-display-md-mobile md:text-display-md text-light-on-primary"}
                  >
                    Our Core Values
                  </h2>
                </div>
                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container max-w-xxl"}>
                  These values shape not only the athletes we become, but also the people we aspire to be.
                </p>
              </div>

              <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"}>
                <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
                  <span className={"material-symbols-outlined text-title-lg text-gold"} aria-hidden={"true"}>
                    verified
                  </span>
                  <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>
                    Sportsmanship &amp; Fair Play
                  </h3>
                  <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                    Competing with integrity, humility, and respect for the spirit of the game.
                  </p>
                </article>

                <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
                  <span className={"material-symbols-outlined text-title-lg text-gold"} aria-hidden={"true"}>
                    diversity_3
                  </span>
                  <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>
                    Respect
                  </h3>
                  <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                    Showing respect for ourselves, our opponents, officials, and the legacy of tennis.
                  </p>
                </article>

                <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
                  <span className={"material-symbols-outlined text-title-lg text-gold"} aria-hidden={"true"}>
                    balance
                  </span>
                  <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>
                    Honesty &amp; Integrity
                  </h3>
                  <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                    Doing what is right even when no one is watching—making honest calls even when an official is not present.
                  </p>
                </article>

                <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
                  <span className={"material-symbols-outlined text-title-lg text-vibrant-blue"} aria-hidden={"true"}>
                    bolt
                  </span>
                  <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>
                    Resilience
                  </h3>
                  <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                    Learning from challenges and setbacks, and finding the determination to keep improving.
                  </p>
                </article>

                <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm md:col-span-2 lg:col-span-2"}>
                  <span className={"material-symbols-outlined text-title-lg text-vibrant-blue"} aria-hidden={"true"}>
                    groups
                  </span>
                  <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>
                    Leadership &amp; Teamwork
                  </h3>
                  <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container text-balance"}>
                    Encouraging others, supporting our Chhattisgarh tennis community, and leading by example—both on and off the court.
                  </p>
                </article>
              </div>
            </div>
          </section>


        {/* tournament */}
        

         <section
  id={"tournament-details"}
  className={"relative bg-white text-slate-900 overflow-hidden scroll-mt-[96px] py-section lg:py-section-lg"}
>
  {/* Subtle court lines */}
  <svg
    className={"absolute inset-0 w-full h-full text-gold opacity-[0.05] pointer-events-none"}
    viewBox="0 0 1200 500"
    fill="none"
    aria-hidden={"true"}
  >
    <rect x="200" y="60" width="800" height="380" stroke="currentColor" strokeWidth="2" />
    <rect x="280" y="140" width="640" height="220" stroke="currentColor" strokeWidth="2" />
    <line x1="600" y1="60" x2="600" y2="440" stroke="currentColor" strokeWidth="2" />
    <line x1="200" y1="250" x2="1000" y2="250" stroke="currentColor" strokeWidth="2" />
  </svg>

  <div className={"w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin relative"}>

    {/* ---------- HEADER ---------- */}
    <div className={"flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-md mb-section"}>

      <div className={"max-w-2xl"}>
        {/* Eyebrow badge */}
        <span
          className={
            "inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs " +
            "rounded-full bg-gold/10 border border-gold/30 mb-gutter-md"
          }
        >
          <span className={"material-symbols-outlined text-title-sm text-gold"} aria-hidden={"true"}>
            info
          </span>
          <span
            data-design-text-token={"label-sm"}
            className={"font-label text-label-sm uppercase tracking-widest text-gold"}
          >
            Tournament Details
          </span>
        </span>

        {/* Heading */}
        <h2
          data-design-text-token={"display-md"}
          className={"font-headline text-display-md leading-tight text-balance text-slate-900"}
        >
          Everything You Need to <span className={"text-gold"}>Know</span>
        </h2>

        {/* Gold underline */}
        <div className={"mt-gutter-md h-1 w-24 bg-gold rounded-full"} aria-hidden={"true"} />
      </div>

      {/* Right side accent */}
      <div className={"hidden md:flex items-center gap-gutter-sm"}>
        <span className={"h-px w-16 bg-gold/50"} aria-hidden={"true"} />
        <span
          data-design-text-token={"label-sm"}
          className={"font-label text-label-sm uppercase tracking-widest text-gold"}
        >
          2027 Edition
        </span>
      </div>

    </div>

    {/* ---------- 4 DETAIL CARDS ---------- */}
<div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"}>

  {/* --- Card 1: Dates --- */}
  <div
    className={
      "group relative flex flex-col gap-gutter-sm p-gutter-lg rounded-xl " +
      "bg-white border border-slate-200 " +
      "shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] " +
      "hover:border-gold hover:bg-gold/[0.03] " +
      "hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.35)] " +
      "hover:-translate-y-1 " +
      "transition-all duration-300 ease-state-change"
    }
  >
    <span
      className={"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400 rounded-t-xl"}
      aria-hidden={"true"}
    />

    <span
      className={
        "inline-flex items-center justify-center w-12 h-12 rounded-lg " +
        "bg-blue-50 text-blue-600 " +
        "group-hover:bg-blue-600 group-hover:text-white " +
        "transition-colors duration-300"
      }
      aria-hidden={"true"}
    >
      <span className={"material-symbols-outlined text-title-lg"}>calendar_month</span>
    </span>

    <span
      data-design-text-token={"label-sm"}
      className={"font-label text-label-sm uppercase tracking-widest text-gold"}
    >
      Tournament Dates
    </span>

    <p
      data-design-text-token={"headline-sm"}
      className={"font-headline text-title-lg leading-tight text-slate-900 m-0"}
    >
      13–17 January, 2027
    </p>

    <p
      data-design-text-token={"body-sm"}
      className={"font-body text-body-sm text-slate-600 m-0"}
    >
      Five days of championship tennis
    </p>
  </div>

  {/* --- Card 2: Venue --- */}
  <div
    className={
      "group relative flex flex-col gap-gutter-sm p-gutter-lg rounded-xl " +
      "bg-white border border-slate-200 " +
      "shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] " +
      "hover:border-gold hover:bg-gold/[0.03] " +
      "hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.35)] " +
      "hover:-translate-y-1 " +
      "transition-all duration-300 ease-state-change"
    }
  >
    <span
      className={"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-green-400 to-teal-400 rounded-t-xl"}
      aria-hidden={"true"}
    />

    <span
      className={
        "inline-flex items-center justify-center w-12 h-12 rounded-lg " +
        "bg-emerald-50 text-emerald-600 " +
        "group-hover:bg-emerald-600 group-hover:text-white " +
        "transition-colors duration-300"
      }
      aria-hidden={"true"}
    >
      <span className={"material-symbols-outlined text-title-lg"}>location_on</span>
    </span>

    <span
      data-design-text-token={"label-sm"}
      className={"font-label text-label-sm uppercase tracking-widest text-gold"}
    >
      Venue
    </span>

    <p
      data-design-text-token={"headline-sm"}
      className={"font-headline text-title-lg leading-tight text-slate-900 m-0"}
    >
      Bhilai Tennis Complex
    </p>

    <p
      data-design-text-token={"body-sm"}
      className={"font-body text-body-sm text-slate-600 m-0"}
    >
      Sector 5, Bhilai, Chhattisgarh
    </p>
  </div>

  {/* --- Card 3: Event --- */}
  <div
    className={
      "group relative flex flex-col gap-gutter-sm p-gutter-lg rounded-xl " +
      "bg-white border border-slate-200 " +
      "shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] " +
      "hover:border-gold hover:bg-gold/[0.03] " +
      "hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.35)] " +
      "hover:-translate-y-1 " +
      "transition-all duration-300 ease-state-change"
    }
  >
    <span
      className={"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 via-orange-400 to-yellow-400 rounded-t-xl"}
      aria-hidden={"true"}
    />

    <span
      className={
        "inline-flex items-center justify-center w-12 h-12 rounded-lg " +
        "bg-amber-50 text-amber-600 " +
        "group-hover:bg-amber-500 group-hover:text-white " +
        "transition-colors duration-300"
      }
      aria-hidden={"true"}
    >
      <span className={"material-symbols-outlined text-title-lg"}>emoji_events</span>
    </span>

    <span
      data-design-text-token={"label-sm"}
      className={"font-label text-label-sm uppercase tracking-widest text-gold"}
    >
      Event
    </span>

    <p
      data-design-text-token={"headline-sm"}
      className={"font-headline text-title-lg leading-tight text-slate-900 m-0"}
    >
      FSNL–KONOIKE
    </p>

    <p
      data-design-text-token={"body-sm"}
      className={"font-body text-body-sm text-slate-600 m-0"}
    >
      Chhattisgarh State Championship Tennis Tournament 2027
    </p>
  </div>

  {/* --- Card 4: Organisers --- */}
  <div
    className={
      "group relative flex flex-col gap-gutter-sm p-gutter-lg rounded-xl " +
      "bg-white border border-slate-200 " +
      "shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] " +
      "hover:border-gold hover:bg-gold/[0.03] " +
      "hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.35)] " +
      "hover:-translate-y-1 " +
      "transition-all duration-300 ease-state-change"
    }
  >
    <span
      className={"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-t-xl"}
      aria-hidden={"true"}
    />

    <span
      className={
        "inline-flex items-center justify-center w-12 h-12 rounded-lg " +
        "bg-violet-50 text-violet-600 " +
        "group-hover:bg-violet-600 group-hover:text-white " +
        "transition-colors duration-300"
      }
      aria-hidden={"true"}
    >
      <span className={"material-symbols-outlined text-title-lg"}>groups</span>
    </span>

    <span
      data-design-text-token={"label-sm"}
      className={"font-label text-label-sm uppercase tracking-widest text-gold"}
    >
      Organisers
    </span>

    <p
      data-design-text-token={"headline-sm"}
      className={"font-headline text-title-lg leading-tight text-slate-900 m-0"}
    >
      DDBTA – Smriti Nagar Tennis Academy, Bhilai
    </p>

    <p
      data-design-text-token={"headline-sm"}
      className={"font-headline text-title-lg leading-tight text-slate-900 m-0"}
    >
      <span className="block text-center">&amp;</span>

      <span className="font-bold">
        Serve For Life
        <br />
        <span className="text-base">
          Welfare Foundation, Bhilai
        </span>
      </span>
    </p>
  </div>

</div>

  </div>
</section>

<section
  id={"tournament-categories"}
  className={"relative bg-white text-slate-900 overflow-hidden scroll-mt-[96px] py-section lg:py-section-lg"}
>
  {/* Subtle court lines */}
  <svg
    className={"absolute inset-0 w-full h-full text-gold opacity-[0.04] pointer-events-none"}
    viewBox="0 0 1200 600"
    fill="none"
    aria-hidden={"true"}
  >
    <rect x="200" y="80" width="800" height="440" stroke="currentColor" strokeWidth="2" />
    <rect x="280" y="160" width="640" height="280" stroke="currentColor" strokeWidth="2" />
    <line x1="600" y1="80" x2="600" y2="520" stroke="currentColor" strokeWidth="2" />
    <line x1="200" y1="300" x2="1000" y2="300" stroke="currentColor" strokeWidth="2" />
  </svg>

  <div className={"w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin relative"}>

    {/* ============================================================
        HEADER — centered
        ============================================================ */}
    <div className={"flex flex-col items-center text-center max-w-2xl mx-auto mb-section"}>

      <span
        className={
          "inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs " +
          "rounded-full bg-gold/10 border border-gold/30 mb-gutter-md"
        }
      >
        <span className={"material-symbols-outlined text-title-sm text-gold"} aria-hidden={"true"}>
          category
        </span>
        <span
          data-design-text-token={"label-sm"}
          className={"font-label text-label-sm uppercase tracking-widest text-gold"}
        >
          Tournament Categories
        </span>
      </span>

      <h2
        data-design-text-token={"display-md"}
        className={"font-headline text-display-md leading-tight text-balance text-slate-900"}
      >
        Something for <span className={"text-gold"}>Every</span> Player
      </h2>

      <p
        data-design-text-token={"body-md"}
        className={"font-body text-body-md text-slate-600 mt-gutter-sm mb-0 max-w-xl text-pretty"}
      >
        The championship will feature competitions across junior, senior and veteran
        categories, providing opportunities for players across different age groups and
        levels of experience.
      </p>

      <div className={"mt-gutter-md h-1 w-24 bg-gold rounded-full"} aria-hidden={"true"} />
    </div>

    {/* ============================================================
        BLOCK 1 — JUNIOR CATEGORIES
        ============================================================ */}
    <div>

      <div className={"flex items-center gap-gutter-sm mb-gutter-lg"}>
        <span
          className={
            "inline-flex items-center justify-center w-9 h-9 rounded-lg " +
            "bg-gold/10 text-gold"
          }
          aria-hidden={"true"}
        >
          <span className={"material-symbols-outlined text-title-md"}>school</span>
        </span>
        <h3
          data-design-text-token={"headline-md"}
          className={"font-headline text-title-xl leading-tight text-slate-900 m-0"}
        >
          Junior Categories
        </h3>
        <span className={"flex-1 h-px bg-slate-200"} aria-hidden={"true"} />
        <span
          data-design-text-token={"label-sm"}
          className={"font-label text-label-sm uppercase tracking-widest text-slate-400"}
        >
          05 Categories
        </span>
      </div>

    <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm"}>
    {JUNIOR_CATEGORIES.map((cat, idx) => {
      const ball = BALL_COLORS[cat.extra] || {
        bg: "bg-gold/10",
        border: "border-gold/40",
        text: "text-gold",
      };

      return (
        <div
          key={cat.nickname}
          className={
            "group relative flex flex-col p-gutter-md rounded-xl " +
            "bg-white border border-slate-200 " +
            "shadow-[0_4px_20px_-8px_rgba(15,23,42,0.08)] " +
            "hover:border-gold hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.35)] " +
            "hover:-translate-y-1 " +
            "transition-all duration-300 ease-state-change " +
            "overflow-hidden"
          }
        >
          <span
            aria-hidden={"true"}
            className={"absolute inset-x-0 top-0 h-1"}
            style={{
              background: [
                "linear-gradient(90deg,#3b82f6,#06b6d4)",
                "linear-gradient(90deg,#10b981,#14b8a6)",
                "linear-gradient(90deg,#f59e0b,#fb923c)",
                "linear-gradient(90deg,#8b5cf6,#d946ef)",
                "linear-gradient(90deg,#f43f5e,#ec4899)"
              ][idx % 5]
            }}
          />

          <div className={"flex items-baseline gap-0.5 mb-gutter-sm"}>
            <span
              className={"font-headline text-title-xl leading-none text-slate-400"}
              style={{ fontSize: "1.25rem" }}
            >
              Under
            </span>
            <span
              data-design-text-token={"display-md"}
              className={"font-headline text-display-md leading-none text-gold tracking-tight"}
            >
              {cat.age}
            </span>
          </div>

          <h4
            data-design-text-token={"headline-sm"}
            className={
              "font-headline text-title-md italic font-medium leading-tight " +
              "text-slate-900 mb-gutter-sm uppercase tracking-wide m-0"
            }
          >
            {cat.nickname}
          </h4>

          <div className={"h-px w-full bg-slate-200 mb-gutter-sm"} aria-hidden={"true"} />

          <div className={"flex flex-wrap gap-1 mt-auto"}>
            <span
              className={
                "inline-flex items-center gap-1 px-gutter-xs py-0.5 rounded-full " +
                "bg-slate-50 border border-slate-200 " +
                "font-label text-label-sm text-slate-600"
              }
            >
              Boys &amp; Girls
            </span>

            {cat.extra && (
              <span
                className={
                  "inline-flex items-center gap-1 px-gutter-xs py-0.5 rounded-full " +
                  `${ball.bg} border ${ball.border} ` +
                  `font-label text-label-sm font-bold ${ball.text} uppercase tracking-wider`
                }
              >
                {cat.extra}
              </span>
            )}
          </div>
        </div>
      );
    })}
  </div>
    </div>

    {/* ============================================================
        BLOCK 2 — SENIOR & VETERAN CHAMPIONSHIPS
        ============================================================ */}
    <div className={"mt-section"}>
      <div className={"flex items-center gap-gutter-sm mb-gutter-lg"}>
        <span
          className={
            "inline-flex items-center justify-center w-9 h-9 rounded-lg " +
            "bg-gold/10 text-gold"
          }
          aria-hidden={"true"}
        >
          <span className={"material-symbols-outlined text-title-md"}>military_tech</span>
        </span>
        <h3
          data-design-text-token={"headline-md"}
          className={"font-headline text-title-xl leading-tight text-slate-900 m-0"}
        >
          Senior &amp; Veteran Championships
        </h3>
        <span className={"flex-1 h-px bg-slate-200"} aria-hidden={"true"} />
        <span
          data-design-text-token={"label-sm"}
          className={"font-label text-label-sm uppercase tracking-widest text-slate-400"}
        >
          04 Categories
        </span>
      </div>

      <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"}>
        {SENIOR_CATEGORIES.map((cat, idx) => {
          const accent = [
            {
              top: "linear-gradient(90deg,#3b82f6,#06b6d4)",
              iconBg: "#eff6ff",
              iconText: "#2563eb",
              iconBorder: "#bfdbfe"
            },
            {
              top: "linear-gradient(90deg,#10b981,#14b8a6)",
              iconBg: "#ecfdf5",
              iconText: "#059669",
              iconBorder: "#a7f3d0"
            },
            {
              top: "linear-gradient(90deg,#f59e0b,#fb923c)",
              iconBg: "#fffbeb",
              iconText: "#d97706",
              iconBorder: "#fde68a"
            },
            {
              top: "linear-gradient(90deg,#8b5cf6,#d946ef)",
              iconBg: "#f5f3ff",
              iconText: "#7c3aed",
              iconBorder: "#ddd6fe"
            }
          ][idx % 4];

          return (
            <div
              key={cat.title}
              className={
                "group relative flex flex-col p-gutter-lg rounded-xl " +
                "bg-slate-50 border border-slate-200 " +
                "hover:bg-white hover:border-gold " +
                "hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.35)] " +
                "hover:-translate-y-1 " +
                "transition-all duration-300 ease-state-change " +
                "overflow-hidden"
              }
            >
              <span
                aria-hidden={"true"}
                className={"absolute inset-x-0 top-0 h-1 rounded-t-xl"}
                style={{ background: accent.top }}
              />

              <span
                className={
                  "inline-flex items-center justify-center w-12 h-12 rounded-xl mb-gutter-md " +
                  "border transition-all duration-300"
                }
                style={{
                  backgroundColor: accent.iconBg,
                  color: accent.iconText,
                  borderColor: accent.iconBorder
                }}
                aria-hidden={"true"}
              >
                <span className={"material-symbols-outlined text-title-lg"}>{cat.icon}</span>
              </span>

              <h4
                data-design-text-token={"headline-md"}
                className={"font-headline text-title-lg leading-tight text-slate-900 m-0"}
              >
                {cat.title}
              </h4>

              <div className={"flex flex-wrap items-center gap-gutter-xs mt-gutter-sm"}>
                <span
                  className={
                    "inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full " +
                    "bg-white border border-slate-200 " +
                    "font-label text-label-sm uppercase tracking-wider text-slate-600 " +
                    "group-hover:border-gold/40 group-hover:text-gold " +
                    "transition-colors duration-300"
                  }
                >
                  {cat.type}
                </span>

                {cat.age && (
                  <span
                    className={
                      "inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full " +
                      "bg-gold/10 border border-gold/40 " +
                      "font-label text-label-sm font-bold uppercase tracking-wider text-gold"
                    }
                  >
                    {cat.age}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* ============================================================
        BLOCK 3 — ENTRY FEES & REGISTRATION (HIGHLIGHTED)
        ============================================================ */}
    <div className={"mt-section"} id={"entry-fees"}>

  {/* Sub-header */}
 {/* Sub-header — ye white background pe hai, isliye dark text */}
<div className={"flex items-center gap-gutter-sm mb-gutter-lg"}>
  <span
    className={
      "inline-flex items-center justify-center w-9 h-9 rounded-lg " +
      "bg-gradient-to-br from-gold to-amber-600 text-white " +
      "shadow-[0_6px_18px_-6px_rgba(212,175,55,0.8)]"
    }
    aria-hidden={"true"}
  >
    <span className={"material-symbols-outlined text-title-md"}>payments</span>
  </span>

  <h3
    data-design-text-token={"headline-md"}
    className={"font-headline text-title-xl leading-tight text-slate-900 m-0"}
  >
    Entry Fees &amp; Registration
  </h3>

  <span
    className={"flex-1 h-px bg-gradient-to-r from-gold/60 via-slate-300 to-transparent"}
    aria-hidden={"true"}
  />

  <span
    data-design-text-token={"label-sm"}
    className={
      "font-label text-label-sm uppercase tracking-widest font-bold " +
      "px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-amber-700"
    }
  >
    Official Fee Structure
  </span>
</div>

  {/* Fee cards + table style highlight */}
  <div
    className={
      "relative rounded-2xl border-2 border-gold/50 " +
      "bg-gradient-to-br from-slate-900 via-slate-950 to-black " +
      "shadow-[0_20px_50px_-18px_rgba(212,175,55,0.55)] " +
      "overflow-hidden p-gutter-md md:p-gutter-lg"
    }
  >
    {/* Top colorful bar */}
    <span
      className={
        "absolute inset-x-0 top-0 h-1.5 " +
        "bg-gradient-to-r from-amber-500 via-gold to-orange-500"
      }
      aria-hidden={"true"}
    />

    {/* Subtle glow */}
    <span
      aria-hidden={"true"}
      className={
        "absolute -top-24 -right-24 w-64 h-64 rounded-full " +
        "bg-gold/10 blur-3xl pointer-events-none"
      }
    />

    {/* Table header row (desktop) */}
    <div
      className={
        "relative hidden md:flex items-center justify-between px-gutter-md pb-gutter-sm " +
        "border-b-2 border-gold/30 mb-gutter-md " +
        "font-label text-label-sm uppercase tracking-widest text-slate-400"
      }
    >
      <span>Event</span>
      <span className={"text-gold font-bold"}>Entry Fee</span>
    </div>

    {/* Rows */}
    <div className={"relative flex flex-col gap-gutter-sm"}>

      {/* Row 1 — Singles */}
      <div
        className={
          "group relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm " +
          "p-gutter-md rounded-xl " +
          "bg-gradient-to-r from-blue-950/60 via-slate-900 to-slate-900 " +
          "border border-blue-800/50 " +
          "hover:border-blue-400 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.55)] " +
          "transition-all duration-300"
        }
      >
        <span
          aria-hidden={"true"}
          className={"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-400"}
        />

        <div className={"flex items-center gap-gutter-sm"}>
          <span
            className={
              "inline-flex items-center justify-center w-11 h-11 rounded-xl " +
              "bg-gradient-to-br from-blue-500 to-cyan-500 text-white " +
              "shadow-[0_6px_16px_-6px_rgba(59,130,246,0.9)] " +
              "group-hover:from-blue-400 group-hover:to-cyan-400 transition-colors"
            }
            aria-hidden={"true"}
          >
            <span className={"material-symbols-outlined text-title-md"}>person</span>
          </span>
          <div>
            <span
              data-design-text-token={"label-sm"}
              className={"font-label text-label-sm uppercase tracking-widest text-blue-400 block font-bold"}
            >
              Event
            </span>
            <span
              data-design-text-token={"headline-sm"}
              className={"font-headline text-title-lg text-white"}
            >
              Singles – Per Event
            </span>
          </div>
        </div>

        <div className={"flex items-baseline justify-between sm:justify-end gap-3 pl-14 sm:pl-0"}>
          <span
            data-design-text-token={"label-sm"}
            className={"font-label text-label-sm uppercase tracking-widest text-slate-500 sm:hidden"}
          >
            Entry Fee
          </span>
          <span
            data-design-text-token={"display-md"}
            className={"font-headline text-display-md leading-none text-blue-300 tracking-tight font-bold"}
          >
            ₹250
          </span>
        </div>
      </div>

      {/* Row 2 — Doubles */}
      <div
        className={
          "group relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm " +
          "p-gutter-md rounded-xl " +
          "bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-900 " +
          "border border-emerald-800/50 " +
          "hover:border-emerald-400 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.55)] " +
          "transition-all duration-300"
        }
      >
        <span
          aria-hidden={"true"}
          className={"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-green-400 to-teal-400"}
        />

        <div className={"flex items-center gap-gutter-sm"}>
          <span
            className={
              "inline-flex items-center justify-center w-11 h-11 rounded-xl " +
              "bg-gradient-to-br from-emerald-500 to-teal-500 text-white " +
              "shadow-[0_6px_16px_-6px_rgba(16,185,129,0.9)] " +
              "group-hover:from-emerald-400 group-hover:to-teal-400 transition-colors"
            }
            aria-hidden={"true"}
          >
            <span className={"material-symbols-outlined text-title-md"}>group</span>
          </span>
          <div>
            <span
              data-design-text-token={"label-sm"}
              className={"font-label text-label-sm uppercase tracking-widest text-emerald-400 block font-bold"}
            >
              Event
            </span>
            <span
              data-design-text-token={"headline-sm"}
              className={"font-headline text-title-lg text-white"}
            >
              Doubles Open – Per Pair
            </span>
          </div>
        </div>

        <div className={"flex items-baseline justify-between sm:justify-end gap-3 pl-14 sm:pl-0"}>
          <span
            data-design-text-token={"label-sm"}
            className={"font-label text-label-sm uppercase tracking-widest text-slate-500 sm:hidden"}
          >
            Entry Fee
          </span>
          <span
            data-design-text-token={"display-md"}
            className={"font-headline text-display-md leading-none text-emerald-300 tracking-tight font-bold"}
          >
            ₹500
          </span>
        </div>
      </div>

    </div>

    {/* Deadline highlight banner */}
    <div
      role={"alert"}
      className={
        "relative mt-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md " +
        "p-gutter-md rounded-xl " +
        "bg-gradient-to-r from-amber-900/50 via-slate-900 to-orange-900/40 " +
        "border-l-4 border-gold " +
        "shadow-[0_10px_28px_-12px_rgba(212,175,55,0.7)]"
      }
    >
      <div className={"flex items-start gap-gutter-sm"}>
        <span
          className={
            "inline-flex items-center justify-center shrink-0 w-10 h-10 rounded-full " +
            "bg-gradient-to-br from-amber-500 via-gold to-orange-500 text-slate-900 " +
            "shadow-[0_6px_16px_-6px_rgba(212,175,55,0.9)]"
          }
          aria-hidden={"true"}
        >
          <span className={"material-symbols-outlined text-title-md"}>schedule</span>
        </span>

        <div>
          <span
            data-design-text-token={"label-sm"}
            className={"font-label text-label-sm font-bold uppercase tracking-widest text-amber-400 block mb-0.5"}
          >
            Important — Entry Deadline
          </span>
          <p
            data-design-text-token={"body-md"}
            className={"font-body text-body-md text-slate-200 m-0 leading-relaxed"}
          >
            Players are requested to complete their registration on or before{" "}
            <strong className={"text-amber-300 bg-gold/15 px-1 rounded"}>8th January 2027</strong>.
          </p>
        </div>
      </div>

    <a
  id={"championship-hero"}
  href={"#championship-hero"}
  className={
    "inline-flex items-center justify-center gap-gutter-xs shrink-0 " +
    "px-gutter-lg py-gutter-xs rounded-md " +
    "bg-gradient-to-r from-gold via-amber-500 to-orange-500 text-slate-900 " +
    "font-label text-label-md uppercase tracking-wide font-bold " +
    "shadow-[0_8px_22px_-6px_rgba(212,175,55,0.9)] " +
    "hover:from-amber-400 hover:to-orange-400 hover:-translate-y-0.5 " +
    "transition-all duration-300 ease-state-change no-underline"
  }
>
  <span>Register Now</span>
  <span className={"material-symbols-outlined text-body-md"} aria-hidden={"true"}>
    arrow_forward
  </span>
</a>
    </div>

  </div>
</div>

  </div>
</section>

{/* /// schedule */}


                 {/* TOURNAMENT SCHEDULE SECTION (2027 - 13 to 17 January) */}
          <section
            id={"schedule"}
            className={"bg-light-surface py-section scroll-mt-[96px]"}
          >
            <div className={"max-w-5xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>

              {/* Centered Section Header (Same as 2025 Schedule) */}
              <div className={"flex flex-col items-center text-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-lg"}>
              
                <h2
                  data-design-text-token={"display-md"}
                  className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface"}
                >
                  Tournament Schedule 2027
                </h2>
                <span className={"w-20 h-1 bg-gold rounded-full"} aria-hidden={"true"}></span>
              </div>

              {/* 12 JANUARY 2027 */}
              <div className={"flex flex-col gap-gutter-md"}>
                <h3
                  data-design-text-token={"headline-md"}
                  className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
                >
                  Tuesday, 12 January 2027
                </h3>

                <div className={"flex flex-col gap-gutter-sm"}>
                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      14:30
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Pre-Event Press Conference, followed by the Official Draw Ceremony.
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                     17:00 - 18:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Kit Distribution (T-shirt, Handbook & Food Coupons)
                    </span>
                  </div>
                </div>
              </div>

              {/* Webnessday 13 JANUARY 2027 */}
            <div className={"flex flex-col gap-gutter-md"}>
  <h3
    data-design-text-token={"headline-md"}
    className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
  >
    WEDNESDAY, 13 January 2027
  </h3>

  <div className={"flex flex-col gap-gutter-sm"}>

        <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 06:30+
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Players Arrive
        </span>
      
      </div>
    </div>

    
        <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
         Welcome Announcement and National Anthem
        </span>
      
      </div>
    </div>

      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 08:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
         Day 1: First Round Matches Commence.

        </span>
      
      </div>
    </div>

    {/* U12 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 08:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>

      {/* U14 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 08:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>

      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 08:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>

     {/* Men's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 08:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Men&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>


        <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         10:00 - 11:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Morning Snacks for Players, Coaches, Staff Members.


        </span>
      
      </div>
    </div>

    {/* U12 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>

  

    {/* U14 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>



    {/* U18 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32/48
        </span>
      </div>
    </div>

   

    {/* Women's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Women&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 32
        </span>
      </div>
    </div>

     <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         13:00 - 14:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
       Lunch for Players, Coaches and Staff (staggered as per coupons)


        </span>
      
      </div>
    </div>


      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
      17:00 - 18:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Evening snacks for Players, Coaches, Staff Members


        </span>
      
      </div>
    </div>

      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at  19:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Day 1 : Last match commence
        </span>
      
      </div>
    </div>

  </div>
</div>

              {/* 14 JANUARY 2027 */}
            <div className={"flex flex-col gap-gutter-md"}>
  <h3
    data-design-text-token={"headline-md"}
    className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
  >
    THURSDAY, 14 January 2027
  </h3>

  <div className={"flex flex-col gap-gutter-sm"}>

      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 06:30+
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Players Arrive
        </span>
      
      </div>
    </div>
 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
         Day 2: First Round Matches Commence.

        </span>
      
      </div>
    </div>
    

      {/* U12 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    
    {/* U14 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


    {/* U18 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

      {/* Women's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Women&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         10:00 - 11:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Morning Snacks for Players, Coaches, Staff Members.
        </span>
      </div>
    </div>

    {/* U12 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

  

    {/* U14 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


    {/* U18 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>



    {/* Men's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Men&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


       <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         13:00 - 14:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
       Lunch for Players, Coaches and Staff (staggered as per coupons)


        </span>
      
      </div>
    </div>

  
      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
      17:00 - 18:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Evening snacks for Players, Coaches, Staff Members


        </span>
      
      </div>
    </div>


        <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at  19:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Day 2 : Last match commence
        </span>
      
      </div>
    </div>

  </div>
</div>

              {/* 15 JANUARY 2027 */}
          <div className={"flex flex-col gap-gutter-md"}>
  <h3
    data-design-text-token={"headline-md"}
    className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
  >
    Friday, 15 January 2027
  </h3>

  <div className={"flex flex-col gap-gutter-sm"}>

  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 06:30+
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Players Arrive
        </span>
      
      </div>
    </div>

 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
         Day 3: First Round Matches Commence.

        </span>
      
      </div>
    </div>


      {/* U12 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

        {/* U14 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

     <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

     <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Women&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

        <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         10:00 - 11:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Morning Snacks for Players, Coaches, Staff Members.


        </span>
      
      </div>
    </div>


    {/* U12 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

  

    {/* U14 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>



    {/* U18 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U18 Girls */}
   

    {/* Men's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Men&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

       <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         13:00 - 14:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
       Lunch for Players, Coaches and Staff (staggered as per coupons)


        </span>
      
      </div>
    </div>

    {/* Women's Singles */}
   

    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
      17:00 - 18:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Evening snacks for Players, Coaches, Staff Members


        </span>
      
      </div>
    </div>



    {/* 40+ Doubles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 18:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          40+ Doubles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 16
        </span>
      </div>
    </div>

    {/* 55+ Doubles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 18:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          55+ Doubles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Round of 16
        </span>
      </div>
    </div>

    
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at  19:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Day 3 : Last match commence
        </span>
      
      </div>
    </div>

  </div>
</div>

              {/*  16 JANUARY 2027 */}
            <div className={"flex flex-col gap-gutter-md"}>
  <h3
    data-design-text-token={"headline-md"}
    className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
  >
    Saturday, 16 January 2027
  </h3>

  <div className={"flex flex-col gap-gutter-sm"}>


      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 06:30+
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Players Arrive
        </span>
      
      </div>
    </div>

 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
         Day 4: First Round Matches Commence.

        </span>
      
      </div>
    </div>  
    {/* U12 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

       {/* U14 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

       {/* U18 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

      {/* Women's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Women&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

      {/* U10 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 08:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U10 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 5
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          League
        </span>
      </div>
    </div>

 
 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         10:00 - 11:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Morning Snacks for Players, Coaches, Staff Members.


        </span>
      
      </div>
    </div>
  

    {/* U10 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U10 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 5
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          League
        </span>
      </div>
    </div>

    {/* U12 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


    {/* U14 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

 

    {/* U18 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

 

    {/* Men's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Men&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


       <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         13:00 - 14:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
       Lunch for Players, Coaches and Staff (staggered as per coupons)


        </span>
      
      </div>
    </div>

     {/* U8 */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 17:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U8
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 5
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          League
        </span>
      </div>
    </div>

    
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
      17:00 - 18:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Evening snacks for Players, Coaches, Staff Members


        </span>
      
      </div>
    </div>


    {/* 40+ Doubles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 18:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          40+ Doubles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* 55+ Doubles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 18:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          55+ Doubles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    








    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at  19:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Day 4 : Last match commence
        </span>
      
      </div>
    </div>

  </div>
</div>
{/* //////////////////// */}

<div className={"flex flex-col gap-gutter-md"}>
  <h3
    data-design-text-token={"headline-md"}
    className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
  >
    SUNDAY, 17 January 2027
  </h3>

  <div className={"flex flex-col gap-gutter-sm"}>

     <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 06:30+
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Players Arrive
        </span>
      
      </div>
    </div>

 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
         First Matches Commence.

        </span>
      
      </div>
    </div>   


    {/* U12 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U12 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U12 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 4
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U14 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U14 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U14 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 3
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U18 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U18 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U18 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* Men's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Men&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* Women's Singles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 07:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Women&apos;s Singles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    
 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         10:00 - 11:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Morning Snacks for Players, Coaches, Staff Members.


        </span>
      
      </div>
    </div>



     {/* U10 Boys */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 10:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U10 Boys
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 5
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* U10 Girls */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        Starting at 10:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          U10 Girls
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 5
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* 40+ Doubles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        TBC
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          40+ Doubles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 1
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>

    {/* 55+ Doubles */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        TBC
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          55+ Doubles
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          Court 2
        </span>
        <span className={"px-2 py-0.5 rounded bg-light-surface-container border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant"}>
          TBC
        </span>
      </div>
    </div>


       <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
         13:00 - 14:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
       Lunch for Players, Coaches and Staff (staggered as per coupons)


        </span>
      
      </div>
    </div>

        <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        13:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Final match commence
        </span>
      
      </div>
    </div>

      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        16:00 - 17:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Master Class Tennis Clinic 'The Winning Mindset'
        </span>
      
      </div>
    </div>

 <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        17:00 - 17:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Hit Out & Rally Challenge

        </span>
      
      </div>
    </div>

     <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        17:40 - 18:00
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          	Networking & Dedicated Photo Session

        </span>
      
      </div>
    </div>

      <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        18:00 - 18:30
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Fireside Chat - Interactive session


        </span>
      
      </div>
    </div>

       <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-48"}>
        18:45
      </span>
      <div className={"flex flex-wrap items-center gap-2"}>
        <span data-design-text-token={"body-md"} className={"font-body text-body-md font-semibold text-light-on-surface"}>
          Awards Ceremony to be followed by High Tea


        </span>
      
      </div>
    </div>

    {/* Special Session & Closing Note */}
    <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
      <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
        Following the finals, a Special Interaction Session with <strong>Mr. Dragan Bukumirovic</strong> will be organised, featuring on-court tennis drills, followed by an interactive Parent–Player Engagement Session.

        The detailed schedule for these sessions, along with the Sports Presentation Ceremony, will be confirmed separately.

        The programme will conclude with High Tea for all invited guests, players, parents and participants.
      </span>
    </div>

  </div>
</div>

            </div>
            
          </section>

{/* ===== Separate Note / Disclaimer Section ===== */}
<section
  id={"schedule-note"}
  className={"py-section max-w-7xl mx-auto px-gutter-md md:px-page-margin scroll-mt-[96px]"}
>
  <div
    className={
      "relative p-gutter-md pl-gutter-lg rounded-md " +
      "bg-red-50 border border-red-200 border-l-4 border-l-red-500 " +
      "flex flex-col sm:flex-row sm:items-start gap-gutter-sm sm:gap-gutter-lg " +
      "shadow-[0_4px_20px_-12px_rgba(239,68,68,0.35)]"
    }
  >
    {/* Icon + label */}
    <span
      className={
        "inline-flex items-center gap-1.5 shrink-0 sm:w-40 " +
        "font-mono text-mono-sm md:text-title-md font-semibold text-red-600 tabular-nums"
      }
    >
      <span className={"material-symbols-outlined text-title-md leading-none"} aria-hidden={"true"}>
        info
      </span>
      Note :
    </span>

    {/* Body text (unchanged) */}
    <span
      data-design-text-token={"body-md"}
      className={"font-body text-body-md text-light-on-surface leading-relaxed"}
    >
      This is a tentative match schedule prepared for planning purposes. The schedule for positional and placement matches will be finalised after reviewing the total number of entries received in each category.

      The court allocation for each category is also subject to change, depending on scheduling requirements and tournament operations. Any changes will be communicated accordingly.
    </span>
  </div>
</section>
{/* /////////////////// */}

{/*///// Special Attraction ///// */}

{/* ============================================================
    PART 1: SPECIAL ATTRACTION – TENNIS ICON APPEARANCE (DARK)
    ============================================================ */}
<section
  id={"special-attraction"}
  className={
    "relative bg-light-primary-container text-light-on-primary overflow-hidden " +
    "scroll-mt-[96px] py-section lg:py-section-lg"
  }
>
  {/* Subtle gold court lines */}
  <svg
    className={"absolute inset-0 w-full h-full text-gold opacity-[0.05] pointer-events-none"}
    viewBox="0 0 1200 600"
    fill="none"
    aria-hidden={"true"}
  >
    <rect x="150" y="60" width="900" height="480" stroke="currentColor" strokeWidth="2" />
    <rect x="240" y="150" width="720" height="300" stroke="currentColor" strokeWidth="2" />
    <line x1="600" y1="60" x2="600" y2="540" stroke="currentColor" strokeWidth="2" />
    <line x1="150" y1="300" x2="1050" y2="300" stroke="currentColor" strokeWidth="2" />
  </svg>

  {/* Ambient gold glow */}
  <div
    aria-hidden={"true"}
    className={
      "pointer-events-none absolute -top-24 right-10 w-96 h-96 rounded-full " +
      "bg-gold/15 blur-[120px]"
    }
  />

  <div className={"w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin relative"}>

    {/* Header */}
    <div className={"flex flex-col items-center text-center max-w-3xl mx-auto mb-section"}>
      <span
        className={
          "inline-flex items-center gap-2 px-gutter-sm py-gutter-xs " +
          "rounded-full bg-gold/15 border border-gold/40 mb-gutter-md"
        }
      >
        <IconVipStar className={"w-4 h-4 text-gold"} />
        <span
          data-design-text-token={"label-sm"}
          className={"font-label text-label-sm uppercase tracking-widest text-gold"}
        >
          Special Attraction 
        </span>
        <IconVipStar className={"w-4 h-4 text-gold"} />

      </span>

      <h2
        data-design-text-token={"display-md"}
        className={"font-headline text-display-md leading-tight text-balance text-light-on-primary"}
      >
        An Exclusive Tennis Experience with{" "}
        <span className={"text-gold"}>Mr. Dragan Bukumirovic</span>
      </h2>

      <p
        data-design-text-token={"body-lg"}
        className={"font-body text-body-lg text-light-on-primary-container mt-gutter-sm mb-0 max-w-2xl text-pretty"}
      >
        Special Guest of Honour · Director of Tennis (High Performance Programme) <br /> at Rohan Bopanna Tennis Academy (RBTA), Bengaluru
      </p>
    </div>

    {/* Spotlight Card */}
    <div
      className={
        "relative max-w-5xl mx-auto rounded-2xl " +
        "bg-light-primary/5 border border-gold/30 " +
        "shadow-[0_24px_60px_-20px_rgba(212,175,55,0.35)] " +
        "p-gutter-md md:p-gutter-lg overflow-hidden"
      }
    >
      <span className={"absolute inset-x-0 top-0 h-1 bg-gold"} aria-hidden={"true"} />

      <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"}>

        {/* Left: Monogram / VIP Badge */}
        <div className={"lg:col-span-4 flex flex-col items-center text-center"}>
       <div
  className={
    "relative flex items-center justify-center w-36 h-36 rounded-full " +
    "bg-gradient-to-br from-gold/30 via-gold/10 to-transparent " +
    "border-2 border-gold shadow-[0_0_40px_-8px_rgba(212,175,55,0.6)]"
  }
>
  <img
    src={Dargan}
    alt="Guest of Honour"
    className="w-full h-full rounded-full object-cover"
  />

  <span
    className={
      "absolute -bottom-2 px-gutter-sm py-0.5 rounded-full " +
      "bg-gold text-light-primary font-label text-label-sm font-bold uppercase tracking-widest " +
      "shadow-md whitespace-nowrap"
    }
  >
    Guest of Honour
  </span>
</div>

          <div
            className={
              "mt-gutter-md inline-flex items-center gap-2 px-gutter-sm py-gutter-xs " +
              "rounded-full bg-white/5 border border-white/15 " +
              "font-label text-label-sm uppercase tracking-widest text-light-on-primary"
            }
          >
            <IconCalendar className={"w-4 h-4 text-gold"} />
            17 January, 2027
          </div>
        </div>

        {/* Right: Details */}
        <div className={"lg:col-span-8 flex flex-col gap-gutter-md"}>

          <div>
            <span
              className={
                "inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full " +
                "bg-gold/15 border border-gold/40 " +
                "font-label text-label-sm font-bold uppercase tracking-wider text-gold mb-2"
              }
            >
              <IconTennisBall className={"w-4 h-4"} />
              Tennis Director – High Performance Programme
            </span>
            <h3
              data-design-text-token={"headline-lg"}
              className={"font-headline text-title-xl md:text-display-md leading-tight text-light-on-primary m-0"}
            >
              Mr. Dragan Bukumirovic
            </h3>
            <p
              data-design-text-token={"body-md"}
              className={"font-body text-body-md text-gold mt-1 mb-0 font-medium"}
            >
              Rohan Bopanna Tennis Academy (RBTA), Bengaluru
            </p>
          </div>

          <div className={"h-px w-full bg-light-on-primary-container/15"} aria-hidden={"true"} />

          <div className={"flex flex-col gap-gutter-sm"}>
            <p
              data-design-text-token={"body-lg"}
              className={"font-body text-body-lg text-light-on-primary leading-relaxed text-pretty m-0"}
            >
              The championship will welcome{" "}
              <strong className={"text-gold"}>Mr. Dragan Bukumirovic</strong> as the Special
              Guest of Honour on <strong className={"text-light-on-primary"}>17 January, 2027 (Sunday)</strong>.
            </p>

            <p
              data-design-text-token={"body-md"}
              className={"font-body text-body-md text-light-on-primary-container leading-relaxed text-pretty m-0"}
            >
              An accomplished Serbian tennis coach associated with the Rohan Bopanna Tennis
              Academy, he brings valuable high-performance coaching experience and insights into
              competitive tennis development.
            </p>

            <p
              data-design-text-token={"body-md"}
              className={"font-body text-body-md text-light-on-primary-container leading-relaxed text-pretty m-0"}
            >
              His presence will offer players, parents and the wider tennis community an
              opportunity to engage with professional coaching perspectives and learn more about
              the journey of developing as a competitive tennis player.
            </p>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

{/* ============================================================
    PART 2: THE TOURNAMENT EXPERIENCE – TAKEAWAYS (WHITE)
    ============================================================ */}
<section
      id={"tournament-experience"}
      className={"relative bg-white text-slate-900 overflow-hidden scroll-mt-[96px] py-section lg:py-section-lg"}
    >
      {/* Animation keyframes */}
      <style>{FEATURED_ANIMATIONS}</style>

      <div className={"w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin relative"}>

        {/* Header */}
        <div className={"flex flex-col items-center text-center max-w-2xl mx-auto mb-section"}>
          <span
            className={
              "inline-flex items-center gap-2 px-gutter-sm py-gutter-xs " +
              "rounded-full bg-gold/10 border border-gold/30 mb-gutter-md"
            }
          >
            <IconVipStar className={"w-4 h-4 text-gold"} />
            <span
              data-design-text-token={"label-sm"}
              className={"font-label text-label-sm uppercase tracking-widest text-gold"}
            >
              The Tournament Experience – Takeaways
            </span>
          </span>

          <h2
            data-design-text-token={"display-md"}
            className={"font-headline text-display-md leading-tight text-balance text-slate-900"}
          >
            More Than Just a <span className={"text-gold"}>Tennis Tournament</span>
          </h2>

          <p
            data-design-text-token={"body-md"}
            className={"font-body text-body-md text-slate-600 mt-gutter-sm mb-0 max-w-xl text-pretty"}
          >
            Every participant will be part of an experience designed to celebrate sporting
            achievement, encourage personal growth and create lasting memories.
          </p>

          <div className={"mt-gutter-md h-1 w-24 bg-gold rounded-full"} aria-hidden={"true"} />
        </div>

        {/* Takeaways Grid */}
        <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md"}>

          {EXPERIENCE_TAKEAWAYS.map((item, idx) => {
            const Icon = item.Icon;
            const isFeatured = Boolean(item.featured);
            const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];

            return (
              <div
                key={item.title}
                className={
                  "group relative overflow-hidden flex flex-col p-gutter-lg rounded-xl transition-all duration-300 " +
                  (isFeatured
                    ? "featured-card bg-gradient-to-br from-amber-200 via-yellow-100 to-orange-200 border-2 border-amber-500 ring-2 ring-amber-400/60 "
                    : `${accent.cardBg} border ${accent.border} shadow-[0_4px_20px_-8px_rgba(15,23,42,0.1)] ${accent.hover} hover:-translate-y-1 `)
                }
              >
                {/* Colorful top bar */}
                <span
                  aria-hidden={"true"}
                  className={
                    "absolute inset-x-0 top-0 h-1.5 " +
                    (isFeatured
                      ? "bg-gradient-to-r from-amber-600 via-amber-400 to-orange-600"
                      : `bg-gradient-to-r ${accent.bar}`)
                  }
                />

                {/* Pulsing ring overlay — sirf featured card */}
                {isFeatured && (
                  <span
                    aria-hidden={"true"}
                    className={
                      "featured-ring pointer-events-none absolute inset-0 rounded-xl " +
                      "border-2 border-amber-500/70"
                    }
                  />
                )}

                {/* Shimmer sweep — sirf featured card */}
                {isFeatured && (
                  <span
                    aria-hidden={"true"}
                    className={
                      "pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
                    }
                  >
                    <span
                      className={
                        "featured-shimmer absolute top-0 left-0 h-full w-1/2 " +
                        "bg-gradient-to-r from-transparent via-white/80 to-transparent " +
                        "-skew-x-12"
                      }
                    />
                  </span>
                )}

                {/* Icon */}
                <span
                  className={
                    "inline-flex items-center justify-center w-12 h-12 rounded-xl mb-gutter-md text-white transition-transform duration-300 " +
                    (isFeatured
                      ? "featured-icon bg-gradient-to-br from-amber-600 via-amber-500 to-orange-600 shadow-[0_10px_24px_-6px_rgba(180,130,0,0.95)] ring-2 ring-amber-300/70 "
                      : `${accent.iconBg} ${accent.iconShadow} group-hover:scale-110 `)
                  }
                  aria-hidden={"true"}
                >
                  <Icon className={"w-6 h-6"} />
                </span>

                {/* Title */}
                <h3
                  data-design-text-token={"headline-sm"}
                  className={
                    "font-headline text-title-lg leading-tight m-0 mb-gutter-xs " +
                    (isFeatured ? "text-black font-bold" : "text-slate-900")
                  }
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  data-design-text-token={"body-sm"}
                  className={
                    "font-body text-body-sm leading-relaxed m-0 " +
                    (isFeatured ? "text-slate-800" : "text-slate-600")
                  }
                >
                  {item.highlight ? (
                    <>
                      {item.text}{" "}
                      <strong
                        className={
                          "font-headline text-title-xl font-extrabold align-baseline mx-1 " +
                          "text-black bg-amber-300/70 px-2 py-0.5 rounded-md " +
                          "shadow-[0_4px_12px_-4px_rgba(180,130,0,0.8)] " +
                          "inline-block"
                        }
                      >
                        {item.highlight}
                      </strong>{" "}
                      {item.highlightSuffix}
                    </>
                  ) : (
                    item.text
                  )}
                </p>
              </div>
            );
          })}

        </div>

      </div>
</section>
        {/* ////// */}

                    {/* SPONSORS / SPONSORSHIP SECTION (5 Images) */}
          <section
            id={"sponsors"}
            className={"bg-light-surface py-section scroll-mt-[96px]"}
          >
            <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>

              {/* Section Header */}
              <div className={"flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                    Partners &amp; Sponsors
                  </span>
                  <h2
                    data-design-text-token={"display-md"}
                    className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface"}
                  >
                    Our Partners
                  </h2>
                </div>
                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant max-w-md"}>
                  Proudly supported by organisations committed to developing tennis and empowering young athletes across Chhattisgarh.
                </p>
              </div>

              {/* 5 Sponsor Images Grid */}
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch"}>

                {/* Sponsor 1 */}
              <a
  href="https://www.konoike.net/en/"
  target="_blank"
  rel="noopener noreferrer"
  className="h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm cursor-pointer hover:shadow-md transition-shadow"
>
  <div className="w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center">
    <img
      src={konoke}
      alt="Sponsor 1 - FSNL-KONOIKE"
      className="w-full h-full object-contain p-gutter-xs"
    />
  </div>
</a>

                {/* Sponsor 2 */}
            <a
  href="https://www.fsnl.co.in/"
  target="_blank"
  rel="noopener noreferrer"
  className="h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm cursor-pointer hover:shadow-md transition-shadow"
>
  <div className="w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center">
    <img
      src={FSNL}
      alt="Sponsor 2 - FSNL"
      className="w-full h-full object-contain p-gutter-xs"
    />
  </div>
</a>

                {/* Sponsor 3 */}
            <a
  // href="https://example.com"
  // target="_blank"
  rel="noopener noreferrer"
  className="h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm cursor-pointer hover:shadow-md transition-shadow"
>
  <div className="w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center">
    <img
      src={CSTA}
      alt="Sponsor 3 - CSTA"
      className="w-full h-full object-contain p-gutter-xs"
    />
  </div>
</a>

                {/* Sponsor 4 */}
             <a
  // href="https://example.com"
  // target="_blank"
  rel="noopener noreferrer"
  className="h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm cursor-pointer hover:shadow-md transition-shadow"
>
  <div className="w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center">
    <img
      src={DDBTA}
      alt="Sponsor 4 - DDBTA"
      className="w-full h-full object-contain p-gutter-xs"
    />
  </div>
</a>

                {/* Sponsor 5 */}
           <a
  href="https://serveforlife.org.in"
  target="_blank"
  rel="noopener noreferrer"
  className="h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm sm:col-span-2 md:col-span-1 cursor-pointer hover:shadow-md transition-shadow"
>
  <div className="w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center">
    <img
      src={SFLWF}
      alt="Sponsor 5 - Serve For Life Welfare Foundation"
      className="w-full h-full object-contain p-gutter-xs"
    />
  </div>
</a>

              </div>
            </div>
          </section>

                     {/* 2025 EVENT SHOWCASE SECTION (Single Event + 3-Image Grid + Website Link) */}
          <section
            id={"Events"}
            className={"bg-light-surface-container-low border-y border-light-outline-variant py-section scroll-mt-[96px]"}
          >
            <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>

              {/* Section Header */}
              <div className={"flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                    Past Event • 2025 Season
                  </span>
                  <h2
                    data-design-text-token={"display-md"}
                    className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface"}
                  >
                    2025 Tournament Highlights
                  </h2>
                </div>
                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant max-w-md"}>
                  Relive the action, sportsmanship, and community bonds from our completed 2025 championship in Bhilai.
                </p>
              </div>

              {/* Main Single Event Grid */}
              <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"}>

                {/* Left: 3-Image Grid */}
                <div className={"lg:col-span-7 grid grid-cols-2 gap-gutter-sm h-80 sm:h-96 lg:h-auto lg:min-h-[420px]"}>
                  
                  {/* Main Large Image */}
                  <div className={"col-span-2 sm:col-span-1 sm:row-span-2 relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest"}>
                    <img
                      src={events25_3}
                        loading="lazy"
    decoding="async"
    fetchPriority="low"
                      alt={"FSNL-KONOIKE Invitational Tennis Tournament 2025 main court action"}
                      className={"w-full h-full object-cover"}
                    />
                    <div className={"absolute inset-0 bg-gradient-to-t from-light-primary-container/70 via-transparent to-transparent"}></div>
                    <span className={"absolute top-gutter-sm left-gutter-sm inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-gold text-light-primary"}>
                      <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>
                        20–21 Dec 2025
                      </span>
                    </span>
                  </div>

                  {/* Top Right Image */}
                  <div className={"relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest"}>
                    <img
                      src={events25_2}
                        loading="lazy"
    decoding="async"
    fetchPriority="low"
                      alt={"Players shaking hands at the net during 2025 tournament"}
                      className={"w-full h-full object-cover"}
                    />
                  </div>

                  {/* Bottom Right Image */}
                  <div className={"relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest"}>
                    <img
                      src={events25_1}
                        loading="lazy"
    decoding="async"
    fetchPriority="low"
                      alt={"Tennis player serving at BSP Tennis Complex Bhilai 2025"}
                      className={"w-full h-full object-cover"}
                    />
                  </div>
                </div>

                {/* Right: Event Info + Website Link */}
                <div className={"lg:col-span-5 flex flex-col"}>
                  <div className={"h-full p-gutter-xl rounded-lg bg-light-primary-container text-light-on-primary border border-gold/30 flex flex-col justify-between gap-gutter-lg"}>

                    <div className={"flex flex-col gap-gutter-md"}>
                      <div className={"flex items-center gap-gutter-xs"}>
                        <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                          emoji_events
                        </span>
                        <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                          Completed Event
                        </span>
                      </div>

                      <h3 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-light-on-primary"}>
                        FSNL–KONOIKE Invitational Tennis Tournament 2025
                      </h3>

                      <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container text-pretty"}>
                        Held at BSP Tennis Complex, Civic Center, Bhilai, the 2025 invitational brought together top tennis talent for high-level competition, unmatched sportsmanship, and memorable action on the court.
                      </p>

                      {/* Event Details List */}
                      <div className={"flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-on-primary-container/20"}>
                        <div className={"flex items-center gap-gutter-sm"}>
                          <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                            calendar_today
                          </span>
                          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                            20–21 December 2025
                          </span>
                        </div>
                        <div className={"flex items-center gap-gutter-sm"}>
                          <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                            location_on
                          </span>
                          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                            BSP Tennis Complex, Civic Center, Bhilai
                          </span>
                        </div>
                        <div className={"flex items-center gap-gutter-sm"}>
                          <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                            groups
                          </span>
                          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                            Organized by DDBTA – Smriti Nagar Tennis Academy, Bhilai
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Website Link CTA */}
                    <a
                      // href={"https://tennis-oxul4zalg-shivanshus-projects-22d1afa2.vercel.app/"}
                      target={"_blank"}
                      rel={"noreferrer"}
                      data-component-id={"button-gold"}
                      data-component-type={"button"}
                      data-component-variant={"secondary"}
                      className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change shrink-0"}
                    >
                      <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                        Visit 2025 Event Website
                      </span>
                      <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                        open_in_new
                      </span>
                    </a>

                  </div>
                </div>

              </div>
            </div>
          </section>




                    {/* TOURNAMENT DIRECTOR SECTION (Horizontal, Compact, Original Box Design + Gaps) */}
          <section className={"bg-light-surface py-gutter-xl px-gutter-md md:px-page-margin"}>
            <div className={"max-w-7xl mx-auto"}>
              <article
                className={
                  "rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-gutter-md md:p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md lg:gap-gutter-lg"
                }
              >
                {/* Left: Director Info Box (Original Highlighted Box Style) */}
                <div
                  className={
                    "p-gutter-md rounded-md bg-light-primary-container text-light-on-primary border border-gold/30 flex items-center gap-gutter-sm shrink-0"
                  }
                >
                  <span
                    className={
                      "w-10 h-10 rounded-full bg-gold text-light-primary flex items-center justify-center shrink-0"
                    }
                  >
                   <span
  className={
    "w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 border border-gold/30"
  }
>
  <img
    src={directorImg} // ya directorImg
    alt={"Rachna Sharma – Tournament Director"}
    className={"w-full h-full object-cover rounded-full"}
  />
</span>
                  </span>

                  <div className={"flex flex-col gap-0.5"}>
                    <span
                      data-design-text-token={"label-sm"}
                      className={"font-label text-label-sm uppercase text-gold"}
                    >
                      Tournament Director
                    </span>
                    <h2
                      data-design-text-token={"title-md"}
                      className={"font-headline text-title-md text-light-on-primary leading-tight"}
                    >
                      Rachna Sharma
                    </h2>
                    <span
                      data-design-text-token={"body-md"}
                      className={"font-body text-body-sm md:text-body-md text-light-on-primary-container"}
                    >
                      DDBTA – Smriti Nagar Tennis Academy, Bhilai & <br />
                      Serve For Life Welfare Foundation, Bhilai
                    </span>
                  </div>
                </div>

                {/* Right: 3 Contact Boxes Side-by-Side with Proper Gaps */}
                <div className={"grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm flex-1 lg:max-w-4xl"}>

                  {/* 1. Phone Box */}
                  <a
                    href={"tel:9303537600"}
                    className={
                      "p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-gold flex items-center gap-gutter-sm transition-colors duration-state-change ease-state-change"
                    }
                  >
                    <span
                      className={
                        "w-9 h-9 rounded-md bg-light-primary-container border border-gold/30 flex items-center justify-center text-gold shrink-0"
                      }
                    >
                      <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                        phone_in_talk
                      </span>
                    </span>
                    <div className={"flex flex-col min-w-0"}>
                      <span
                        data-design-text-token={"label-sm"}
                        className={"font-label text-label-sm uppercase text-light-secondary"}
                      >
                        Phone
                      </span>
                      <span className={"font-mono text-mono-sm text-light-on-surface font-semibold tabular-nums truncate"}>
                        +91-9303537600
                      </span>
                    </div>
                  </a>

                  {/* 2. Email Box */}
                  <a
                    href={"mailto:fsnlkonoiketennis@gmail.com"}
                    className={
                      "p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-gold flex items-center gap-gutter-sm transition-colors duration-state-change ease-state-change"
                    }
                  >
                    <span
                      className={
                        "w-9 h-9 rounded-md bg-light-primary-container border border-gold/30 flex items-center justify-center text-gold shrink-0"
                      }
                    >
                      <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                        mail
                      </span>
                    </span>
                    <div className={"flex flex-col min-w-0"}>
                      <span
                        data-design-text-token={"label-sm"}
                        className={"font-label text-label-sm uppercase text-light-secondary"}
                      >
                        Email
                      </span>
                      <span
                        data-design-text-token={"body-md"}
                        className={"font-body text-body-sm text-light-on-surface truncate"}
                      >
                        fsnlkonoiketennis@gmail.com
                      </span>
                    </div>
                  </a>

                  {/* 3. WhatsApp Box */}
                  <a
                    href={"https://wa.me/919303537600"}
                    target={"_blank"}
                    rel={"noreferrer"}
                    className={
                      "p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-gold flex items-center gap-gutter-sm transition-colors duration-state-change ease-state-change"
                    }
                  >
                    <span
                      className={
                        "w-9 h-9 rounded-md bg-light-primary-container border border-gold/30 flex items-center justify-center text-gold shrink-0"
                      }
                    >
                      <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                        chat
                      </span>
                    </span>
                    <div className={"flex flex-col min-w-0"}>
                      <span
                        data-design-text-token={"label-sm"}
                        className={"font-label text-label-sm uppercase text-light-secondary"}
                      >
                        WhatsApp
                      </span>
                      <span className={"font-mono text-mono-sm text-light-on-surface font-semibold tabular-nums truncate"}>
                        9303537600
                      </span>
                    </div>
                  </a>

                </div>
              </article>
            </div>
          </section>

          


          
        </main>

        <footer className={"bg-light-primary-container text-light-on-primary border-t border-gold/30 py-section"}>
          <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>

            {/* Top Footer Grid — same 12-col design */}
            <div className={"grid grid-cols-1 md:grid-cols-12 gap-gutter-xl"}>

              {/* Brand + Description + Venue + Socials */}
              <div className={"md:col-span-4 flex flex-col gap-gutter-md"}>
                <div className={"flex items-center gap-gutter-sm"}>
                  <span className={"w-8 h-8 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0"}>
  <img
    src={logo}
    alt={"FSNL–KONOIKE Logo"}
    className={"w-full h-full object-contain rounded-full"}
  />
</span>
                  <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary uppercase"}>
                    FSNL–KONOIKE Sport
                  </span>
                </div>

                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container max-w-sm"}>
                  Join Bhilai’s top tennis tournament and experience high-level competition, unmatched sportsmanship and memorable action on the court.
                </p>

                <div className={"flex items-start gap-gutter-xs"}>
                  <span className={"material-symbols-outlined text-gold text-title-md shrink-0"} aria-hidden={"true"}>
                    location_on
                  </span>
                  <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                    BSP Tennis Complex, Sector - 5, Bhilai
                  </span>
                </div>

                {/* Follow Us */}
                {/* <div className={"flex flex-col gap-gutter-xs pt-gutter-xs"}>
                  <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                    Follow us on →
                  </span>
                  <div className={"flex items-center gap-gutter-sm"}>
                    <a
                      href={"https://facebook.com"}
                      target={"_blank"}
                      rel={"noreferrer"}
                      aria-label={"Facebook"}
                      className={"w-9 h-9 rounded-full border border-gold/30 bg-light-primary flex items-center justify-center text-gold hover:border-gold transition-colors duration-state-change ease-state-change"}
                    >
                      <svg className={"w-4 h-4 fill-current"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99C18.34 21.13 22 16.99 22 12z"} />
                      </svg>
                    </a>
                    <a
                      href={"https://instagram.com/fsnlkonoiketennis"}
                      target={"_blank"}
                      rel={"noreferrer"}
                      aria-label={"Instagram"}
                      className={"w-9 h-9 rounded-full border border-gold/30 bg-light-primary flex items-center justify-center text-gold hover:border-gold transition-colors duration-state-change ease-state-change"}
                    >
                      <svg className={"w-4 h-4 fill-current"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"} />
                      </svg>
                    </a>
                    <a
                      href={"https://youtube.com"}
                      target={"_blank"}
                      rel={"noreferrer"}
                      aria-label={"YouTube"}
                      className={"w-9 h-9 rounded-full border border-gold/30 bg-light-primary flex items-center justify-center text-gold hover:border-gold transition-colors duration-state-change ease-state-change"}
                    >
                      <svg className={"w-4 h-4 fill-current"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"} />
                      </svg>
                    </a>
                  </div>
                  <span data-design-text-token={"mono-sm"} className={"font-mono text-mono-sm text-light-on-primary-container"}>
                    fsnlkonoiketennis
                  </span>
                </div> */}
              </div>

              {/* Quick Links */}
              <div className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                  Quick Links
                </span>
                <div className={"grid grid-cols-2 gap-x-gutter-md gap-y-gutter-xs"}>
                  <a href={"#championship-hero"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Home
                  </a>
                  <a href={"#about-championship"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    About Us
                  </a>
                  <a href={"#tournament-details"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Tournament
                  </a>
                  <a href={"#sponsors"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Our Partners
                  </a>
                  <a href={"#Events"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Events
                  </a>
                </div>
              </div>

              {/* Contact Info */}
              <div className={"md:col-span-2 flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                  Contact Info
                </span>
                <a href={"tel:9303537600"} className={"inline-flex items-center gap-gutter-xs font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                  <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                    phone_in_talk
                  </span>
                  <span>+91 9303537600</span>
                </a>
                <a href={"mailto:fsnlkonoiketennis@gmail.com"} className={"inline-flex items-center gap-gutter-xs font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors break-all"}>
                  <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                    mail
                  </span>
                  <span>fsnlkonoiketennis@gmail.com</span>
                </a>
                <span className={"inline-flex items-center gap-gutter-xs font-body text-body-md text-light-on-primary-container"}>
                  <span className={"material-symbols-outlined text-gold text-title-md"} aria-hidden={"true"}>
                    calendar_today
                  </span>
                  <span>13-17 January, 2027</span>
                </span>
              </div>

              {/* Copyright & Credits */}
              <div className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                 FSNL–KONOIKE Sport Chhattisgarh State Championship Tennis Tournament 2027
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                  Made with ❤️ by FSNLKonoike Sport
                </span>
             
              <span
  data-design-text-token={"body-md"}
  className={"font-body text-body-md text-light-on-primary-container text-center"}
>
  Organized by DDBTA – Smriti Nagar Tennis Academy, Bhilai

  <br />

  <span className={"block text-center font-bold"}>&amp;</span>

  Serve For Life Welfare Foundation, Bhilai
</span>
              </div>

            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}