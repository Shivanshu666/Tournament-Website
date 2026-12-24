import { useEffect, useRef, useState } from "react";
import logo from "./assets/logo.png";
import events25_1 from "./assets/et-25-1.jpg";
import events25_2 from "./assets/et-25-2.jpg";
import events25_3 from "./assets/et-25-3.jpg";
import directorImg from "./assets/rachna.png";

// navbar sections — kept outside the component so the array isn't recreated on every render
const NAV_SECTIONS = [
  { id: "championship-hero", label: "Overview" },
  { id: "kizuna", label: "Kizuna" },
  { id: "Events", label: "Events" },
  { id: "schedule", label: "Schedule" },
  { id: "sponsors", label: "sponsors" },
];

export default function App() {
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
        <div className={"bg-light-primary text-light-on-primary border-b border-light-outline-variant/20"}>
          <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm"}>
            <div className={"flex items-center gap-gutter-md"}>
              <span className={"inline-flex items-center gap-gutter-xs text-gold"}>
                <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                  sports_tennis
                </span>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>
                  Chhattisgarh State Championship
                </span>
              </span>
              <span
                data-design-text-token={"mono-sm"}
                className={"hidden sm:inline font-mono text-mono-sm text-light-on-primary-container tabular-nums"}
              >
                13–17 JANUARY 2027 • BHILAI TENNIS COMPLEX
              </span>
            </div>

            {/* <div className={"flex items-center gap-gutter-xs"} role={"group"} aria-label={"Language selection"}>
              <button type={"button"} data-lang={"EN"} className={"lang-btn px-gutter-sm py-0.5 rounded-sm bg-gold text-light-primary transition-colors duration-state-change ease-state-change"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>EN</span>
              </button>
              <button type={"button"} data-lang={"ES"} className={"lang-btn px-gutter-sm py-0.5 rounded-sm text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>ES</span>
              </button>
              <button type={"button"} data-lang={"FR"} className={"lang-btn px-gutter-sm py-0.5 rounded-sm text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>FR</span>
              </button>
              <button type={"button"} data-lang={"JP"} className={"lang-btn px-gutter-sm py-0.5 rounded-sm text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>JP</span>
              </button>
            </div> */}
          </div>
        </div>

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
                  FSNL–KONOIKE
                </span>
                <span
                  data-design-text-token={"label-sm"}
                  className={"hidden sm:block font-label text-label-sm uppercase text-gold"}
                >
                  Tennis Championship 2027
                </span>
              </div>
            </a>

            <nav aria-label={"Championship sections"} className={"hidden lg:flex items-center gap-gutter-lg"}>
              <a
                href={"#championship-hero"}
                data-nav-link={"championship-hero"}
                aria-current={activeSection === "championship-hero" ? "true" : undefined}
                onClick={(e) => handleNavClick(e, "championship-hero")}
                className={navLinkClass("championship-hero")}
              >
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                  Overview
                </span>
              </a>
              <a
                href={"#kizuna"}
                data-nav-link={"kizuna"}
                aria-current={activeSection === "kizuna" ? "true" : undefined}
                onClick={(e) => handleNavClick(e, "kizuna")}
                className={navLinkClass("kizuna")}
              >
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                  Kizuna
                </span>
              </a>
              <a
                href={"#core-values"}
                data-nav-link={"core-values"}
                aria-current={activeSection === "core-values" ? "true" : undefined}
                onClick={(e) => handleNavClick(e, "Events")}
                className={navLinkClass("Events")}
              >
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                  Events
                </span>
              </a>

                <a
                href={"#sponsors"}
                data-nav-link={"sponsors"}
                aria-current={activeSection === "sponsors" ? "true" : undefined}
                onClick={(e) => handleNavClick(e, "sponsors")}
                className={navLinkClass("sponsors")}
              >
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                  Sponsors
                </span>
              </a>


              <a
                href={"#schedule"}
                data-nav-link={"schedule"}
                aria-current={activeSection === "schedule" ? "true" : undefined}
                onClick={(e) => handleNavClick(e, "schedule")}
                className={navLinkClass("schedule")}
              >
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                  Schedule
                </span>
              </a>
            
            </nav>

            <div className={"flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0"}>
              {/* <button id={"search-toggle"} data-component-id={"button-icon"} data-component-type={"button"} data-component-variant={"icon"} type={"button"} aria-label={"Search Championship"} aria-expanded={"false"} aria-controls={"header-search-bar"} className={"inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-light-on-primary-container/30 bg-light-primary text-light-on-primary hover:border-gold transition-colors duration-state-change ease-state-change"}>
                <span className={"material-symbols-outlined text-title-md sm:text-title-lg"}>search</span>
              </button> */}

              <a
                href={"#academy-entry"}
                data-component-id={"button-gold"}
                data-component-type={"button"}
                data-component-variant={"secondary"}
                className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-sm sm:px-gutter-md md:px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change shrink-0"}
              >
                <span data-design-text-token={"label-lg"} className={"font-label text-label-sm sm:text-label-lg uppercase"}>
                  Register Now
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
              <div className={"lg:col-span-6 px-gutter-md md:px-page-margin py-section lg:py-section-lg flex flex-col justify-center gap-gutter-lg relative z-10"}>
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

                <h1
                  data-design-text-token={"display-lg"}
                  className={"font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"}
                >
                  FSNL–KONOIKE Chhattisgarh State Championship Tennis Tournament 2027
                </h1>

                <p
                  data-design-text-token={"body-lg"}
                  className={"font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty"}
                >
                  Presented in association with the District Durg – Bhilai Tennis Association and Serve For Life Welfare Foundation, Bhilai.
                </p>

                <div className={"flex flex-wrap items-center gap-gutter-md pt-gutter-xs"}>
                  <a
                    href={"#academy-entry"}
                    data-component-id={"button-gold"}
                    data-component-type={"button"}
                    data-component-variant={"secondary"}
                    className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change"}
                  >
                    <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                      sports_tennis
                    </span>
                    <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                      Register Now 
                    </span>
                  </a>

                  <a
                    href={"#Events"}
                    data-component-id={"button-with-icon"}
                    data-component-type={"button"}
                    data-component-variant={"with-icon"}
                    className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-light-on-primary-container/40 text-light-on-primary hover:border-gold transition-colors duration-state-change ease-state-change"}
                  >
                    <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                      Previous Event
                    </span>
                    <span className={"material-symbols-outlined text-title-md text-gold"} aria-hidden={"true"}>
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>

              <div className={"lg:col-span-6 relative h-72 sm:h-96 lg:h-auto lg:min-h-[calc(100vh-104px)]"}>
                <img
                  src={"/images/image_1.png"}
                  alt={"Championship outdoor royal blue tennis stadium court at twilight under golden floodlights"}
                  className={"w-full h-full object-cover"}
                />
                <div className={"absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-light-primary-container via-light-primary-container/30 to-transparent"}></div>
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
                  Official Slogan
                </span>
                <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  Kizuna (絆)
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                  Together in Sport — Unity &amp; Bonds
                </span>
              </div>

              <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
                  2027 Theme
                </span>
                <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  The Champions Within
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                  Courage, discipline &amp; heart
                </span>
              </div>
            </div>
          </section>

          <section id={"kizuna"} className={"py-section max-w-7xl mx-auto px-gutter-md md:px-page-margin scroll-mt-[96px]"}>
            <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
              <div className={"lg:col-span-7 flex flex-col gap-gutter-xl"}>
                <div className={"flex flex-col gap-gutter-md"}>
                  <div className={"flex items-center gap-gutter-sm"}>
                    <span className={"material-symbols-outlined text-light-secondary text-title-lg"} aria-hidden={"true"}>
                      handshake
                    </span>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                      Kizuna (絆) – Together in Sport
                    </span>
                  </div>
                  <h2
                    data-design-text-token={"display-md"}
                    className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance"}
                  >
                    Building Bonds Across Academies, Families, and Nations
                  </h2>
                  <p
                    data-design-text-token={"body-lg"}
                    className={"font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty"}
                  >
                    The slogan, Kizuna (絆), is a Japanese word representing connection, bonds, unity, and togetherness. It reflects the power of sport to bring players, families, communities, and nations together through a shared love of tennis.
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
                    This championship offers players from schools, clubs, and academies across Chhattisgarh an opportunity to showcase their talent, test themselves against strong competition, and represent their community with pride—while coaches and parents celebrate the effort, discipline, and courage behind every performance.
                  </p>
                </div>
              </div>

              <div className={"lg:col-span-5 flex flex-col gap-gutter-lg"}>
                <article
                  data-component-id={"card-elevated"}
                  data-component-type={"card"}
                  data-component-variant={"elevated"}
                  className={"rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"}
                >
                  <div className={"h-64 overflow-hidden"}>
                    <img
                      src={"/images/image_2.png"}
                      alt={"Tennis players shaking hands warmly at the net after a match in golden hour light"}
                      className={"w-full h-full object-cover"}
                    />
                  </div>
                  <div className={"p-gutter-lg flex flex-col gap-gutter-xs"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                      A Celebration of Tennis &amp; Community
                    </span>
                    <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                      Schools, Clubs &amp; Academies Across Chhattisgarh
                    </h3>
                    <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                      Every participant becomes an ambassador for respect, sportsmanship, and fair play.
                    </p>
                  </div>
                </article>

                <article
                  data-component-id={"card-elevated"}
                  data-component-type={"card"}
                  data-component-variant={"elevated"}
                  className={"rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"}
                >
                  <div className={"h-48 overflow-hidden"}>
                    <img
                      src={"/images/image_3.png"}
                      alt={"Tennis player serving on a royal blue hardcourt"}
                      className={"w-full h-full object-cover"}
                    />
                  </div>
                  <div className={"p-gutter-lg flex flex-col gap-gutter-xs"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
                      Championship Standard
                    </span>
                    <h3 data-design-text-token={"title-md"} className={"font-title text-title-md text-light-on-surface"}>
                      Professionally Organised State Competition
                    </h3>
                  </div>
                </article>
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
                      alt={"Players shaking hands at the net during 2025 tournament"}
                      className={"w-full h-full object-cover"}
                    />
                  </div>

                  {/* Bottom Right Image */}
                  <div className={"relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest"}>
                    <img
                      src={events25_1}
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
                      href={"https://fsnlkonoiketennis.com"}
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
                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container max-w-md"}>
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
                    Our Sponsorship Partners
                  </h2>
                </div>
                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant max-w-md"}>
                  Proudly supported by organisations committed to developing tennis and empowering young athletes across Chhattisgarh.
                </p>
              </div>

              {/* 5 Sponsor Images Grid */}
              <div className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch"}>

                {/* Sponsor 1 */}
                <article className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm"}>
                  <div className={"w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center"}>
                    <img
                      src={"/images/sponsor_1.png"}
                      alt={"Sponsor 1 - FSNL-KONOIKE"}
                      className={"w-full h-full object-contain p-gutter-xs"}
                    />
                  </div>
                  <div className={"flex flex-col items-center gap-gutter-xs text-center"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                      Title Sponsor
                    </span>
                    <span data-design-text-token={"title-md"} className={"font-headline text-title-md text-light-on-surface"}>
                      FSNL–KONOIKE
                    </span>
                  </div>
                </article>

                {/* Sponsor 2 */}
                <article className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm"}>
                  <div className={"w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center"}>
                    <img
                      src={"/images/sponsor_2.png"}
                      alt={"Sponsor 2"}
                      className={"w-full h-full object-contain p-gutter-xs"}
                    />
                  </div>
                  <div className={"flex flex-col items-center gap-gutter-xs text-center"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                      Co-Sponsor
                    </span>
                    <span data-design-text-token={"title-md"} className={"font-headline text-title-md text-light-on-surface"}>
                      Sponsor Partner
                    </span>
                  </div>
                </article>

                {/* Sponsor 3 */}
                <article className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm"}>
                  <div className={"w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center"}>
                    <img
                      src={"/images/sponsor_3.png"}
                      alt={"Sponsor 3"}
                      className={"w-full h-full object-contain p-gutter-xs"}
                    />
                  </div>
                  <div className={"flex flex-col items-center gap-gutter-xs text-center"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
                      Associate Sponsor
                    </span>
                    <span data-design-text-token={"title-md"} className={"font-headline text-title-md text-light-on-surface"}>
                      Sponsor Partner
                    </span>
                  </div>
                </article>

                {/* Sponsor 4 */}
                <article className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm"}>
                  <div className={"w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center"}>
                    <img
                      src={"/images/sponsor_4.png"}
                      alt={"Sponsor 4"}
                      className={"w-full h-full object-contain p-gutter-xs"}
                    />
                  </div>
                  <div className={"flex flex-col items-center gap-gutter-xs text-center"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                      Official Partner
                    </span>
                    <span data-design-text-token={"title-md"} className={"font-headline text-title-md text-light-on-surface"}>
                      Sponsor Partner
                    </span>
                  </div>
                </article>

                {/* Sponsor 5 */}
                <article className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-center justify-between gap-gutter-sm shadow-sm sm:col-span-2 md:col-span-1"}>
                  <div className={"w-full h-28 rounded overflow-hidden bg-light-surface-container-low flex items-center justify-center"}>
                    <img
                      src={"/images/sponsor_5.png"}
                      alt={"Sponsor 5"}
                      className={"w-full h-full object-contain p-gutter-xs"}
                    />
                  </div>
                  <div className={"flex flex-col items-center gap-gutter-xs text-center"}>
                    <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>
                      Supporting Partner
                    </span>
                    <span data-design-text-token={"title-md"} className={"font-headline text-title-md text-light-on-surface"}>
                      Sponsor Partner
                    </span>
                  </div>
                </article>

              </div>

              {/* Bottom Partner Banner */}
              <div className={"p-gutter-xl rounded-lg bg-light-primary-container text-light-on-primary border border-gold/30 flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"}>
                <div className={"flex flex-col gap-gutter-xs"}>
                  <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                    Sponsorship &amp; Collaboration
                  </span>
                  <h3 data-design-text-token={"headline-md"} className={"font-headline text-headline-md text-light-on-primary"}>
                    Partner With FSNL–KONOIKE Tennis Championship
                  </h3>
                  <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container max-w-2xl"}>
                    Support grassroots tennis in Bhilai and connect your brand with players, families, and sports enthusiasts across Chhattisgarh.
                  </p>
                </div>

                <a
                  href={"mailto:fsnlkonoiketennis@gmail.com"}
                  data-component-id={"button-gold"}
                  data-component-type={"button"}
                  data-component-variant={"secondary"}
                  className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change shrink-0"}
                >
                  <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>
                    handshake
                  </span>
                  <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>
                    Become a Sponsor
                  </span>
                </a>
              </div>

            </div>
          </section>

                 {/* TOURNAMENT SCHEDULE SECTION (2027 - 13 to 17 January) */}
          <section
            id={"schedule"}
            className={"bg-light-surface py-section scroll-mt-[96px]"}
          >
            <div className={"max-w-5xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>

              {/* Centered Section Header (Same as 2025 Schedule) */}
              <div className={"flex flex-col items-center text-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-lg"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>
                  Official Order of Play • 13–17 Jan 2027
                </span>
                <h2
                  data-design-text-token={"display-md"}
                  className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface"}
                >
                  Tournament Schedule 2027
                </h2>
                <span className={"w-20 h-1 bg-gold rounded-full"} aria-hidden={"true"}></span>
              </div>

              {/* WEDNESDAY 13 JANUARY 2027 */}
              <div className={"flex flex-col gap-gutter-md"}>
                <h3
                  data-design-text-token={"headline-md"}
                  className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
                >
                  Wednesday 13 January 2027
                </h3>

                <div className={"flex flex-col gap-gutter-sm"}>
                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      15:00 - 17:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Player Registration, Kit Distribution (T-shirt, Handbook &amp; Food Coupons)
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      18:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Pre-Event Press Conference &amp; Official Draw Ceremony
                    </span>
                  </div>
                </div>
              </div>

              {/* THURSDAY 14 JANUARY 2027 */}
              <div className={"flex flex-col gap-gutter-md"}>
                <h3
                  data-design-text-token={"headline-md"}
                  className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
                >
                  Thursday 14 January 2027
                </h3>

                <div className={"flex flex-col gap-gutter-sm"}>
                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      06:30+
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Players Arrival &amp; Warm-Up
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      07:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Welcome Announcement, Kizuna Address &amp; National Anthem
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      07:30
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      First Round Matches Commence (Singles &amp; Doubles)
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      10:00 - 10:30
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Snacks &amp; Refreshments for Players, Coaches &amp; Parents
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      11:00 onwards
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Round of 32 &amp; Round of 16 Match Play Continues
                    </span>
                  </div>
                </div>
              </div>

              {/* FRIDAY 15 JANUARY 2027 */}
              <div className={"flex flex-col gap-gutter-md"}>
                <h3
                  data-design-text-token={"headline-md"}
                  className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
                >
                  Friday 15 January 2027
                </h3>

                <div className={"flex flex-col gap-gutter-sm"}>
                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      07:00 onwards
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Pre-Quarter &amp; Quarter-Final Matches (Singles &amp; Doubles)
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      10:30 - 11:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Mid-Morning Refreshments &amp; Hydration Break
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      14:00 onwards
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Quarter-Finals &amp; Consolation Draw Matches
                    </span>
                  </div>
                </div>
              </div>

              {/* SATURDAY 16 JANUARY 2027 */}
              <div className={"flex flex-col gap-gutter-md"}>
                <h3
                  data-design-text-token={"headline-md"}
                  className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
                >
                  Saturday 16 January 2027
                </h3>

                <div className={"flex flex-col gap-gutter-sm"}>
                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      07:30 onwards
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Semi-Final Matches (Boys/Girls Singles &amp; Doubles)
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      13:00 onwards
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Mixed Doubles &amp; Academy Team Events
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      17:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Coaches &amp; Parents Interaction / Kizuna Community Evening
                    </span>
                  </div>
                </div>
              </div>

              {/* SUNDAY 17 JANUARY 2027 */}
              <div className={"flex flex-col gap-gutter-md"}>
                <h3
                  data-design-text-token={"headline-md"}
                  className={"font-headline text-headline-md text-light-on-surface uppercase border-b border-light-outline-variant pb-gutter-xs"}
                >
                  Sunday 17 January 2027
                </h3>

                <div className={"flex flex-col gap-gutter-sm"}>
                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      08:30 onwards
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Championship Finals (Singles &amp; Doubles)
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      15:30
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface"}>
                      Special Guest &amp; Dignitary Arrival / Exhibition Rally
                    </span>
                  </div>

                  <div className={"p-gutter-md rounded-md bg-light-primary-container text-light-on-primary border border-gold/30 flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg"}>
                    <span className={"font-mono text-mono-sm md:text-title-md font-semibold text-gold tabular-nums shrink-0 sm:w-40"}>
                      17:00
                    </span>
                    <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                      Prize Distribution, Awards &amp; Closing Ceremony
                    </span>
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
                      DDBTA – Smriti Nagar Tennis Academy, Bhilai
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
                        9303537600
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
                    FSNL–KONOIKE 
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
                    BSP Tennis Complex, Civic Center, Bhilai
                  </span>
                </div>

                {/* Follow Us */}
                <div className={"flex flex-col gap-gutter-xs pt-gutter-xs"}>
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
                </div>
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
                  <a href={"#kizuna"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    About
                  </a>
                  <a href={"#core-values"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Categories
                  </a>
                  <a href={"#schedule"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Schedule
                  </a>
                  <a href={"#sponsors"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Sponsors
                  </a>
                  <a href={"#gallery"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Gallery
                  </a>
                  <a href={"#academy-entry"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary transition-colors"}>
                    Contact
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
                  <span>9303537600</span>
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
                  <span>20-21 Dec., 2025</span>
                </span>
              </div>

              {/* Copyright & Credits */}
              <div className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>
                  Tournament
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                  Made with ❤️ by FSNLKonoike Tennis
                </span>
                <span data-design-text-token={"mono-sm"} className={"font-mono text-mono-sm text-light-on-primary-container"}>
                  © THE FSNL - KONOIKE Invitational Tennis Tournament 2025
                </span>
                <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                  Organized by DDBTA – Smriti Nagar Tennis Academy, Bhilai
                </span>
              </div>

            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}