/* ==========================================================================
   HARDSEC SERVICE — LOGIKA APLIKACJI (SPA, INTRO, BLUR KURSORA, PORTFOLIO)
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DANE PROJEKTÓW PORTFOLIO — WIZYTÓWKI ONE-PAGE (PL / EN)
     ------------------------------------------------------------------------ */
  const PORTFOLIO_PROJECTS = {
    dental: {
      url: 'dental-clinic.html',
      packageValue: 'Pakiet START (Strona WWW)',
      pl: {
        category: 'WIZYTÓWKA ONE-PAGE · MEDYCYNA',
        title: 'Dental Clinic',
        summary: 'Nowoczesna, budząca zaufanie strona wizytówka One-Page dla kliniki stomatologicznej, zaprojektowana pod szybkie zapisy na wizyty ze smartfona.',
        deliverables: [
          'Układ One-Page (6 sekcji: Start, Zabiegi, Zespół, Cennik, Opinie, Kontakt)',
          'Czytelny cennik usług stomatologicznych w rozwijanych sekcjach',
          'Formularz szybkiej rejestracji na wizytę z wyborem zabiegu',
          'Optymalizacja pod lokalne SEO Google i błyskawiczne ładowanie'
        ],
        result: 'Czas ładowania poniżej 0.9 s na urządzeniach mobilnych oraz o 42% krótsza ścieżka pacjenta do wysłania prośby o termin.',
        duration: '6 dni roboczych',
        packageLabel: 'START (Wizytówka One-Page)'
      },
      en: {
        category: 'ONE-PAGE SITE · HEALTHCARE',
        title: 'Dental Clinic',
        summary: 'A clean, trust-building One-Page business card website for a modern dental clinic, crafted for effortless appointment booking on mobile.',
        deliverables: [
          'One-Page layout (6 sections: Hero, Treatments, Doctors, Pricing, Reviews, Contact)',
          'Clear treatment price list organized inside collapsible sections',
          'Fast appointment request form with service selection',
          'Local SEO setup tuned for healthcare search queries'
        ],
        result: 'Sub-0.9s mobile load time and a 42% shorter booking path for new patients.',
        duration: '6 business days',
        packageLabel: 'START (One-Page Site)'
      }
    },
    apex: {
      url: 'apex-logistics.html',
      packageValue: 'Pakiet START (Strona WWW)',
      pl: {
        category: 'WIZYTÓWKA ONE-PAGE · LOGISTYKA B2B',
        title: 'Apex Logistics',
        summary: 'Dwujęzyczna wizytówka One-Page B2B dla międzynarodowej firmy transportowej prezentująca flotę, kierunki przewozów w UE i szybką wycenę frachtu.',
        deliverables: [
          'Struktura One-Page z płynną nawigacją po sekcjach',
          'Wersja językowa PL / EN przełączana jednym kliknięciem',
          'Formularz zapytania o transport (trasa + tonaż)',
          'Sekcja licencji, certyfikatów i ubezpieczenia OCP'
        ],
        result: 'Jednolity wizerunek w rozmowach z kontrahentami z Niemiec i Skandynawii oraz wzrost zapytań ofertowych B2B.',
        duration: '7 dni roboczych',
        packageLabel: 'START (Wizytówka One-Page + EN)'
      },
      en: {
        category: 'ONE-PAGE SITE · B2B LOGISTICS',
        title: 'Apex Logistics',
        summary: 'A bilingual One-Page B2B website for an international freight company showcasing fleet specs, EU routes, and rapid quote requests.',
        deliverables: [
          'Single-page architecture with smooth section navigation',
          'Instant PL / EN bilingual switcher',
          'Freight quote form (route + cargo weight)',
          'Dedicated section for licenses, certificates, and insurance'
        ],
        result: 'Consistent international presence for EU partners and higher inbound B2B quote volume.',
        duration: '7 business days',
        packageLabel: 'START (One-Page + Bilingual)'
      }
    },
    nordic: {
      url: 'nordic-roasters.html',
      packageValue: 'Pakiet FULL BIZNES (Strona + Grafika)',
      pl: {
        category: 'ONE-PAGE + BRANDING · KAWA',
        title: 'Nordic Coffee Roasters',
        summary: 'Spójny branding rzemieślniczej palarni kawy połączony z projektami etykiet do druku oraz minimalistyczną wizytówką One-Page z kartą ziaren.',
        deliverables: [
          'Minimalistyczna strona wizytówka One-Page z ofertą kaw',
          'Logo wektorowe + mini księga znaku (kolorystyka, fonty)',
          'Projekty 6 etykiet na opakowania (300 DPI CMYK ze spadami)',
          'Zestaw banerów promocyjnych na start sprzedaży'
        ],
        result: 'Pełna spójność między półką w kawiarni a stroną internetową, z gotową paczką plików dla drukarni i social mediów.',
        duration: '10 dni roboczych',
        packageLabel: 'START + BRANDING'
      },
      en: {
        category: 'ONE-PAGE + BRANDING · COFFEE',
        title: 'Nordic Coffee Roasters',
        summary: 'Complete visual identity for a specialty coffee roastery paired with print-ready bag labels and a minimalist One-Page showcase site.',
        deliverables: [
          'Minimalist One-Page business card site featuring coffee blends',
          'Vector logo + mini brand book (palette, typography)',
          '6 print-ready coffee bag label designs (300 DPI CMYK)',
          'Launch promo banner set for web and social media'
        ],
        result: 'Seamless look from physical coffee bags to the web, delivered with full source files.',
        duration: '10 business days',
        packageLabel: 'START + BRANDING'
      }
    },
    law: {
      url: 'nowak-kancelaria.html',
      packageValue: 'Pakiet START (Strona WWW)',
      pl: {
        category: 'WIZYTÓWKA ONE-PAGE · PRAWO',
        title: 'Nowak & Partnerzy',
        summary: 'Stonowana, autorytatywna strona wizytówka One-Page dla kancelarii prawa gospodarczego z przejrzystym opisem praktyk i kontaktem B2B.',
        deliverables: [
          'Minimalistyczna wizytówka One-Page bez zbędnych ozdobników',
          'Czytelne sekcje specjalizacji, wspólników i kontaktu',
          'Zgodność z wytycznymi dostępności WCAG oraz RODO',
          'Konfiguracja certyfikatu SSL i bezpiecznych nagłówków HTTP'
        ],
        result: 'Wynik 100/100 w testach Google Lighthouse (Dostępność i SEO) oraz wyraźna poprawa odbioru marki wśród klientów korporacyjnych.',
        duration: '6 dni roboczych',
        packageLabel: 'START (Wizytówka One-Page)'
      },
      en: {
        category: 'ONE-PAGE SITE · LEGAL',
        title: 'Nowak & Partnerzy',
        summary: 'An understated, authoritative One-Page corporate law firm website highlighting practice areas, partner bios, and direct B2B contact.',
        deliverables: [
          'Refined, distraction-free One-Page layout',
          'Structured practice areas, partner bios, and contact block',
          'WCAG accessibility compliance and GDPR-ready contact flow',
          'SSL setup and hardened HTTP security headers'
        ],
        result: '100/100 Google Lighthouse scores for Accessibility and SEO with a strong executive impression.',
        duration: '6 business days',
        packageLabel: 'START (One-Page Site)'
      }
    },
    gym: {
      url: 'ironcore-gym.html',
      packageValue: 'Pakiet SOCIAL & ADS (Grafika)',
      pl: {
        category: 'ONE-PAGE + ADS · FITNESS',
        title: 'IronCore Gym',
        summary: 'Dynamiczna wizytówka One-Page dla klubu sportowego nastawiona na zapisy na pierwszą wejściówkę oraz pakiet spójnych grafik reklamowych.',
        deliverables: [
          'Wysokokonwertująca strona One-Page pod ruch z Meta Ads',
          '15 grafik w formatach kwadrat, relacja 9:16 oraz baner',
          'Sekcja grafiku zajęć i porównanie 3 wariantów karnetów',
          'Mocna, kontrastowa identyfikacja sportowa'
        ],
        result: 'Spójna kampania od kliknięcia reklamy na Instagramie aż po formularz darmowej wejściówki na stronie.',
        duration: '6 dni roboczych',
        packageLabel: 'START + SOCIAL & ADS'
      },
      en: {
        category: 'ONE-PAGE + ADS · FITNESS',
        title: 'IronCore Gym',
        summary: 'A high-energy One-Page membership website paired with a cohesive social media ad kit for a modern training club.',
        deliverables: [
          'Conversion-focused One-Page website built for Meta Ads traffic',
          '15 creatives across square, 9:16 stories, and web banners',
          'Class schedule section and 3-tier membership comparison',
          'Bold, high-contrast athletic visual direction'
        ],
        result: 'Consistent visual flow from Instagram ad click straight to the free trial pass sign-up.',
        duration: '6 business days',
        packageLabel: 'START + SOCIAL & ADS'
      }
    },
    solar: {
      url: 'solargrid-energy.html',
      packageValue: 'Pakiet FULL BIZNES (Strona + Grafika)',
      pl: {
        category: 'ONE-PAGE + BRANDING · ENERGETYKA OZE',
        title: 'SolarGrid Energy',
        summary: 'Kompleksowe wdrożenie dla firmy instalującej fotowoltaikę — szybka wizytówka One-Page z formularzem doboru mocy, nowe logo i oferta PDF.',
        deliverables: [
          'Strona wizytówka One-Page z sekcją dofinansowań i realizacjami',
          'Projekt logo + zestaw materiałów drukowanych (wizytówki, teczki)',
          'Interaktywny katalog ofertowy PDF dla handlowców',
          'Zoptymalizowane grafiki techniczne w formacie WebP i SVG'
        ],
        result: 'Handlowcy otrzymali spójne materiały na spotkania z klientami, a wizytówka One-Page stała się głównym źródłem leadów.',
        duration: '10 dni roboczych',
        packageLabel: 'START + BRANDING'
      },
      en: {
        category: 'ONE-PAGE + BRANDING · RENEWABLE ENERGY',
        title: 'SolarGrid Energy',
        summary: 'End-to-end launch package for a solar & energy storage installer — fast One-Page website, logo design, and sales PDF deck.',
        deliverables: [
          'One-Page company site with subsidy guide and project highlights',
          'Logo design + print collateral (business cards, folders)',
          'Interactive PDF sales deck for field representatives',
          'Lightweight WebP & SVG technical diagrams'
        ],
        result: 'Sales reps gained cohesive pitch materials while the One-Page site became the primary lead channel.',
        duration: '10 business days',
        packageLabel: 'START + BRANDING'
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. SŁOWNIK TŁUMACZEŃ (PL / EN)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    pl: {
      pageTitles: {
        start: 'Hardsec Service — Strony WWW i grafika dla firm',
        uslugi: 'Usługi WWW — Hardsec Service',
        grafika: 'Grafika dla firm — Hardsec Service',
        portfolio: 'Portfolio One-Page — Hardsec Service',
        cennik: 'Cennik — Hardsec Service',
        kamery: 'Wkrótce: Kamery CCTV — Hardsec Service',
        proces: 'Proces współpracy — Hardsec Service',
        faq: 'FAQ — Hardsec Service',
        kontakt: 'Kontakt — Hardsec Service'
      },
      typePhrases: [
        'strony internetowe.',
        'wizytówki One-Page.',
        'grafiki dla firm.',
        'spójny branding B2B.'
      ],
      strings: {
        'nav.start': 'Start',
        'nav.services': 'Usługi',
        'nav.graphics': 'Grafika',
        'nav.portfolio': 'Portfolio',
        'nav.pricing': 'Cennik',
        'nav.cameras': 'Kamery',
        'nav.process': 'Proces',
        'nav.faq': 'FAQ',
        'nav.contact': 'Kontakt',
        'nav.quote': 'Wycena',
        'intro.scroll': 'PRZEWIŃ W DÓŁ',
        'hero.pill': 'WEB STUDIO & GRAFIKA B2B',
        'hero.h1Prefix': 'Tworzymy',
        'hero.lead': 'Projektujemy szybkie, nowoczesne witryny internetowe oraz spójną grafikę komputerową dla firm. W przyszłości poszerzymy ofertę o techniczny montaż kamer CCTV — bez ochrony fizycznej i ochroniarzy.',
        'hero.ctaPrimary': 'Zobacz portfolio',
        'hero.ctaSecondary': 'Sprawdź cennik',
        'hero.stat1': 'Wydajność Google',
        'hero.stat2': 'Własności kodu i plików',
        'marquee.m1': 'Strony internetowe',
        'marquee.m2': 'Grafika dla firm',
        'marquee.m3': 'Branding & Logo',
        'marquee.m4': 'Wizytówki One-Page',
        'marquee.m5': 'Wkrótce: Montaż kamer CCTV',
        'home.tag': 'Zakres działania',
        'home.h2': 'Cyfrowy fundament dla Twojego biznesu.',
        'home.lead': 'Wybierz podstronę, aby poznać szczegóły oferty, realizacje One-Page w portfolio, dokładny cennik lub plany rozwoju.',
        'home.c1t': 'Strony internetowe',
        'home.c1p': 'Szybkie witryny firmowe, wizytówki One-Page, sklepy i modernizacja istniejących serwisów.',
        'home.c2t': 'Grafika dla firm',
        'home.c2p': 'Logo, księga znaku, kreacje do social mediów, banery reklamowe i projekty do druku.',
        'home.c3t': 'Przejrzysty cennik',
        'home.c3p': 'Gotowe pakiety WWW i graficzne z jasną listą elementów w cenie — bez ukrytych kosztów.',
        'home.c4t': 'Wkrótce: Kamery CCTV',
        'home.c4p': 'Planowany techniczny montaż kamer IP. Zero ochrony fizycznej i zero ochroniarzy.',
        'home.c5t': 'Portfolio One-Page',
        'home.c5p': 'Zobacz nasze przykładowe wizytówki One-Page — m.in. Dental Clinic, Apex Logistics i Nordic Roasters.',
        'home.c6t': 'Bezpłatna wycena',
        'home.c6p': 'Opisz swój pomysł na stronę lub grafikę, a wrócimy z konkretnym planem i ceną.',
        'home.more': 'Przejdź →',
        'srv.bc': 'Usługi WWW',
        'srv.tag': 'Web Development',
        'srv.h2': 'Strony, które pracują na Twój wynik.',
        'srv.lead': 'Kodujemy lekkie, bezpieczne i dopasowane do telefonu witryny bez przeładowanych szablonów.',
        'srv.s1t': 'Strony firmowe',
        'srv.s1p': 'Wielopodstronowe wizytówki i serwisy usługowe budujące zaufanie i zbierające zapytania.',
        'srv.s2t': 'Wizytówki One-Page',
        'srv.s2p': 'Skuteczne strony One-Page i landing page pod prezentację oferty oraz kampanie Google i Meta Ads.',
        'srv.s3t': 'Sklepy i aplikacje webowe',
        'srv.s3p': 'Dedykowane katalogi produktów, kalkulatory wycen oraz panele klienta.',
        'srv.s4t': 'Optymalizacja SEO i prędkości',
        'srv.s4p': 'Czysta semantyka HTML, szybkie ładowanie Core Web Vitals i konfiguracja indeksowania.',
        'srv.s5t': 'Bezpieczeństwo stron',
        'srv.s5p': 'Certyfikaty SSL, nagłówki bezpieczeństwa, kopie zapasowe i utwardzanie konfiguracji.',
        'srv.s6t': 'Redesign i modernizacja',
        'srv.s6p': 'Odświeżamy stare witryny — poprawiamy wygląd, czytelność na smartfonach i konwersję.',
        'srv.ctaTitle': 'Chcesz sprawdzić dokładne ceny i zawartość pakietów?',
        'srv.ctaDesc': 'Sprawdź nasz przejrzysty cennik lub napisz po indywidualną wycenę.',
        'srv.ctaBtn': 'Przejdź do cennika',
        'gfx.bc': 'Grafika dla firm',
        'gfx.tag': 'Graphic Design B2B',
        'gfx.h2': 'Grafika komputerowa, która wyróżnia markę.',
        'gfx.lead': 'Projektujemy spójne materiały wizualne dla firm — od logo i identyfikacji po reklamy i druk.',
        'gfx.g1t': 'Logo i identyfikacja wizualna',
        'gfx.g1p': 'Wektorowe znaki, palety kolorów, typografia i mini księgi znaku gotowe do użycia wszędzie.',
        'gfx.g2t': 'Social Media i reklamy',
        'gfx.g2p': 'Zestawy postów, karuzel, okładek i banerów reklamowych na Facebooka, Instagrama i LinkedIna.',
        'gfx.g3t': 'Grafiki na strony i sklepy',
        'gfx.g3p': 'Banery hero, ikony, infografiki oraz obróbka zdjęć produktowych w lekkich formatach WebP.',
        'gfx.g4t': 'Materiały do druku (DTP)',
        'gfx.g4p': 'Wizytówki, ulotki, plakaty, roll-upy i teczki firmowe przygotowane w CMYK ze spadami.',
        'gfx.g5t': 'Prezentacje i oferty PDF',
        'gfx.g5p': 'Nowoczesne decki sprzedażowe i interaktywne katalogi PDF wspierające rozmowy z klientami.',
        'gfx.g6t': 'Pliki źródłowe i prawa',
        'gfx.g6p': 'Zawsze przekazujemy uporządkowaną paczkę plików w pełnej rozdzielczości wraz z prawami majątkowymi.',
        'gfx.fmtTag': 'Standardy plików',
        'gfx.fmtH2': 'Formaty dopasowane do każdego kanału.',
        'gfx.f1t': 'SVG / PDF / EPS',
        'gfx.f1p': 'Idealna ostrość w każdym powiększeniu — od ikony w przeglądarce po wielkoformatowy szyld.',
        'gfx.f2t': '300 DPI · CMYK',
        'gfx.f2p': 'Pliki produkcyjne ze spadami i profilami kolorystycznymi gotowe do wysłania prosto do drukarni.',
        'gfx.f3t': 'WebP / PNG / JPG',
        'gfx.f3p': 'Zoptymalizowana waga plików dla błyskawicznego ładowania strony i ostrych reklam w sieci.',
        'prt.bc': 'Portfolio',
        'prt.tag': 'Wybrane projekty One-Page',
        'prt.h2': 'Wizytówki One-Page dla różnych branż.',
        'prt.lead': 'Wszystkie poniższe realizacje to nowoczesne, szybkie strony wizytówkowe typu One-Page. Kliknij „Otwórz stronę”, aby przejść do podglądu wybranej witryny.',
        'prt.fltAll': 'Wszystkie (6)',
        'prt.fltWeb': 'One-Page WWW',
        'prt.fltGfx': 'One-Page + Grafika',
        'prt.catWeb': 'WIZYTÓWKA ONE-PAGE',
        'prt.catGfx': 'ONE-PAGE + ADS',
        'prt.catBoth': 'ONE-PAGE + BRANDING',
        'prt.p1desc': 'Nowoczesna wizytówka One-Page dla kliniki stomatologicznej z sekcją zabiegów, zespołem lekarzy, cennikiem i szybkim formularzem zapisu na jednej stronie.',
        'prt.p2desc': 'Dwujęzyczna (PL/EN) wizytówka One-Page dla firmy spedycyjnej z prezentacją floty, kierunkami przewozów w UE i szybkim formularzem wyceny trasy.',
        'prt.p3desc': 'Minimalistyczna wizytówka One-Page dla rzemieślniczej palarni kawy połączona z identyfikacją wizualną, ofertą ziaren i etykietami opakowań w CMYK.',
        'prt.p4desc': 'Elegancka, stonowana wizytówka One-Page kancelarii prawnej skupiona na przejrzystym opisie specjalizacji, zespole wspólników i kontakcie B2B.',
        'prt.p5desc': 'Dynamiczna wizytówka One-Page dla klubu treningowego z cennikiem karnetów i grafikiem zajęć oraz paczką 15 grafik reklamowych na social media.',
        'prt.p6desc': 'Kompletny pakiet 2w1: szybka wizytówka One-Page z formularzem doboru fotowoltaiki, nowe logo oraz katalog ofertowy PDF gotowy do druku.',
        'prt.openSite': 'Otwórz stronę',
        'prt.details': 'Szczegóły',
        'prt.disclaimer': '* Wszystkie powyższe projekty to pokazowe strony wizytówkowe One-Page prezentujące nasz styl projektowania stron WWW i grafiki dla firm.',
        'prt.ctaTitle': 'Chcesz, aby Twoja firma wyglądała równie profesjonalnie?',
        'prt.ctaDesc': 'Napisz, w jakiej branży działasz — przygotujemy wstępną koncepcję wizytówki One-Page i bezpłatną wycenę.',
        'prt.ctaBtn': 'Zamów swój projekt',
        'prt.modalScope': 'Zakres realizacji:',
        'prt.modalResult': 'Kluczowe efekty:',
        'prt.modalTime': 'Czas wdrożenia:',
        'prt.modalPkg': 'Bazowy pakiet:',
        'prt.orderSimilar': 'Zamów podobny projekt',
        'prt.close': 'Zamknij',
        'prc.bc': 'Cennik',
        'prc.tag': 'Cennik i pakiety',
        'prc.h2': 'Konkretna wycena. Pełna lista w cenie.',
        'prc.lead': 'Wybierz pakiet dopasowany do skali projektu. Każda kwota jest orientacyjna — ostateczną cenę podajemy z góry przed startem prac.',
        'prc.fltAll': 'Wszystkie',
        'prc.fltWeb': 'Strony WWW',
        'prc.fltGfx': 'Grafika & Pakiety',
        'prc.included': 'Co wchodzi w skład pakietu:',
        'prc.choose': 'Wybieram pakiet',
        'prc.popular': 'Najczęściej wybierany',
        'prc.combo': 'Zestaw 2w1',
        'prc.p1sub': 'Strona wizytówka / One-Page',
        'prc.p1price': 'od 1 800 zł <span>netto</span>',
        'prc.p1time': 'Czas realizacji: 5–7 dni roboczych',
        'prc.p1f1': 'Indywidualny projekt One-Page (do 6 sekcji)',
        'prc.p1f2': 'Pełna responsywność (telefon, tablet, desktop)',
        'prc.p1f3': 'Formularz kontaktowy i mapa / dane firmy',
        'prc.p1f4': 'Podstawowa optymalizacja SEO i szybkości',
        'prc.p1f5': 'Certyfikat SSL i pomoc przy podpięciu domeny',
        'prc.p1f6': '100% praw do kodu źródłowego',
        'prc.p2sub': 'Rozbudowana strona firmowa',
        'prc.p2price': 'od 3 600 zł <span>netto</span>',
        'prc.p2time': 'Czas realizacji: 10–14 dni roboczych',
        'prc.p2f1': 'Serwis wielopodstronowy (do 8 podstron)',
        'prc.p2f2': 'Dedykowany projekt UX/UI + animacje',
        'prc.p2f3': 'Zaawansowane SEO techniczne i Core Web Vitals',
        'prc.p2f4': 'Wersja dwujęzyczna (np. PL / EN) na życzenie',
        'prc.p2f5': 'Integracja z Google Analytics / formularze wycen',
        'prc.p2f6': '30 dni darmowego wsparcia po wdrożeniu',
        'prc.p3sub': 'Sklep, portal lub aplikacja dedykowana',
        'prc.p3price': 'od 6 500 zł <span>netto</span>',
        'prc.p3time': 'Czas realizacji: 3–6 tygodni',
        'prc.p3f1': 'Dedykowana architektura pod wymagania firmy',
        'prc.p3f2': 'Sklep internetowy, katalog lub konfigurator',
        'prc.p3f3': 'Integracje z płatnościami, API i CRM',
        'prc.p3f4': 'Panel administracyjny do zarządzania treścią',
        'prc.p3f5': 'Testy bezpieczeństwa i konfiguracja kopii',
        'prc.p3f6': 'Szkolenie z obsługi + dokumentacja techniczna',
        'prc.p4sub': 'Grafiki reklamowe i social media',
        'prc.p4price': 'od 900 zł <span>netto</span>',
        'prc.p4time': 'Czas realizacji: 3–5 dni roboczych',
        'prc.p4f1': '10 spójnych grafik na Facebook / Instagram / LinkedIn',
        'prc.p4f2': 'Komplet zdjęć w tle i avatarów profilowych',
        'prc.p4f3': '3 formaty reklamowe (kwadrat, pion, baner)',
        'prc.p4f4': '2 rundy poprawek w cenie',
        'prc.p4f5': 'Pliki WebP / PNG gotowe do publikacji',
        'prc.p5sub': 'Kompletna identyfikacja wizualna',
        'prc.p5price': 'od 1 500 zł <span>netto</span>',
        'prc.p5time': 'Czas realizacji: 5–8 dni roboczych',
        'prc.p5f1': '3 wstępne koncepcje logo do wyboru',
        'prc.p5f2': 'Wersje: główna, uproszczona, jasna i ciemna',
        'prc.p5f3': 'Mini księga znaku (kolory, fonty, zasady)',
        'prc.p5f4': 'Projekt wizytówki i stopki e-mail',
        'prc.p5f5': 'Pełna paczka plików SVG, PDF, EPS, PNG',
        'prc.p6sub': 'Strona PRO + Branding i grafiki',
        'prc.p6price': 'od 4 500 zł <span>netto</span>',
        'prc.p6time': 'Czas realizacji: 14–18 dni roboczych',
        'prc.p6f1': 'Wszystko z pakietu strony firmowej PRO',
        'prc.p6f2': 'Projekt logo i spójnej identyfikacji marki',
        'prc.p6f3': 'Zestaw startowy grafik na social media i banerów',
        'prc.p6f4': 'Projekt wizytówek i papieru firmowego (CMYK)',
        'prc.p6f5': 'Spójny wizerunek online i offline z jednej ręki',
        'prc.addTag': 'Usługi dodatkowe',
        'prc.addH2': 'Elastyczne dodatki i opieka.',
        'prc.a1t': 'Opieka techniczna',
        'prc.a1p': 'Aktualizacje, kopie zapasowe i drobne zmiany — od 250 zł / mies.',
        'prc.a2t': 'Dodatkowa wersja językowa',
        'prc.a2p': 'Wdrożenie przełącznika i struktury SEO — od 600 zł.',
        'prc.a3t': 'Projekt ulotki / plakatu',
        'prc.a3p': 'Gotowy plik produkcyjny do druku CMYK — od 350 zł.',
        'cam.bc': 'Wkrótce: Kamery CCTV',
        'cam.tag': 'Plan rozwoju',
        'cam.h2': 'W przyszłości: techniczny montaż kamer CCTV.',
        'cam.lead': 'Rozwijamy kompetencje techniczne. Obok stron internetowych i grafiki planujemy uruchomić wyłącznie sprzętowy montaż systemów monitoringu IP dla firm i obiektów prywatnych.',
        'cam.zeroTitle': 'Zero ochrony fizycznej i zero ochroniarzy',
        'cam.zeroText': 'Nie jesteśmy agencją ochrony osób i mienia. Nie zatrudniamy ochroniarzy, nie wystawiamy posterunków, nie prowadzimy patroli interwencyjnych ani ochrony imprez. Nasza przyszła oferta będzie dotyczyć wyłącznie technicznego montażu i konfiguracji kamer.',
        'cam.c1t': 'Dobór i montaż kamer IP',
        'cam.c1p': 'Pomoc w doborze sprzętu (HD/4K), estetyczne prowadzenie okablowania i montaż kamer wewnętrznych oraz zewnętrznych.',
        'cam.c2t': 'Konfiguracja sieci i rejestratora',
        'cam.c2p': 'Ustawienie zapisu ciągłego lub po wykryciu ruchu, bezpieczne hasła oraz separacja sieci kamer od sieci firmowej.',
        'cam.c3t': 'Podgląd na telefonie i komputerze',
        'cam.c3p': 'Konfiguracja aplikacji mobilnej, dzięki której właściciel ma samodzielny podgląd na żywo z dowolnego miejsca.',
        'cam.notifyTitle': 'Chcesz otrzymać informację, gdy ruszymy z montażem kamer?',
        'cam.notifyDesc': 'Zostaw kontakt w formularzu — odezwiemy się, gdy usługa wejdzie do stałej oferty.',
        'cam.notifyBtn': 'Powiadom mnie',
        'proc.bc': 'Proces',
        'proc.tag': 'Jak działamy',
        'proc.h2': 'Cztery kroki od rozmowy do gotowego wdrożenia.',
        'proc.lead': 'Pracujemy według jasnego harmonogramu — na każdym etapie wiesz, co powstaje i kiedy zobaczysz efekt.',
        'proc.s1t': 'Rozmowa i wycena',
        'proc.s1p': 'Ustalamy cel strony lub grafik, grupę odbiorców, zakres prac i dokładny koszt bez niespodzianek.',
        'proc.s2t': 'Projekt wizualny',
        'proc.s2p': 'Przygotowujemy układ podstron, typografię i styl graficzny. Wprowadzasz uwagi przed kodowaniem.',
        'proc.s3t': 'Kodowanie i optymalizacja',
        'proc.s3p': 'Piszemy czysty kod, dopracowujemy animacje, responsywność, SEO oraz bezpieczeństwo witryny.',
        'proc.s4t': 'Publikacja i przekazanie',
        'proc.s4p': 'Uruchamiamy stronę na Twojej domenie, przekazujemy pełne dostępy i zapewniamy wsparcie powdrożeniowe.',
        'faq.bc': 'FAQ',
        'faq.h2': 'Najczęstsze pytania.',
        'faq.q1': 'Ile trwa stworzenie strony internetowej?',
        'faq.a1': 'Prostą stronę wizytówkę One-Page (START) realizujemy zwykle w 5–7 dni roboczych, a rozbudowany serwis firmowy (PRO) w 10–14 dni roboczych od zebrania materiałów.',
        'faq.q2': 'Czy mogę zamówić samą grafikę bez strony internetowej?',
        'faq.a2': 'Tak. Realizujemy osobne zlecenia graficzne: logo, identyfikację wizualną, grafiki na social media, banery reklamowe oraz materiały do druku.',
        'faq.q3': 'Czy świadczycie usługi ochrony fizycznej lub wynajmu ochroniarzy?',
        'faq.a3': 'Nie. Nie świadczymy żadnej ochrony fizycznej, nie zatrudniamy ochroniarzy i nie zabezpieczamy imprez. Specjalizujemy się w stronach WWW i grafice, a w przyszłości planujemy dodać wyłącznie techniczny montaż kamer CCTV.',
        'faq.q4': 'Kiedy będzie dostępny montaż kamer CCTV?',
        'faq.a4': 'Usługa jest w przygotowaniu jako przyszły kierunek rozwoju firmy. Możesz zostawić kontakt w zakładce Kontakt, aby otrzymać informację jako pierwszy.',
        'faq.q5': 'Czy po zakończeniu prac jestem właścicielem strony i grafik?',
        'faq.a5': 'Tak. Po rozliczeniu otrzymujesz 100% praw do kodu źródłowego strony, plików graficznych oraz pełne dostępy do hostingu i domeny — bez abonamentów uzależniających.',
        'cnt.bc': 'Kontakt',
        'cnt.tag': 'Kontakt',
        'cnt.h2': 'Porozmawiajmy o Twoim projekcie.',
        'cnt.lead': 'Opisz krótko, jakiej strony lub grafik potrzebujesz. Odpowiemy z konkretną propozycją i wyceną — bez zobowiązań.',
        'cnt.copyEmail': 'Skopiuj adres e-mail',
        'cnt.copied': 'Skopiowano: kontakt@hardsec.pl',
        'cnt.name': 'Imię i nazwisko / Firma',
        'cnt.contact': 'Telefon lub e-mail',
        'cnt.topic': 'Temat / Pakiet',
        'cnt.message': 'Opis projektu',
        'cnt.send': 'Wyślij zapytanie',
        'cnt.note': 'Po kliknięciu otworzy się Twój program pocztowy z gotową wiadomością.',
        'cnt.o1': 'Pakiet START (Wizytówka One-Page)',
        'cnt.o2': 'Pakiet PRO (Strona firmowa)',
        'cnt.o3': 'Pakiet CUSTOM (Projekt dedykowany)',
        'cnt.o4': 'Pakiet SOCIAL & ADS (Grafika)',
        'cnt.o5': 'Pakiet BRANDING / LOGO',
        'cnt.o6': 'Pakiet FULL BIZNES (Strona + Grafika)',
        'cnt.o7': 'Zapytanie o przyszły montaż kamer CCTV',
        'cnt.o8': 'Inne zapytanie',
        'foot.copy': '© 2026 Hardsec Service. Strony internetowe i grafika dla firm (bez ochrony fizycznej).'
      }
    },
    en: {
      pageTitles: {
        start: 'Hardsec Service — Websites & Business Graphics',
        uslugi: 'Web Services — Hardsec Service',
        grafika: 'Business Graphics — Hardsec Service',
        portfolio: 'One-Page Portfolio — Hardsec Service',
        cennik: 'Pricing — Hardsec Service',
        kamery: 'Coming Soon: CCTV Cameras — Hardsec Service',
        proces: 'Process — Hardsec Service',
        faq: 'FAQ — Hardsec Service',
        kontakt: 'Contact — Hardsec Service'
      },
      typePhrases: [
        'modern websites.',
        'One-Page sites.',
        'business graphics.',
        'sharp B2B branding.'
      ],
      strings: {
        'nav.start': 'Home',
        'nav.services': 'Services',
        'nav.graphics': 'Graphics',
        'nav.portfolio': 'Portfolio',
        'nav.pricing': 'Pricing',
        'nav.cameras': 'Cameras',
        'nav.process': 'Process',
        'nav.faq': 'FAQ',
        'nav.contact': 'Contact',
        'nav.quote': 'Get Quote',
        'intro.scroll': 'SCROLL DOWN',
        'hero.pill': 'WEB STUDIO & B2B GRAPHICS',
        'hero.h1Prefix': 'We craft',
        'hero.lead': 'We build fast, modern websites and cohesive computer graphics for businesses. In the future we plan to add technical CCTV camera installation — with zero physical security or guards.',
        'hero.ctaPrimary': 'View portfolio',
        'hero.ctaSecondary': 'Check pricing',
        'hero.stat1': 'Google Performance',
        'hero.stat2': 'Code & File Ownership',
        'marquee.m1': 'Web Development',
        'marquee.m2': 'Business Graphics',
        'marquee.m3': 'Branding & Logo',
        'marquee.m4': 'One-Page Websites',
        'marquee.m5': 'Coming Soon: CCTV Installation',
        'home.tag': 'What we do',
        'home.h2': 'A sharp digital foundation for your business.',
        'home.lead': 'Choose a section to explore our services, One-Page portfolio showcase, transparent pricing, or future expansion.',
        'home.c1t': 'Websites',
        'home.c1p': 'Fast corporate websites, One-Page sites, web apps, and redesigns of existing sites.',
        'home.c2t': 'Business Graphics',
        'home.c2p': 'Logos, brand guidelines, social media creatives, ad banners, and print-ready files.',
        'home.c3t': 'Transparent Pricing',
        'home.c3p': 'Ready-made web and graphic packages with clear deliverables — no hidden costs.',
        'home.c4t': 'Soon: CCTV Cameras',
        'home.c4p': 'Planned technical IP camera installation. Zero physical security and zero guards.',
        'home.c5t': 'One-Page Portfolio',
        'home.c5p': 'Explore our showcase One-Page business sites including Dental Clinic, Apex Logistics, and Nordic Roasters.',
        'home.c6t': 'Free Quote',
        'home.c6p': 'Share your idea for a website or graphic kit and get a clear plan and fixed price.',
        'home.more': 'Explore →',
        'srv.bc': 'Web Services',
        'srv.tag': 'Web Development',
        'srv.h2': 'Websites built to perform.',
        'srv.lead': 'We write lightweight, secure, mobile-first websites free from bloated templates.',
        'srv.s1t': 'Business Websites',
        'srv.s1p': 'Multi-page company sites designed to build trust and turn visitors into leads.',
        'srv.s2t': 'One-Page Sites',
        'srv.s2p': 'High-converting One-Page business cards and landing pages built for Google & Meta Ads.',
        'srv.s3t': 'Stores & Web Apps',
        'srv.s3p': 'Custom product catalogs, interactive calculators, and client portals.',
        'srv.s4t': 'SEO & Speed Optimization',
        'srv.s4p': 'Clean semantic HTML, strong Core Web Vitals, and proper search indexing.',
        'srv.s5t': 'Website Security',
        'srv.s5p': 'SSL certificates, hardened security headers, backups, and safe configuration.',
        'srv.s6t': 'Redesign & Modernization',
        'srv.s6p': 'We upgrade outdated sites with fresh design, mobile usability, and better conversion.',
        'srv.ctaTitle': 'Want to see exact prices and what is included?',
        'srv.ctaDesc': 'Check our transparent pricing packages or request a tailored quote.',
        'srv.ctaBtn': 'Go to pricing',
        'gfx.bc': 'Business Graphics',
        'gfx.tag': 'Graphic Design B2B',
        'gfx.h2': 'Computer graphics that make your brand stand out.',
        'gfx.lead': 'We design cohesive visual assets for companies — from logos and identity to ads and print.',
        'gfx.g1t': 'Logo & Brand Identity',
        'gfx.g1p': 'Vector marks, color palettes, typography, and mini brand books ready for any medium.',
        'gfx.g2t': 'Social Media & Ads',
        'gfx.g2p': 'Cohesive post sets, carousels, covers, and ad banners for Facebook, Instagram, and LinkedIn.',
        'gfx.g3t': 'Web & Store Graphics',
        'gfx.g3p': 'Hero banners, custom icons, infographics, and product visuals optimized in WebP.',
        'gfx.g4t': 'Print Design (DTP)',
        'gfx.g4p': 'Business cards, flyers, posters, roll-ups, and folders prepared in CMYK with bleeds.',
        'gfx.g5t': 'Presentations & PDF Decks',
        'gfx.g5p': 'Modern sales decks and interactive PDF offers that elevate client pitches.',
        'gfx.g6t': 'Source Files & Rights',
        'gfx.g6p': 'You always receive an organized full-resolution file package with full commercial rights.',
        'gfx.fmtTag': 'File Standards',
        'gfx.fmtH2': 'Exported cleanly for every channel.',
        'gfx.f1t': 'SVG / PDF / EPS',
        'gfx.f1p': 'Razor-sharp at any scale — from a browser favicon to an outdoor sign.',
        'gfx.f2t': '300 DPI · CMYK',
        'gfx.f2p': 'Production-ready files with bleeds and color profiles ready for the print shop.',
        'gfx.f3t': 'WebP / PNG / JPG',
        'gfx.f3p': 'Lightweight assets tuned for fast page loads and crisp online ads.',
        'prt.bc': 'Portfolio',
        'prt.tag': 'Selected One-Page Projects',
        'prt.h2': 'One-Page business websites across industries.',
        'prt.lead': 'All projects below are fast, modern One-Page business card websites. Click “Open site” to preview any project directly.',
        'prt.fltAll': 'All (6)',
        'prt.fltWeb': 'One-Page Web',
        'prt.fltGfx': 'One-Page + Graphics',
        'prt.catWeb': 'ONE-PAGE SITE',
        'prt.catGfx': 'ONE-PAGE + ADS',
        'prt.catBoth': 'ONE-PAGE + BRANDING',
        'prt.p1desc': 'Modern One-Page business card website for a dental clinic featuring treatments, doctor profiles, pricing, and quick booking on a single page.',
        'prt.p2desc': 'Bilingual (PL/EN) One-Page freight forwarding website with fleet overview, EU shipping routes, and rapid route quote form.',
        'prt.p3desc': 'Minimalist One-Page website for a specialty coffee roastery combined with visual identity, bean showcase, and CMYK packaging labels.',
        'prt.p4desc': 'Refined One-Page corporate law firm website focused on clear practice areas, partner profiles, and direct B2B client inquiries.',
        'prt.p5desc': 'High-converting One-Page site for a fitness club with membership pricing, class schedule, and 15 social media ad creatives.',
        'prt.p6desc': 'Complete 2-in-1 bundle: fast One-Page solar website with inquiry form, brand logo, and print-ready sales PDF catalog.',
        'prt.openSite': 'Open site',
        'prt.details': 'Details',
        'prt.disclaimer': '* All projects above are One-Page business card showcase sites illustrating our web development and graphic design standards.',
        'prt.ctaTitle': 'Want your business to look just as sharp?',
        'prt.ctaDesc': 'Tell us about your industry — we will prepare an initial One-Page concept and a free quote.',
        'prt.ctaBtn': 'Start your project',
        'prt.modalScope': 'Scope of work:',
        'prt.modalResult': 'Key outcomes:',
        'prt.modalTime': 'Turnaround:',
        'prt.modalPkg': 'Base package:',
        'prt.orderSimilar': 'Order a similar project',
        'prt.close': 'Close',
        'prc.bc': 'Pricing',
        'prc.tag': 'Pricing & Packages',
        'prc.h2': 'Clear pricing. Everything listed upfront.',
        'prc.lead': 'Pick a package that matches your scope. Prices are starting estimates — you always get a fixed quote before we begin.',
        'prc.fltAll': 'All',
        'prc.fltWeb': 'Websites',
        'prc.fltGfx': 'Graphics & Bundles',
        'prc.included': 'What is included:',
        'prc.choose': 'Choose package',
        'prc.popular': 'Most popular',
        'prc.combo': '2-in-1 Bundle',
        'prc.p1sub': 'Business Card Site / One-Page',
        'prc.p1price': 'from €450 <span>net</span>',
        'prc.p1time': 'Turnaround: 5–7 business days',
        'prc.p1f1': 'Custom One-Page design (up to 6 sections)',
        'prc.p1f2': 'Fully responsive (mobile, tablet, desktop)',
        'prc.p1f3': 'Contact form & company details',
        'prc.p1f4': 'Core SEO and speed optimization',
        'prc.p1f5': 'SSL setup & domain connection assistance',
        'prc.p1f6': '100% ownership of source code',
        'prc.p2sub': 'Full Multi-Page Company Site',
        'prc.p2price': 'from €890 <span>net</span>',
        'prc.p2time': 'Turnaround: 10–14 business days',
        'prc.p2f1': 'Multi-page website (up to 8 subpages)',
        'prc.p2f2': 'Custom UX/UI design + motion effects',
        'prc.p2f3': 'Advanced technical SEO & Core Web Vitals',
        'prc.p2f4': 'Bilingual support (e.g. PL / EN) on request',
        'prc.p2f5': 'Analytics & quote form integrations',
        'prc.p2f6': '30 days of free post-launch support',
        'prc.p3sub': 'Store, Portal or Custom Web App',
        'prc.p3price': 'from €1 590 <span>net</span>',
        'prc.p3time': 'Turnaround: 3–6 weeks',
        'prc.p3f1': 'Tailored architecture for your workflows',
        'prc.p3f2': 'E-commerce store, catalog, or configurator',
        'prc.p3f3': 'Payment, API, and CRM integrations',
        'prc.p3f4': 'Admin panel for content management',
        'prc.p3f5': 'Security checks & backup setup',
        'prc.p3f6': 'Handover training + technical docs',
        'prc.p4sub': 'Social Media & Ad Creatives',
        'prc.p4price': 'from €220 <span>net</span>',
        'prc.p4time': 'Turnaround: 3–5 business days',
        'prc.p4f1': '10 cohesive graphics for FB / IG / LinkedIn',
        'prc.p4f2': 'Profile cover & avatar set',
        'prc.p4f3': '3 ad aspect ratios (square, vertical, banner)',
        'prc.p4f4': '2 revision rounds included',
        'prc.p4f5': 'WebP / PNG files ready to publish',
        'prc.p5sub': 'Complete Visual Identity',
        'prc.p5price': 'from €370 <span>net</span>',
        'prc.p5time': 'Turnaround: 5–8 business days',
        'prc.p5f1': '3 initial logo concepts to choose from',
        'prc.p5f2': 'Primary, minimal, light & dark variants',
        'prc.p5f3': 'Mini brand book (colors, fonts, usage)',
        'prc.p5f4': 'Business card & email signature design',
        'prc.p5f5': 'Full SVG, PDF, EPS & PNG export pack',
        'prc.p6sub': 'PRO Website + Branding & Graphics',
        'prc.p6price': 'from €1 090 <span>net</span>',
        'prc.p6time': 'Turnaround: 14–18 business days',
        'prc.p6f1': 'Everything from the PRO website package',
        'prc.p6f2': 'Logo design & cohesive brand identity',
        'prc.p6f3': 'Starter pack of social media & web banners',
        'prc.p6f4': 'Print-ready business cards & stationery (CMYK)',
        'prc.p6f5': 'Unified online & offline look from one partner',
        'prc.addTag': 'Add-ons',
        'prc.addH2': 'Flexible extras and ongoing care.',
        'prc.a1t': 'Technical Care',
        'prc.a1p': 'Updates, backups, and minor edits — from €65 / mo.',
        'prc.a2t': 'Additional Language',
        'prc.a2p': 'Language switcher & SEO structure — from €150.',
        'prc.a3t': 'Flyer / Poster Design',
        'prc.a3p': 'Print-ready CMYK production file — from €90.',
        'cam.bc': 'Soon: CCTV Cameras',
        'cam.tag': 'Roadmap',
        'cam.h2': 'Coming in the future: technical CCTV installation.',
        'cam.lead': 'We are expanding our technical capabilities. Alongside websites and graphics, we plan to offer purely hardware-focused IP camera installation for businesses and private properties.',
        'cam.zeroTitle': 'Zero physical security and zero security guards',
        'cam.zeroText': 'We are NOT a physical security agency. We do not employ security guards, staff guard posts, run response patrols, or provide event security. Our future service will strictly cover technical camera installation and setup.',
        'cam.c1t': 'IP Camera Selection & Mounting',
        'cam.c1p': 'Hardware advice (HD/4K), neat cabling, and indoor or outdoor camera installation.',
        'cam.c2t': 'Network & Recorder Setup',
        'cam.c2p': 'Continuous or motion-based recording, strong credentials, and isolated camera VLANs.',
        'cam.c3t': 'Mobile & Desktop Live View',
        'cam.c3p': 'App configuration so you can privately monitor your own cameras anytime from your phone.',
        'cam.notifyTitle': 'Want to know when camera installation launches?',
        'cam.notifyDesc': 'Leave your contact in our form — we will notify you as soon as the service goes live.',
        'cam.notifyBtn': 'Notify me',
        'proc.bc': 'Process',
        'proc.tag': 'How we work',
        'proc.h2': 'Four steps from brief to launch.',
        'proc.lead': 'We follow a transparent schedule so you always know what is being built and when it ships.',
        'proc.s1t': 'Discovery & Quote',
        'proc.s1p': 'We align on your goals, audience, scope, and fixed price with zero surprises.',
        'proc.s2t': 'Visual Design',
        'proc.s2p': 'We craft the layout, typography, and visual style. You review before coding starts.',
        'proc.s3t': 'Coding & Optimization',
        'proc.s3p': 'We build clean code, motion details, responsiveness, SEO, and website security.',
        'proc.s4t': 'Launch & Handover',
        'proc.s4p': 'We deploy to your domain, hand over full credentials, and provide post-launch care.',
        'faq.bc': 'FAQ',
        'faq.h2': 'Frequently asked questions.',
        'faq.q1': 'How long does it take to build a website?',
        'faq.a1': 'A simple One-Page site (START) usually takes 5–7 business days, while a multi-page company website (PRO) takes 10–14 business days once content is ready.',
        'faq.q2': 'Can I order graphics only without a website?',
        'faq.a2': 'Yes. We handle standalone graphic design orders: logos, brand identity, social media visuals, ad banners, and print layouts.',
        'faq.q3': 'Do you offer physical security or security guards?',
        'faq.a3': 'No. We provide zero physical security, employ no guards, and do not secure events. We focus on websites and graphics, with purely technical CCTV camera installation planned for the future.',
        'faq.q4': 'When will CCTV camera installation become available?',
        'faq.a4': 'It is currently in preparation as a future expansion. Leave your contact on the Contact page to be notified first.',
        'faq.q5': 'Do I own the website code and graphic files?',
        'faq.a5': 'Yes. Once completed, you receive 100% ownership of the source code, graphic files, and full domain/hosting access — with no lock-in.',
        'cnt.bc': 'Contact',
        'cnt.tag': 'Contact',
        'cnt.h2': 'Let’s talk about your project.',
        'cnt.lead': 'Briefly describe the website or graphics you need. We will reply with a clear proposal and quote — no obligations.',
        'cnt.copyEmail': 'Copy e-mail address',
        'cnt.copied': 'Copied: kontakt@hardsec.pl',
        'cnt.name': 'Full name / Company',
        'cnt.contact': 'Phone or e-mail',
        'cnt.topic': 'Topic / Package',
        'cnt.message': 'Project details',
        'cnt.send': 'Send inquiry',
        'cnt.note': 'Clicking submit opens your default mail client with a pre-filled message.',
        'cnt.o1': 'START Package (One-Page Site)',
        'cnt.o2': 'PRO Package (Business Site)',
        'cnt.o3': 'CUSTOM Package (Bespoke Project)',
        'cnt.o4': 'SOCIAL & ADS Package (Graphics)',
        'cnt.o5': 'BRANDING / LOGO Package',
        'cnt.o6': 'FULL BUSINESS Bundle (Web + Graphics)',
        'cnt.o7': 'Future CCTV Camera Installation Inquiry',
        'cnt.o8': 'Other inquiry',
        'foot.copy': '© 2026 Hardsec Service. Websites & business graphics (zero physical security).'
      }
    }
  };

  /* ------------------------------------------------------------------------
     3. STAN APLIKACJI I ELEMENTY DOM
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const scrollBar = document.getElementById('scroll-progress');
  const introStage = document.getElementById('intro-stage');
  const introLogo = document.getElementById('intro-logo');
  const introCue = document.getElementById('intro-cue');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuToggle = document.getElementById('menu-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const typewriterEl = document.getElementById('typewriter');
  const topicSelect = document.getElementById('topic-select');

  // Elementy kolorowego blura za kursorem
  const orbMain = document.getElementById('cursor-orb-main');
  const orbTrail = document.getElementById('cursor-orb-trail');

  // Elementy modala Portfolio
  const projectModal = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalResult = document.getElementById('modal-result');
  const modalDuration = document.getElementById('modal-duration');
  const modalPackage = document.getElementById('modal-package');
  const modalLiveLink = document.getElementById('modal-live-link');
  const modalOrderBtn = document.getElementById('modal-order-btn');

  let currentPage = 'start';
  let currentLang = readStorage('hardsec_lang', 'pl');
  let currentTheme = readStorage('hardsec_theme', 'dark');
  let activeModalProjectId = null;
  let countersAnimated = false;
  let themeFallbackTimer = null;

  function readStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignoruj ograniczenia pamięci w trybie prywatnym / iframe
    }
  }

  /* ------------------------------------------------------------------------
     4. INTERAKTYWNY KOLOROWY BLUR PODĄŻAJĄCY ZA KURSOREM NA KAŻDEJ SCENIE
     ------------------------------------------------------------------------ */
  function initCursorBlur() {
    if (prefersReducedMotion || !orbMain || !orbTrail) return;

    let targetX = window.innerWidth * 0.72;
    let targetY = window.innerHeight * 0.32;
    let mainX = targetX;
    let mainY = targetY;
    let trailX = targetX;
    let trailY = targetY;

    window.addEventListener(
      'pointermove',
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;

        const rx = targetX / Math.max(window.innerWidth, 1);
        const ry = targetY / Math.max(window.innerHeight, 1);

        const hue1 = Math.round(352 - rx * 38);
        const hue2 = Math.round(200 + rx * 95 + ry * 35) % 360;

        orbMain.style.setProperty('--orb-c1', `hsla(${hue1}, 88%, 54%, 0.92)`);
        orbTrail.style.setProperty('--orb-c2', `hsla(${hue2}, 86%, 56%, 0.85)`);
      },
      { passive: true }
    );

    function animateOrbs() {
      mainX += (targetX - mainX) * 0.12;
      mainY += (targetY - mainY) * 0.12;
      trailX += (targetX - trailX) * 0.045;
      trailY += (targetY - trailY) * 0.045;

      orbMain.style.transform = `translate3d(${mainX.toFixed(1)}px, ${mainY.toFixed(1)}px, 0)`;
      orbTrail.style.transform = `translate3d(${trailX.toFixed(1)}px, ${trailY.toFixed(1)}px, 0)`;

      requestAnimationFrame(animateOrbs);
    }

    requestAnimationFrame(animateOrbs);
  }

  /* ------------------------------------------------------------------------
     5. ANIMACJE TEKSTU: STABILNY CYBER-SCRAMBLE (ZERO SKAKANIA UKŁADU) + TYPEWRITER
     ------------------------------------------------------------------------ */
  const NARROW_PATTERN = /[IÍJL1.,:;!|/\-–—()[\]'"]/i;
  const WIDE_PATTERN = /[MW@#%]/i;
  const KEEP_STATIC_PATTERN = /[\s.,:;!?–—\-/&()]/;

  const SCRAMBLE_NARROW = 'I1|/:!';
  const SCRAMBLE_MEDIUM = 'ACEFHKLNPRSTXZ23457';
  const SCRAMBLE_WIDE = 'MWHXNK';

  function pickScrambleChar(ch) {
    if (KEEP_STATIC_PATTERN.test(ch)) return ch;
    if (NARROW_PATTERN.test(ch)) {
      return SCRAMBLE_NARROW[Math.floor(Math.random() * SCRAMBLE_NARROW.length)];
    }
    if (WIDE_PATTERN.test(ch)) {
      return SCRAMBLE_WIDE[Math.floor(Math.random() * SCRAMBLE_WIDE.length)];
    }
    return SCRAMBLE_MEDIUM[Math.floor(Math.random() * SCRAMBLE_MEDIUM.length)];
  }

  function scrambleText(el) {
    if (!el || prefersReducedMotion) return;

    if (!el.dataset.origText) {
      el.dataset.origText = el.textContent;
    }
    const target = el.dataset.origText;

    clearInterval(el._scrambleTimer);

    // Zmierz dokładną wysokość dla docelowego tekstu i zablokuj ją na czas animacji
    el.style.height = '';
    el.style.minHeight = '';
    el.textContent = target;

    const lockedHeight = el.getBoundingClientRect().height;
    if (lockedHeight > 0) {
      el.style.height = `${lockedHeight}px`;
      el.style.minHeight = `${lockedHeight}px`;
    }

    let frame = 0;
    const totalFrames = 16;

    el._scrambleTimer = setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * target.length);
      let output = '';

      for (let i = 0; i < target.length; i += 1) {
        const ch = target[i];
        output += i < revealCount ? ch : pickScrambleChar(ch);
      }

      el.textContent = output;

      if (frame >= totalFrames) {
        clearInterval(el._scrambleTimer);
        el.textContent = target;
        el.style.height = '';
        el.style.minHeight = '';
      }
    }, 26);
  }

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let typeTimer = null;

  function runTypewriter() {
    const phrases = TRANSLATIONS[currentLang].typePhrases;
    if (!typewriterEl) return;

    if (prefersReducedMotion) {
      typewriterEl.textContent = phrases[0];
      return;
    }

    const current = phrases[phraseIdx % phrases.length];

    if (!deleting) {
      charIdx += 1;
      typewriterEl.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        typeTimer = setTimeout(runTypewriter, 2000);
        return;
      }
      typeTimer = setTimeout(runTypewriter, 62);
    } else {
      charIdx -= 1;
      typewriterEl.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typeTimer = setTimeout(runTypewriter, 320);
        return;
      }
      typeTimer = setTimeout(runTypewriter, 32);
    }
  }

  function resetTypewriter() {
    clearTimeout(typeTimer);
    phraseIdx = 0;
    charIdx = 0;
    deleting = false;
    runTypewriter();
  }

  function animateCounters() {
    if (countersAnimated || prefersReducedMotion) return;
    countersAnimated = true;

    document.querySelectorAll('.count-num').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        el.textContent = `${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     6. MODAL PORTFOLIO (SZCZEGÓŁY REALIZACJI + LINK DO STRONY)
     ------------------------------------------------------------------------ */
  function renderProjectModal(projectId) {
    const project = PORTFOLIO_PROJECTS[projectId];
    if (!project || !projectModal) return;

    const data = project[currentLang] || project.pl;
    activeModalProjectId = projectId;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalResult.textContent = data.result;
    modalDuration.textContent = data.duration;
    modalPackage.textContent = data.packageLabel;

    if (modalLiveLink) {
      modalLiveLink.href = project.url;
    }

    modalDeliverables.innerHTML = '';
    data.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalDeliverables.appendChild(li);
    });

    modalOrderBtn.dataset.choosePkg = project.packageValue;
  }

  function openProjectModal(projectId) {
    renderProjectModal(projectId);
    if (!projectModal) return;
    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
    activeModalProjectId = null;
  }

  /* ------------------------------------------------------------------------
     7. OBSŁUGA JĘZYKA (PL / EN) I PŁYNNEGO MOTYWU (DARK <-> LIGHT)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('hardsec_theme', theme);
  }

  function spawnThemeWave(nextTheme) {
    if (!themeToggle) return;

    const rect = themeToggle.getBoundingClientRect();
    const wave = document.createElement('div');
    wave.className = `theme-wave ${nextTheme === 'light' ? 'to-light' : 'to-dark'}`;
    wave.style.setProperty('--wx', `${rect.left + rect.width / 2}px`);
    wave.style.setProperty('--wy', `${rect.top + rect.height / 2}px`);

    document.body.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  }

  function toggleThemeAnimated() {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    currentTheme = nextTheme;

    if (prefersReducedMotion) {
      applyTheme(nextTheme);
      return;
    }

    const root = document.documentElement;
    clearTimeout(themeFallbackTimer);
    root.classList.add('theme-transitioning');

    requestAnimationFrame(() => {
      spawnThemeWave(nextTheme);
      applyTheme(nextTheme);
    });

    themeFallbackTimer = setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 850);
  }

  function applyLanguage(lang, triggerScramble = false) {
    currentLang = TRANSLATIONS[lang] ? lang : 'pl';
    document.documentElement.lang = currentLang;
    writeStorage('hardsec_lang', currentLang);

    const dict = TRANSLATIONS[currentLang].strings;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        clearInterval(el._scrambleTimer);
        el.style.height = '';
        el.style.minHeight = '';
        if (dict[key].includes('<span>')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
        el.dataset.origText = el.textContent;
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    document.title = TRANSLATIONS[currentLang].pageTitles[currentPage] || TRANSLATIONS[currentLang].pageTitles.start;
    resetTypewriter();

    if (activeModalProjectId) {
      renderProjectModal(activeModalProjectId);
    }

    if (triggerScramble) {
      const activeH2 = document.querySelector(`.page[data-page="${currentPage}"] .scramble`);
      scrambleText(activeH2);
    }
  }

  /* ------------------------------------------------------------------------
     8. ROUTING PODSTRON (SPA)
     ------------------------------------------------------------------------ */
  function navigateTo(pageName, options = {}) {
    const targetSection = document.querySelector(`.page[data-page="${pageName}"]`);
    if (!targetSection) return;

    closeProjectModal();
    currentPage = pageName;

    document.querySelectorAll('.page').forEach((section) => {
      section.classList.toggle('active', section.dataset.page === pageName);
    });

    document.querySelectorAll('[data-nav]').forEach((link) => {
      if (link.dataset.nav === pageName) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (mobileMenu && !mobileMenu.hidden) {
      mobileMenu.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    }

    try {
      if (window.location.hash !== `#${pageName}`) {
        history.replaceState(null, '', `#${pageName}`);
      }
    } catch {
      // Ignoruj w ograniczonym środowisku
    }

    document.title = TRANSLATIONS[currentLang].pageTitles[pageName];

    if (pageName === 'start' && !options.replayIntro && !options.initialLoad && !prefersReducedMotion) {
      window.scrollTo({ top: window.innerHeight, behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    updateScrollEffects();
    revealVisibleElements();

    const heading = targetSection.querySelector('.scramble');
    if (heading) scrambleText(heading);
  }

  /* ------------------------------------------------------------------------
     9. EFEKT SCROLLA: PEŁNOEKRANOWE CZARNE INTRO + PASEK POSTĘPU
     ------------------------------------------------------------------------ */
  function updateScrollEffects() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollRatio = docHeight > 0 ? window.scrollY / docHeight : 0;
    if (scrollBar) {
      scrollBar.style.transform = `scaleX(${Math.min(Math.max(scrollRatio, 0), 1)})`;
    }

    if (currentPage !== 'start' || prefersReducedMotion) {
      header.classList.remove('header-hidden');
      return;
    }

    const vh = window.innerHeight || 1;
    const progress = Math.min(Math.max(window.scrollY / vh, 0), 1);

    const scale = 1.25 - progress * 0.9;
    const logoOpacity = Math.max(0, 1 - progress * 1.45);
    const stageOpacity = Math.max(0, 1 - Math.max(0, (progress - 0.2) / 0.78));
    const cueOpacity = Math.max(0, 1 - progress * 3.5);

    if (introLogo) {
      introLogo.style.transform = `scale(${scale.toFixed(3)})`;
      introLogo.style.opacity = logoOpacity.toFixed(3);
    }

    if (introStage) {
      introStage.style.opacity = stageOpacity.toFixed(3);
      introStage.style.pointerEvents = progress >= 0.92 ? 'none' : 'auto';
    }

    if (introCue) {
      introCue.style.opacity = cueOpacity.toFixed(3);
    }

    header.classList.toggle('header-hidden', progress < 0.72);

    if (progress > 0.65) {
      animateCounters();
    }
  }

  /* ------------------------------------------------------------------------
     10. ANIMACJE POJAWIANIA ELEMENTÓW (.rv)
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  function revealVisibleElements() {
    document.querySelectorAll('.page.active .rv').forEach((el, index) => {
      el.style.transitionDelay = `${(index % 4) * 0.06}s`;
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     11. INTERAKCJE UI (DELEGACJA ZDARZEŃ)
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (event) => {
    const navTrigger = event.target.closest('[data-nav]');
    if (navTrigger) {
      event.preventDefault();
      navigateTo(navTrigger.dataset.nav, {
        replayIntro: navTrigger.dataset.replayIntro === 'true'
      });
      return;
    }

    const langBtn = event.target.closest('[data-lang]');
    if (langBtn) {
      applyLanguage(langBtn.dataset.lang, true);
      return;
    }

    const previewTab = event.target.closest('[data-preview]');
    if (previewTab) {
      const target = previewTab.dataset.preview;
      document.querySelectorAll('[data-preview]').forEach((btn) => {
        const active = btn.dataset.preview === target;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-preview-body]').forEach((body) => {
        body.classList.toggle('active', body.dataset.previewBody === target);
      });
      return;
    }

    const portFilterBtn = event.target.closest('[data-port-filter]');
    if (portFilterBtn) {
      const cat = portFilterBtn.dataset.portFilter;
      document.querySelectorAll('[data-port-filter]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.portFilter === cat);
      });
      document.querySelectorAll('.port-card').forEach((card) => {
        const match = cat === 'all' || card.dataset.portCat === cat;
        card.classList.toggle('hidden', !match);
      });
      return;
    }

    const openProjBtn = event.target.closest('[data-open-project]');
    if (openProjBtn) {
      openProjectModal(openProjBtn.dataset.openProject);
      return;
    }

    if (event.target.closest('[data-close-modal]')) {
      closeProjectModal();
      return;
    }

    const filterBtn = event.target.closest('[data-filter]');
    if (filterBtn) {
      const cat = filterBtn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filter === cat);
      });
      document.querySelectorAll('.price-card').forEach((card) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('hidden', !match);
      });
      return;
    }

    const pkgBtn = event.target.closest('[data-choose-pkg]');
    if (pkgBtn) {
      const value = pkgBtn.dataset.choosePkg;
      if (topicSelect) topicSelect.value = value;
      navigateTo('kontakt');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
    }
  });

  if (introCue) {
    introCue.addEventListener('click', () => {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleThemeAnimated);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const willOpen = mobileMenu.hidden;
      mobileMenu.hidden = !willOpen;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
    });
  }

  document.querySelectorAll('.tag').forEach((tag) => {
    tag.addEventListener('mouseenter', () => scrambleText(tag));
  });

  const copyEmailBtn = document.getElementById('copy-email');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('kontakt@hardsec.pl');
      } catch {
        // Fallback bez błędu
      }
      copyEmailBtn.textContent = TRANSLATIONS[currentLang].strings['cnt.copied'];
      setTimeout(() => {
        copyEmailBtn.textContent = TRANSLATIONS[currentLang].strings['cnt.copyEmail'];
      }, 2200);
    });
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const subject = `Hardsec Service — ${data.get('topic')}`;
      const body =
        `Imię / Firma: ${data.get('name')}\n` +
        `Kontakt: ${data.get('contact')}\n` +
        `Temat: ${data.get('topic')}\n\n` +
        `${data.get('message')}`;

      window.location.href = `mailto:kontakt@hardsec.pl?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ------------------------------------------------------------------------
     12. START APLIKACJI
     ------------------------------------------------------------------------ */
  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  window.addEventListener('resize', updateScrollEffects);

  initCursorBlur();
  applyTheme(currentTheme);
  applyLanguage(currentLang, false);

  const initialHash = window.location.hash.replace('#', '');
  const validInitial = document.querySelector(`.page[data-page="${initialHash}"]`) ? initialHash : 'start';
  navigateTo(validInitial, { initialLoad: true });
})();
