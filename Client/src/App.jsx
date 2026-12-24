import { useEffect } from "react";

export default function App() {
  useEffect(() => {

    const ac = new AbortController();
    // Search toggle
    const searchToggle = document.getElementById('search-toggle');
    const searchClose = document.getElementById('search-close');
    const searchBar = document.getElementById('header-search-bar');
    const searchInput = document.getElementById('global-search-input');

    if (searchToggle && searchBar) {
      searchToggle.addEventListener('click', () => {
        const isHidden = searchBar.hasAttribute('hidden');
        if (isHidden) {
          searchBar.removeAttribute('hidden');
          searchToggle.setAttribute('aria-expanded', 'true');
          if (searchInput) searchInput.focus();
        } else {
          searchBar.setAttribute('hidden', '');
          searchToggle.setAttribute('aria-expanded', 'false');
        }
      }, { signal: ac.signal });
    }
    if (searchClose && searchBar) {
      searchClose.addEventListener('click', () => {
        searchBar.setAttribute('hidden', '');
        searchToggle.setAttribute('aria-expanded', 'false');
      }, { signal: ac.signal });
    }

    // Language switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        langBtns.forEach((b) => {
          b.classList.remove('bg-gold', 'text-light-primary');
          b.classList.add('text-light-on-primary-container');
        }, { signal: ac.signal });
        btn.classList.add('bg-gold', 'text-light-primary');
        btn.classList.remove('text-light-on-primary-container');
      });
    });

    // Schedule day tabs
    const dayTabs = document.querySelectorAll('.day-tab');
    const dayPanels = document.querySelectorAll('.day-panel');
    dayTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-day-tab');
        dayTabs.forEach((t) => {
          t.setAttribute('aria-selected', 'false');
          t.classList.remove('bg-light-primary-container', 'text-gold');
          t.classList.add('bg-light-surface-container-low', 'text-light-on-surface-variant');
        }, { signal: ac.signal });
        tab.setAttribute('aria-selected', 'true');
        tab.classList.add('bg-light-primary-container', 'text-gold');
        tab.classList.remove('bg-light-surface-container-low', 'text-light-on-surface-variant');

        dayPanels.forEach((panel) => {
          if (panel.getAttribute('data-day-panel') === target) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', '');
          }
        });
      });
    });

    // Academy registration form
    const academyForm = document.getElementById('academy-form');
    const academyStatus = document.getElementById('academy-status');
    if (academyForm && academyStatus) {
      academyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        academyStatus.removeAttribute('hidden');
      }, { signal: ac.signal });
    }
  
    return () => ac.abort();
  }, []);

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased">

  <div className={"min-h-[1024px] flex flex-col"} data-stitch-vh={"min-h-[1024px]===min-h-screen"}>

    
    <div className={"bg-light-primary text-light-on-primary border-b border-light-outline-variant/20"}>
      <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm"}>
        <div className={"flex items-center gap-gutter-md"}>
          <span className={"inline-flex items-center gap-gutter-xs text-gold"}>
            <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>sports_tennis</span>
            <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>Chhattisgarh State Championship</span>
          </span>
          <span data-design-text-token={"mono-sm"} className={"hidden sm:inline font-mono text-mono-sm text-light-on-primary-container tabular-nums"}>
            13–17 JANUARY 2027 • BHILAI TENNIS COMPLEX
          </span>
        </div>

        <div className={"flex items-center gap-gutter-xs"} role={"group"} aria-label={"Language selection"}>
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
        </div>
      </div>
    </div>

    
    <header className={"sticky top-0 z-30 bg-light-primary-container text-light-on-primary border-b border-gold/30"}>
      <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-lg"}>
        
        <a href={"#championship-hero"} className={"flex items-center gap-gutter-sm shrink-0"}>
          <span className={"w-9 h-9 rounded-full bg-gold flex items-center justify-center text-light-primary"}>
            <span className={"material-symbols-outlined text-title-lg"} style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden={"true"}>trophy</span>
          </span>
          <div className={"flex flex-col"}>
            <span data-design-text-token={"title-lg"} className={"font-headline text-title-md sm:text-title-lg tracking-wide text-light-on-primary leading-none"}>FSNL–KONOIKE</span>
            <span data-design-text-token={"label-sm"} className={"hidden sm:block font-label text-label-sm uppercase text-gold"}>Tennis Championship 2027</span>
          </div>
        </a>

        
        <nav aria-label={"Championship sections"} className={"hidden lg:flex items-center gap-gutter-lg"}>
          <a href={"#championship-hero"} className={"text-gold hover:text-gold-bright transition-colors duration-state-change ease-state-change"}>
            <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Overview</span>
          </a>
          <a href={"#kizuna"} className={"text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
            <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Kizuna</span>
          </a>
          <a href={"#core-values"} className={"text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
            <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Core Values</span>
          </a>
          <a href={"#schedule"} className={"text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
            <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Schedule</span>
          </a>
          <a href={"#academy-entry"} className={"text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change ease-state-change"}>
            <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Register</span>
          </a>
        </nav>

        
        <div className={"flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0"}>
          <button id={"search-toggle"} data-component-id={"button-icon"} data-component-type={"button"} data-component-variant={"icon"} type={"button"} aria-label={"Search Championship"} aria-expanded={"false"} aria-controls={"header-search-bar"} className={"inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-light-on-primary-container/30 bg-light-primary text-light-on-primary hover:border-gold transition-colors duration-state-change ease-state-change"}>
            <span className={"material-symbols-outlined text-title-md sm:text-title-lg"}>search</span>
          </button>

          <a href={"#academy-entry"} data-component-id={"button-gold"} data-component-type={"button"} data-component-variant={"secondary"} className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-sm sm:px-gutter-md md:px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change shrink-0"}>
            <span data-design-text-token={"label-lg"} className={"font-label text-label-sm sm:text-label-lg uppercase"}>Register Now</span>
          </a>
        </div>
      </div>

      
      <div id={"header-search-bar"} hidden className={"border-t border-light-on-primary-container/20 bg-light-primary"}>
        <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center gap-gutter-md"}>
          <span className={"material-symbols-outlined text-gold text-title-lg"} aria-hidden={"true"}>search</span>
          <input type={"search"} id={"global-search-input"} placeholder={"Search championship details, Bhilai Tennis Complex, or core values..."} className={"w-full bg-transparent border-0 text-light-on-primary placeholder:text-light-on-primary-container font-body text-body-lg focus:ring-0"} />
          <button type={"button"} id={"search-close"} className={"text-light-on-primary-container hover:text-light-on-primary"}>
            <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>Close</span>
          </button>
        </div>
      </div>
    </header>

    <main className={"flex-1"}>
      
      <section id={"championship-hero"} className={"relative bg-light-primary-container text-light-on-primary overflow-hidden"}>
        <div className={"max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center"}>
          <div className={"lg:col-span-6 px-gutter-md md:px-page-margin py-section lg:py-section-lg flex flex-col gap-gutter-lg relative z-10"}>
            <div className={"flex flex-wrap items-center gap-gutter-sm"}>
              <span data-component-id={"badge-gold"} data-component-type={"badge"} data-component-variant={"status"} role={"status"} className={"inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-gold text-light-primary"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>13–17 Jan 2027</span>
              </span>
              <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-vibrant-blue"}>
                Bhilai Tennis Complex • Sector 5
              </span>
            </div>

            <h1 data-design-text-token={"display-lg"} className={"font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"}>
              FSNL–KONOIKE Chhattisgarh State Championship Tennis Tournament 2027
            </h1>

            <p data-design-text-token={"body-lg"} className={"font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty"}>
              Presented in association with the District Durg – Bhilai Tennis Association and Serve For Life Welfare Foundation, Bhilai.
            </p>

            <div className={"flex flex-wrap items-center gap-gutter-md pt-gutter-xs"}>
              <a href={"#academy-entry"} data-component-id={"button-gold"} data-component-type={"button"} data-component-variant={"secondary"} className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-gold text-light-primary hover:bg-gold-bright transition-colors duration-state-change ease-state-change"}>
                <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>sports_tennis</span>
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Register Academy</span>
              </a>

              <a href={"#core-values"} data-component-id={"button-with-icon"} data-component-type={"button"} data-component-variant={"with-icon"} className={"inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-light-on-primary-container/40 text-light-on-primary hover:border-gold transition-colors duration-state-change ease-state-change"}>
                <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Our Core Values</span>
                <span className={"material-symbols-outlined text-title-md text-gold"} aria-hidden={"true"}>arrow_forward</span>
              </a>
            </div>
          </div>

          <div className={"lg:col-span-6 h-72 sm:h-96 lg:h-[520px] relative"}>
            <img src={"/images/image_1.png"} alt={"Championship outdoor royal blue tennis stadium court at twilight under golden floodlights"} className={"w-full h-full object-cover"} />
            <div className={"absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-light-primary-container via-light-primary-container/30 to-transparent"}></div>
          </div>
        </div>
      </section>

      
      <section className={"bg-light-surface-container-low border-b border-light-outline-variant py-gutter-xl"}>
        <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"}>
          <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
            <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>Tournament Dates</span>
            <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>13–17 January 2027</span>
            <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>Five days of championship tennis</span>
          </div>

          <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
            <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>Championship Venue</span>
            <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>Bhilai Tennis Complex</span>
            <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>Sector 5, Bhilai, Chhattisgarh</span>
          </div>

          <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
            <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>Official Slogan</span>
            <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>Kizuna (絆)</span>
            <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>Together in Sport — Unity &amp; Bonds</span>
          </div>

          <div className={"h-full p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"}>
            <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>2027 Theme</span>
            <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>The Champions Within</span>
            <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>Courage, discipline &amp; heart</span>
          </div>
        </div>
      </section>

      
      <section id={"kizuna"} className={"py-section max-w-7xl mx-auto px-gutter-md md:px-page-margin"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"}>
          
          <div className={"lg:col-span-7 flex flex-col gap-gutter-xl"}>
            <div className={"flex flex-col gap-gutter-md"}>
              <div className={"flex items-center gap-gutter-sm"}>
                <span className={"material-symbols-outlined text-light-secondary text-title-lg"} aria-hidden={"true"}>handshake</span>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>Kizuna (絆) – Together in Sport</span>
              </div>
              <h2 data-design-text-token={"display-md"} className={"font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance"}>
                Building Bonds Across Academies, Families, and Nations
              </h2>
              <p data-design-text-token={"body-lg"} className={"font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty"}>
                The slogan, Kizuna (絆), is a Japanese word representing connection, bonds, unity, and togetherness. It reflects the power of sport to bring players, families, communities, and nations together through a shared love of tennis.
              </p>
            </div>

            <div className={"p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md"}>
              <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>Championship Theme</span>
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
            <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"}>
              <div className={"h-64 overflow-hidden"}>
                <img src={"/images/image_2.png"} alt={"Tennis players shaking hands warmly at the net after a match in golden hour light"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"p-gutter-lg flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>A Celebration of Tennis &amp; Community</span>
                <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-surface"}>
                  Schools, Clubs &amp; Academies Across Chhattisgarh
                </h3>
                <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                  Every participant becomes an ambassador for respect, sportsmanship, and fair play.
                </p>
              </div>
            </article>

            <article data-component-id={"card-elevated"} data-component-type={"card"} data-component-variant={"elevated"} className={"rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"}>
              <div className={"h-48 overflow-hidden"}>
                <img src={"/images/image_3.png"} alt={"Tennis player serving on a royal blue hardcourt"} className={"w-full h-full object-cover"} />
              </div>
              <div className={"p-gutter-lg flex flex-col gap-gutter-xs"}>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-tertiary"}>Championship Standard</span>
                <h3 data-design-text-token={"title-md"} className={"font-title text-title-md text-light-on-surface"}>
                  Professionally Organised State Competition
                </h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section id={"core-values"} className={"bg-light-primary-container text-light-on-primary py-section"}>
        <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl"}>
          <div className={"flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-on-primary-container/20 pb-gutter-md"}>
            <div className={"flex flex-col gap-gutter-xs"}>
              <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>Championship Charter</span>
              <h2 data-design-text-token={"display-md"} className={"font-headline text-display-md-mobile md:text-display-md text-light-on-primary"}>
                Our Core Values
              </h2>
            </div>
            <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container max-w-md"}>
              These values shape not only the athletes we become, but also the people we aspire to be.
            </p>
          </div>

          <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"}>
            <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
              <span className={"material-symbols-outlined text-title-lg text-gold"} aria-hidden={"true"}>verified</span>
              <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>Sportsmanship &amp; Fair Play</h3>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                Competing with integrity, humility, and respect for the spirit of the game.
              </p>
            </article>

            <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
              <span className={"material-symbols-outlined text-title-lg text-gold"} aria-hidden={"true"}>diversity_3</span>
              <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>Respect</h3>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                Showing respect for ourselves, our opponents, officials, and the legacy of tennis.
              </p>
            </article>

            <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
              <span className={"material-symbols-outlined text-title-lg text-gold"} aria-hidden={"true"}>balance</span>
              <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>Honesty &amp; Integrity</h3>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                Doing what is right even when no one is watching—making honest calls even when an official is not present.
              </p>
            </article>

            <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm"}>
              <span className={"material-symbols-outlined text-title-lg text-vibrant-blue"} aria-hidden={"true"}>bolt</span>
              <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>Resilience</h3>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>
                Learning from challenges and setbacks, and finding the determination to keep improving.
              </p>
            </article>

            <article className={"h-full p-gutter-lg rounded-md bg-light-primary border border-gold/30 flex flex-col gap-gutter-sm md:col-span-2 lg:col-span-2"}>
              <span className={"material-symbols-outlined text-title-lg text-vibrant-blue"} aria-hidden={"true"}>groups</span>
              <h3 data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>Leadership &amp; Teamwork</h3>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container text-balance"}>
                Encouraging others, supporting our Chhattisgarh tennis community, and leading by example—both on and off the court.
              </p>
            </article>
          </div>
        </div>
      </section>

      
      <section id={"schedule"} className={"py-section max-w-7xl mx-auto px-gutter-md md:px-page-margin"}>
        <div className={"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl"}>
          
          <div className={"lg:col-span-7 flex flex-col gap-gutter-lg"}>
            <div className={"flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm"}>
              <h2 data-design-text-token={"headline-lg"} className={"font-headline text-headline-lg text-light-on-surface"}>
                Championship Schedule
              </h2>
              <span data-design-text-token={"mono-sm"} className={"font-mono text-mono-sm text-light-on-surface-variant"}>13–17 JAN 2027</span>
            </div>

            <div className={"p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col items-start gap-gutter-md"}>
              <div className={"inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container text-gold"}>
                <span className={"material-symbols-outlined text-title-md"} aria-hidden={"true"}>schedule</span>
                <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase"}>13–17 January 2027</span>
              </div>
              <h3 data-design-text-token={"headline-md"} className={"font-headline text-headline-md text-light-on-surface"}>
                Schedule to be announced
              </h3>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant max-w-prose"}>
                All tournament sessions will be hosted at Bhilai Tennis Complex, Sector 5, Bhilai. Official order of play and reporting details will be shared with registered academies, schools, and clubs ahead of the championship.
              </p>
            </div>
          </div>

          
          <div id={"academy-entry"} className={"lg:col-span-5"}>
            <div className={"p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-md"}>
              <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-light-secondary"}>Participant Registration</span>
              <h2 data-design-text-token={"headline-md"} className={"font-headline text-headline-md text-light-on-surface"}>
                Enter Your Academy or Club
              </h2>
              <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-surface-variant"}>
                Open to schools, tennis academies, and clubs across Chhattisgarh. Receive official championship updates once the schedule is announced for Bhilai Tennis Complex.
              </p>

              <form id={"academy-form"} className={"flex flex-col gap-gutter-md pt-gutter-xs"}>
                <label data-component-id={"input-field-text"} data-component-type={"input-field"} data-component-variant={"text"} className={"flex flex-col gap-gutter-xs"}>
                  <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-light-on-surface"}>Player or Academy Name</span>
                  <input type={"text"} required placeholder={"e.g., Bhilai Steel City Tennis Academy"} className={"w-full px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary-container focus:ring-1 focus:ring-gold"} />
                </label>

                <label data-component-id={"input-field-icon"} data-component-type={"input-field"} data-component-variant={"with-icon"} className={"flex flex-col gap-gutter-xs"}>
                  <span data-design-text-token={"label-lg"} className={"font-label text-label-lg text-light-on-surface"}>Coach or Contact Email</span>
                  <div className={"relative flex items-center"}>
                    <span className={"material-symbols-outlined absolute left-gutter-md text-light-on-surface-variant text-title-md"} aria-hidden={"true"}>mail</span>
                    <input type={"email"} required placeholder={"coach@academy.in"} inputmode={"email"} className={"w-full pl-10 pr-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary-container focus:ring-1 focus:ring-gold"} />
                  </div>
                </label>

                <button type={"submit"} data-component-id={"button-primary"} data-component-type={"button"} data-component-variant={"primary"} className={"w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container hover:opacity-90 transition-opacity duration-state-change ease-state-change"}>
                  <span data-design-text-token={"label-lg"} className={"font-label text-label-lg uppercase"}>Request Entry Information</span>
                </button>
                <p id={"academy-status"} hidden data-design-text-token={"body-md"} className={"font-body text-body-md text-light-tertiary"}>
                  This form is not connected yet, so nothing was sent. The District Durg – Bhilai Tennis Association desk will send championship updates once the schedule is announced.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>

    
    <footer className={"bg-light-primary-container text-light-on-primary border-t border-gold/30 py-section"}>
      <div className={"max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl"}>
        <div className={"md:col-span-5 flex flex-col gap-gutter-sm"}>
          <div className={"flex items-center gap-gutter-sm"}>
            <span className={"w-8 h-8 rounded-full bg-gold flex items-center justify-center text-light-primary"}>
              <span className={"material-symbols-outlined text-title-md"} style={{"fontVariationSettings": "'FILL' 1"}} aria-hidden={"true"}>trophy</span>
            </span>
            <span data-design-text-token={"title-lg"} className={"font-headline text-title-lg text-light-on-primary"}>FSNL–KONOIKE</span>
          </div>
          <p data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container max-w-sm"}>
            Chhattisgarh State Championship Tennis Tournament 2027 — Kizuna (絆): Together in Sport.
          </p>
        </div>

        <div className={"md:col-span-2 flex flex-col gap-gutter-xs"}>
          <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>Championship</span>
          <a href={"#championship-hero"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary"}>Overview</a>
          <a href={"#kizuna"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary"}>Kizuna (絆)</a>
          <a href={"#core-values"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary"}>Core Values</a>
          <a href={"#schedule"} data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container hover:text-light-on-primary"}>Schedule</a>
        </div>

        <div className={"md:col-span-2 flex flex-col gap-gutter-xs"}>
          <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>Partners</span>
          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>FSNL–KONOIKE</span>
          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>District Durg – Bhilai TA</span>
          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>Serve For Life Foundation</span>
        </div>

        <div className={"md:col-span-3 flex flex-col gap-gutter-xs"}>
          <span data-design-text-token={"label-sm"} className={"font-label text-label-sm uppercase text-gold"}>Venue</span>
          <span data-design-text-token={"body-md"} className={"font-body text-body-md text-light-on-primary-container"}>Bhilai Tennis Complex, Sector 5</span>
          <span data-design-text-token={"mono-sm"} className={"font-mono text-mono-sm text-light-on-primary-container"}>© 2027 FSNL–KONOIKE CHAMPIONSHIP</span>
        </div>
      </div>
    </footer>

  </div>

  



    </div>
  );
}
