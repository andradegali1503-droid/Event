import React from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ZonesSection } from '@/components/ZonesSection';

// Next.js App Router Performance Optimization (ui-ux-pro-max verified):
// Dynamic Code-Splitting for heavy interactive sections below the initial viewport
const GuestsSection = dynamic(() =>
  import('@/components/GuestsSection').then((mod) => mod.GuestsSection)
);
const ScheduleSection = dynamic(() =>
  import('@/components/ScheduleSection').then((mod) => mod.ScheduleSection)
);
const CosplaySection = dynamic(() =>
  import('@/components/CosplaySection').then((mod) => mod.CosplaySection)
);
const ExhibitorsSection = dynamic(() =>
  import('@/components/ExhibitorsSection').then((mod) => mod.ExhibitorsSection)
);
const TicketsSection = dynamic(() =>
  import('@/components/TicketsSection').then((mod) => mod.TicketsSection)
);
const LocationSponsorsFaqSection = dynamic(() =>
  import('@/components/LocationSponsorsFaqSection').then((mod) => mod.LocationSponsorsFaqSection)
);
const Footer = dynamic(() => import('@/components/Footer').then((mod) => mod.Footer));
const InteractiveModals = dynamic(() =>
  import('@/components/InteractiveModals').then((mod) => mod.InteractiveModals)
);

export default function ComicversePage() {
  return (
    <div className="min-h-screen bg-cvblack text-cvwhite relative">
      {/* Skip to Main Content Link for WCAG 2.2 AA Keyboard Accessibility */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:bg-cvyellow focus:text-cvblack focus:font-mono focus:text-xs focus:font-extrabold"
      >
        SALTAR AL CONTENIDO PRINCIPAL
      </a>

      {/* 4. Sticky Navigation with Persona Quick-Switcher & My Agenda Counter */}
      <Navbar />

      {/* Main Festival Content */}
      <main id="contenido-principal">
        {/* 3. Hero Section — Classic Comic Cover Issue #01 with Priority LCP Image */}
        <HeroSection />

        {/* 5. About — Multi-Panel Splash Collage */}
        <AboutSection />

        {/* 6. Experiencias y Zonas Temáticas (01 a 08 Comic Longbox Tabs) */}
        <ZonesSection />

        {/* 7. Special Guests — CGC 9.8 Graded Collector Slabs */}
        <GuestsSection />

        {/* 8. Event Schedule — Interactive Pull-List Schedule with Zustand Persistence */}
        <ScheduleSection />

        {/* 9. Cosplay Experience */}
        <CosplaySection />

        {/* 10. Exhibitors & Artist Alley Directory + Interactive Clickable Floor Plan */}
        <ExhibitorsSection />

        {/* 11. Entradas — Perforated Convention Lanyard Badges */}
        <TicketsSection />

        {/* 12. Location, 13. Sponsors, 14. FAQ & 15. Final CTA */}
        <LocationSponsorsFaqSection />
      </main>

      {/* 16. Footer with React Hook Form + Zod Newsletter */}
      <Footer />

      {/* Interactive Modals & Personal Agenda Drawer (Journeys 1, 2 & 3) */}
      <InteractiveModals />
    </div>
  );
}
