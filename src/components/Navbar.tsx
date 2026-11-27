'use client';

import React, { useState, useEffect } from 'react';
import { Ticket, Bookmark, Menu, X, Sparkles } from 'lucide-react';
import { useEventStore, AudienceRole } from '@/store/useEventStore';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const savedScheduleIds = useEventStore((s) => s.savedScheduleIds);
  const setAgendaDrawerOpen = useEventStore((s) => s.setAgendaDrawerOpen);
  const activeAudienceRole = useEventStore((s) => s.activeAudienceRole);
  const setActiveAudienceRole = useEventStore((s) => s.setActiveAudienceRole);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'El evento', href: '#el-evento' },
    { label: 'Invitados', href: '#invitados' },
    { label: 'Actividades', href: '#actividades' },
    { label: 'Programa', href: '#programa' },
    { label: 'Expositores', href: '#expositores' },
    { label: 'Información', href: '#informacion' },
  ];

  const roles: { id: AudienceRole; label: string; targetHref: string }[] = [
    { id: 'VISITANTE', label: 'Visitante', targetHref: '#entradas' },
    { id: 'FAN', label: 'Fan / Cosplayer', targetHref: '#programa' },
    { id: 'EXPOSITOR', label: 'Expositor / Fanzinero', targetHref: '#expositores' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-zpaper/95 backdrop-blur-md border-b-4 border-zink py-2.5 shadow-sm'
          : 'bg-zpaper border-b-4 border-zink py-3.5'
      }`}
    >
      {/* Top Fanzine Street Strip */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-2 mb-2 border-b-2 border-dashed border-zink/25 hidden md:flex items-center justify-between font-mono text-[11px]">
        <div className="flex items-center gap-2 text-zink font-bold">
          <span className="px-2 py-0.5 bg-zred text-zpaper border border-zink uppercase">
            FREESTYLE ZINE FEST
          </span>
          <span className="font-marker text-sm text-zblue">
            &quot;COMICS WITHOUT RULES! · ARTISTS. FREAKS. COLLECTORS.&quot;
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-zink/70 uppercase font-bold">Tu ruta:</span>
          {roles.map((r) => (
            <a
              key={r.id}
              href={r.targetHref}
              onClick={() => setActiveAudienceRole(r.id)}
              className={`px-2.5 py-0.5 border-2 border-zink transition-transform uppercase font-bold ${
                activeAudienceRole === r.id
                  ? 'bg-zyellow text-zink -rotate-1 shadow-ink-sm'
                  : 'bg-white text-zink hover:bg-zlime'
              }`}
            >
              {r.label}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Hand-Cut Zine Stamp Logo */}
        <a
          href="#inicio"
          aria-label="COMICVERSE Freestyle Inicio"
          className="group flex items-center gap-3 cursor-pointer"
        >
          <div className="w-12 h-12 bg-zred text-zpaper border-3 border-zink shadow-ink-sm flex items-center justify-center font-comic text-3xl tracking-wider -rotate-6 group-hover:rotate-3 transition-transform">
            CV!
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl sm:text-3xl tracking-wide text-zink leading-none uppercase">
              COMIC<span className="text-zred">VERSE</span>
            </span>
            <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-zblue uppercase">
              FANZINE · MANGA · STREET ART FEST
            </span>
          </div>
        </a>

        {/* Desktop Sticky Navigation */}
        <nav aria-label="Navegación principal del festival" className="hidden xl:flex items-center gap-5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-zink hover:bg-zyellow hover:border-zink border-2 border-transparent transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Mi Ruta (Agenda) + COMPRAR ENTRADAS Sticker CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setAgendaDrawerOpen(true)}
            aria-label={`Abrir Mi Agenda personalizada (${savedScheduleIds.length} actividades guardadas)`}
            className="zine-btn min-h-[44px] px-3.5 py-2 bg-zpink text-zink flex items-center gap-2 font-mono text-xs font-bold uppercase cursor-pointer"
          >
            <Bookmark className="w-4 h-4 fill-zink" aria-hidden="true" />
            <span className="hidden sm:inline">MI RUTA</span>
            <span className="px-1.5 py-0.5 bg-zpaper text-zink border border-zink font-extrabold text-[11px]">
              {savedScheduleIds.length}
            </span>
          </button>

          <a
            href="#entradas"
            className="zine-btn min-h-[44px] px-5 py-2.5 bg-zyellow hover:bg-zlime text-zink font-display text-base sm:text-lg tracking-wider uppercase inline-flex items-center gap-2 cursor-pointer"
          >
            <Ticket className="w-4 h-4" aria-hidden="true" />
            <span>COMPRAR ENTRADAS</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-zine-menu"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="xl:hidden min-w-[44px] min-h-[44px] bg-white border-3 border-zink shadow-ink-sm text-zink flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Zine Sheet */}
      {mobileMenuOpen && (
        <div
          id="mobile-zine-menu"
          className="xl:hidden bg-zpaper border-b-4 border-zink px-6 py-7 mt-3 shadow-xl"
        >
          <div className="mb-5 pb-4 border-b-2 border-dashed border-zink/30 flex flex-wrap gap-2">
            {roles.map((r) => (
              <a
                key={r.id}
                href={r.targetHref}
                onClick={() => {
                  setActiveAudienceRole(r.id);
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 bg-zyellow border-2 border-zink font-mono text-xs font-bold text-zink uppercase"
              >
                {r.label}
              </a>
            ))}
          </div>

          <nav aria-label="Menú móvil" className="flex flex-col space-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b-2 border-zink/15 font-display text-2xl tracking-wider text-zink hover:text-zred uppercase flex items-center justify-between"
              >
                <span>{item.label}</span>
                <Sparkles className="w-4 h-4 text-zred" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mt-6">
            <a
              href="#entradas"
              onClick={() => setMobileMenuOpen(false)}
              className="zine-btn w-full min-h-[50px] bg-zred text-zpaper font-display text-xl tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <Ticket className="w-5 h-5" aria-hidden="true" />
              <span>QUIERO ESTAR AHÍ · ENTRADAS</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
