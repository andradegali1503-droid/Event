'use client';

import React, { useState } from 'react';
import { EXHIBITORS_DIRECTORY, ExhibitorItem } from '@/data/comicverseData';
import { useEventStore } from '@/store/useEventStore';
import { Search, Map, Grid, Store, Sparkles, Compass } from 'lucide-react';

export const ExhibitorsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TODOS');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const openModal = useEventStore((s) => s.openModal);

  const categories = [
    'TODOS',
    'Editorial & Cómic',
    'Manga & Anime',
    'Artist Alley',
    'Gaming & Tech',
    'Coleccionismo',
  ];

  const filteredExhibitors = EXHIBITORS_DIRECTORY.filter((ex) => {
    const matchesCategory = selectedCategory === 'TODOS' || ex.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      ex.name.toLowerCase().includes(q) ||
      ex.description.toLowerCase().includes(q) ||
      ex.standNumber.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const handleSelectMapSector = (categoryFilter: string) => {
    setSelectedCategory(categoryFilter);
    setViewMode('grid');
  };

  const zineStickerColors = [
    'bg-zyellow',
    'bg-zpink',
    'bg-zlime',
    'bg-zpaper',
    'bg-zyellow',
    'bg-zpink',
  ];

  return (
    <section
      id="expositores"
      aria-labelledby="exhibitors-heading"
      className="cv-section-perf py-20 lg:py-32 bg-zblue text-zpaper bg-ink-dots border-b-4 border-zink"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Zine Wall Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-12 border-b-4 border-zpaper/30 font-mono text-xs font-bold">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-zyellow text-zink border-2 border-zink uppercase -rotate-1">
              CALLEJÓN DE FANZINES // ARTIST ALLEY &amp; STANDS
            </span>
            <span className="text-zpaper uppercase tracking-wider">
              AUTOEDICIÓN · SERIGRAFÍA · EDITORIALES · TIENDAS
            </span>
          </div>
          <button
            type="button"
            onClick={() => openModal({ type: 'exhibitor' })}
            className="px-3 py-1 bg-zpink text-zink border-2 border-zink font-extrabold uppercase cursor-pointer"
          >
            ¿TIENES UN FANZINE O TIENDA? PIDE TU MESA →
          </button>
        </div>

        {/* Exact Required Title: "DISCOVER. COLLECT. CREATE." */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <span className="font-marker text-xl text-zyellow block mb-1">
              ★ &quot;WELCOME TO THE CRAZY SIDE OF ART!&quot;
            </span>
            <h2
              id="exhibitors-heading"
              className="font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-zpaper leading-[0.9]"
            >
              DISCOVER. COLLECT.{' '}
              <span className="inline-block bg-zlime text-zink px-4 py-0.5 border-4 border-zink shadow-ink rotate-1">
                CREATE.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openModal({ type: 'exhibitor' })}
              className="zine-btn min-h-[50px] px-6 py-3 bg-zyellow hover:bg-zpink text-zink font-display text-lg tracking-wider uppercase inline-flex items-center gap-2 cursor-pointer"
            >
              <Store className="w-5 h-5" aria-hidden="true" />
              <span>SOLICITAR MESA / STAND</span>
            </button>
          </div>
        </div>

        {/* Search Input + Category Filters + Sketchbook Map Toggle */}
        <div className="bg-zpaper text-zink border-4 border-zink p-5 mb-12 space-y-5 shadow-ink">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 relative">
              <label htmlFor="exhibitor-search" className="sr-only">
                Buscar expositor, fanzinero o número de stand
              </label>
              <Search
                className="w-5 h-5 text-zred absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="exhibitor-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar fanzine, ilustrador o mesa (ej. AA-08, Manga, Kitsune)..."
                className="w-full min-h-[48px] pl-12 pr-4 py-2.5 bg-white border-3 border-zink font-sans text-sm font-semibold text-zink placeholder:text-zink/50"
              />
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`zine-btn min-h-[44px] px-4 py-2 font-mono text-xs font-extrabold uppercase inline-flex items-center gap-2 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-zred text-zpaper'
                    : 'bg-white text-zink hover:bg-zyellow'
                }`}
              >
                <Grid className="w-4 h-4" aria-hidden="true" />
                <span>MURO DE STANDS ({filteredExhibitors.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                aria-pressed={viewMode === 'map'}
                className={`zine-btn min-h-[44px] px-4 py-2 font-mono text-xs font-extrabold uppercase inline-flex items-center gap-2 cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-zred text-zpaper'
                    : 'bg-white text-zink hover:bg-zyellow'
                }`}
              >
                <Map className="w-4 h-4" aria-hidden="true" />
                <span>CROQUIS DEL RECINTO</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t-2 border-dashed border-zink/30">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 font-mono text-xs font-extrabold uppercase border-2 border-zink transition-transform cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-zyellow text-zink -rotate-1 shadow-ink-sm'
                    : 'bg-white text-zink hover:bg-zlime'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Sketchbook Map vs Horizontal Ticket/Zine Directory */}
        {viewMode === 'map' ? (
          <div className="bg-zpaper text-zink border-4 border-zink p-6 sm:p-8 shadow-ink-lg space-y-6 bg-sketch-grid">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-3 border-zink">
              <div>
                <span className="font-mono text-xs text-zred uppercase font-extrabold flex items-center gap-1.5">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>CROQUIS CALLEJERO DEL FESTIVAL // PULSA UN BARRIO PARA VER SUS MESAS</span>
                </span>
                <h3 className="font-display text-3xl text-zink uppercase mt-1">
                  MAPA DE NAVES, MESAS DE FANZINE Y ESCENARIOS
                </h3>
              </div>
              <button
                type="button"
                onClick={() => handleSelectMapSector('TODOS')}
                className="zine-btn px-4 py-2 bg-zyellow text-zink font-mono text-xs font-extrabold uppercase cursor-pointer"
              >
                VER TODAS LAS MESAS →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <button
                type="button"
                onClick={() => handleSelectMapSector('Editorial & Cómic')}
                className="md:col-span-4 text-left bg-zyellow border-3 border-zink p-6 shadow-ink-sm -rotate-1 hover:rotate-0 transition-transform cursor-pointer"
              >
                <span className="px-2.5 py-0.5 bg-zink text-zpaper font-mono text-xs font-bold">
                  NAVE A · NORTE
                </span>
                <h4 className="font-display text-2xl text-zink uppercase mt-2">
                  01. COMIC ZONE &amp; INDIE PRESS
                </h4>
                <p className="font-sans text-xs text-zink/85 font-semibold mt-1">
                  Stands A-01 a A-20 · Editoriales independientes, serigrafía y novela gráfica.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMapSector('Manga & Anime')}
                className="md:col-span-4 text-left bg-zpink border-3 border-zink p-6 shadow-ink-sm rotate-1 hover:rotate-0 transition-transform cursor-pointer"
              >
                <span className="px-2.5 py-0.5 bg-zink text-zpaper font-mono text-xs font-bold">
                  NAVE A · ESTE
                </span>
                <h4 className="font-display text-2xl text-zink uppercase mt-2">
                  02. MANGA &amp; AKIHABARA ALLEY
                </h4>
                <p className="font-sans text-xs text-zink/85 font-semibold mt-1">
                  Stands A-21 a A-40 · Manga, cultura japonesa, vinilos y artbooks.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMapSector('Coleccionismo')}
                className="md:col-span-4 text-left bg-zlime border-3 border-zink p-6 shadow-ink-sm -rotate-1 hover:rotate-0 transition-transform cursor-pointer"
              >
                <span className="px-2.5 py-0.5 bg-zink text-zpaper font-mono text-xs font-bold">
                  NAVE A · SUR
                </span>
                <h4 className="font-display text-2xl text-zink uppercase mt-2">
                  06. COLLECTORS &amp; ART TOYS
                </h4>
                <p className="font-sans text-xs text-zink/85 font-semibold mt-1">
                  Stands C-01 a C-25 · Art toys de autor, figuras, vinilo y coleccionismo.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMapSector('Artist Alley')}
                className="md:col-span-7 text-left bg-white border-3 border-zink p-6 shadow-ink-sm rotate-1 hover:rotate-0 transition-transform cursor-pointer"
              >
                <span className="px-2.5 py-0.5 bg-zred text-zpaper font-mono text-xs font-bold">
                  PASILLO CENTRAL · MESAS AA-01 A AA-120
                </span>
                <h4 className="font-display text-3xl text-zink uppercase mt-2">
                  05. ARTIST ALLEY &amp; ZINE MARKET
                </h4>
                <p className="font-sans text-xs text-zink/85 font-semibold mt-1">
                  Más de 120 mesas de ilustradores, fanzineros, pegatinas, risografía y dibujo en
                  directo.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMapSector('Gaming & Tech')}
                className="md:col-span-5 text-left bg-zyellow border-3 border-zink p-6 shadow-ink-sm -rotate-1 hover:rotate-0 transition-transform cursor-pointer"
              >
                <span className="px-2.5 py-0.5 bg-zblue text-zpaper font-mono text-xs font-bold">
                  NAVE B · ZONA ARCADE
                </span>
                <h4 className="font-display text-2xl text-zink uppercase mt-2">
                  04. INDIE GAMING &amp; RETRO ARCADE
                </h4>
                <p className="font-sans text-xs text-zink/85 font-semibold mt-1">
                  Stands B-01 a B-35 · Estudios indie, recreativas clásicas y torneos.
                </p>
              </button>
            </div>
          </div>
        ) : filteredExhibitors.length === 0 ? (
          <div className="bg-zpaper text-zink border-4 border-zink p-12 text-center space-y-4 shadow-ink">
            <Sparkles className="w-10 h-10 text-zred mx-auto" aria-hidden="true" />
            <h3 className="font-display text-3xl text-zink uppercase">
              NINGÚN STAND COINCIDE CON TU BÚSQUEDA
            </h3>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('TODOS');
              }}
              className="zine-btn min-h-[44px] px-6 py-2.5 bg-zyellow text-zink font-mono text-xs font-extrabold uppercase cursor-pointer"
            >
              MOSTRAR TODOS LOS EXPOSITORES
            </button>
          </div>
        ) : (
          /* Distinct Zine Label Stamp Layout (2-Column Horizontal Matchbox Labels) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredExhibitors.map((ex: ExhibitorItem, idx: number) => {
              const badgeBg = zineStickerColors[idx % zineStickerColors.length];
              return (
                <article
                  key={ex.id}
                  className={`bg-zpaper text-zink border-4 border-zink shadow-ink p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 ${
                    idx % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
                  } hover:rotate-0 transition-transform`}
                >
                  <div className="flex items-start gap-4">
                    {/* Big Hand-Stamped Monogram Patch */}
                    <div
                      className={`w-16 h-16 ${badgeBg} text-zink border-3 border-zink shadow-ink-sm font-display text-2xl flex flex-col items-center justify-center shrink-0 -rotate-3`}
                    >
                      <span>{ex.logoInitials}</span>
                      <span className="font-mono text-[9px] font-extrabold leading-none">
                        {ex.standNumber.replace('STAND ', '').replace('MESA ', '')}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 bg-zink text-zpaper font-mono text-[10px] font-bold uppercase">
                          {ex.standNumber}
                        </span>
                        <span className="font-mono text-[11px] font-extrabold text-zred uppercase">
                          {ex.category} · {ex.demoTag}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl text-zink uppercase">
                        {ex.name}
                      </h3>

                      <p className="font-sans text-xs sm:text-sm text-zink/85 font-medium leading-relaxed">
                        {ex.description}
                      </p>

                      <div className="pt-1 flex items-center gap-3 font-mono text-xs font-bold text-zblue">
                        <span>{ex.socialHandle}</span>
                        <span className="text-zink/50">·</span>
                        <span className="text-zink/70">{ex.hallZone}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
