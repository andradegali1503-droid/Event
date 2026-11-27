'use client';

import React from 'react';

// 100% Original Hand-Drawn Style Vector Art & Underground Comic Characters
// Created specifically for COMICVERSE FREESTYLE (No stock photos, no copyrighted characters)

export const HeroFanzineCoverIllustration: React.FC = () => {
  return (
    <div className="relative w-full select-none">
      {/* Masking Tape Strips Holding the Fanzine Cover */}
      <div
        aria-hidden="true"
        className="masking-tape absolute -top-4 left-10 z-30 w-28 h-8 -rotate-6"
      />
      <div
        aria-hidden="true"
        className="masking-tape absolute -top-3 right-12 z-30 w-24 h-8 rotate-12"
      />

      {/* Main Fanzine Cover Board */}
      <div className="relative bg-zpaper border-4 border-zink shadow-ink-lg p-3 sm:p-5 rotate-1 hover:rotate-0 transition-transform duration-300">
        {/* Top Fanzine Masthead Strip */}
        <div className="border-b-4 border-zink pb-2 mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-zred text-zpaper border-2 border-zink font-mono text-xs font-bold uppercase">
              ZINE #01
            </span>
            <span className="font-marker text-sm sm:text-base text-zink">
              EDICIÓN CALLEJERA · 100% TINTA &amp; PAPEL
            </span>
          </div>
          <span className="px-2 py-0.5 bg-zlime text-zink border-2 border-zink font-mono text-xs font-bold">
            PRECIO: ¡PURA CULTURA!
          </span>
        </div>

        {/* Original Hand-Inked Comic Collage SVG Artwork */}
        <div className="relative bg-zyellow border-4 border-zink overflow-hidden aspect-[4/4.1]">
          <svg
            viewBox="0 0 600 620"
            className="w-full h-full"
            role="img"
            aria-label="Ilustración original de fanzine con personajes de cómic urbano, monstruo skater, artista manga y onomatopeyas"
          >
            {/* Background Halftone & Sunburst Rays */}
            <defs>
              <pattern id="zineDots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="4" cy="4" r="2" fill="#171717" fillOpacity="0.14" />
              </pattern>
            </defs>

            {/* Risograph Color Blocks */}
            <rect width="600" height="620" fill="#FFD83D" />
            <polygon points="0,0 600,0 600,260 0,390" fill="#FF78AD" stroke="#171717" strokeWidth="6" />
            <polygon points="0,420 600,310 600,620 0,620" fill="#3155D9" stroke="#171717" strokeWidth="6" />
            <rect width="600" height="620" fill="url(#zineDots)" />

            {/* Comic Panel Divider Bars */}
            <line x1="295" y1="0" x2="255" y2="345" stroke="#171717" strokeWidth="8" />

            {/* PANEL 1 (TOP LEFT): ORIGINAL MANGA INK ARTIST CHARACTER */}
            <g transform="translate(28, 30)">
              {/* Speech Bubble */}
              <path
                d="M10,10 H190 V65 H75 L45,92 L52,65 H10 Z"
                fill="#F7F1E5"
                stroke="#171717"
                strokeWidth="5"
              />
              <text
                x="100"
                y="45"
                textAnchor="middle"
                fill="#171717"
                fontFamily="Bangers, Impact, sans-serif"
                fontSize="26"
                letterSpacing="1"
              >
                ¡DIBUJA SIN REGLAS!
              </text>

              {/* Character Head & Spiky Manga Hair */}
              <path
                d="M55,140 L30,105 L75,115 L95,82 L120,115 L165,92 L155,135 L185,155 L155,180 Z"
                fill="#171717"
                stroke="#171717"
                strokeWidth="4"
              />
              <circle cx="110" cy="175" r="46" fill="#F7F1E5" stroke="#171717" strokeWidth="6" />
              {/* Oversized Expressive Comic Glasses */}
              <rect x="74" y="158" width="32" height="24" rx="4" fill="#FFD83D" stroke="#171717" strokeWidth="5" />
              <rect x="114" y="158" width="32" height="24" rx="4" fill="#FFD83D" stroke="#171717" strokeWidth="5" />
              <line x1="106" y1="170" x2="114" y2="170" stroke="#171717" strokeWidth="5" />
              <circle cx="90" cy="170" r="5" fill="#171717" />
              <circle cx="130" cy="170" r="5" fill="#171717" />
              {/* Grin */}
              <path d="M92,196 Q110,214 130,196 Z" fill="#F04438" stroke="#171717" strokeWidth="4" />

              {/* Giant Ink Brush Held by Artist */}
              <line x1="35" y1="265" x2="205" y2="195" stroke="#171717" strokeWidth="14" strokeLinecap="round" />
              <path d="M195,182 L238,175 L212,212 Z" fill="#B8D957" stroke="#171717" strokeWidth="5" />
            </g>

            {/* PANEL 2 (TOP RIGHT): FRIENDLY 3-EYED SKATE KAIJU MONSTER */}
            <g transform="translate(305, 35)">
              {/* Monster Body */}
              <path
                d="M40,230 C25,110 75,55 145,55 C215,55 255,115 240,230 Z"
                fill="#B8D957"
                stroke="#171717"
                strokeWidth="7"
              />
              {/* Horns */}
              <path d="M65,85 L35,30 L95,62 Z" fill="#F04438" stroke="#171717" strokeWidth="5" />
              <path d="M215,85 L245,30 L185,62 Z" fill="#F04438" stroke="#171717" strokeWidth="5" />

              {/* Three Comic Eyes */}
              <circle cx="95" cy="128" r="20" fill="#F7F1E5" stroke="#171717" strokeWidth="5" />
              <circle cx="98" cy="128" r="8" fill="#171717" />
              <circle cx="145" cy="102" r="18" fill="#F7F1E5" stroke="#171717" strokeWidth="5" />
              <circle cx="145" cy="102" r="7" fill="#171717" />
              <circle cx="192" cy="128" r="20" fill="#F7F1E5" stroke="#171717" strokeWidth="5" />
              <circle cx="189" cy="128" r="8" fill="#171717" />

              {/* Monster Fang Smile */}
              <path
                d="M80,172 Q145,220 208,172"
                fill="none"
                stroke="#171717"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <polygon points="102,184 114,205 124,188" fill="#F7F1E5" stroke="#171717" strokeWidth="4" />
              <polygon points="165,188 176,205 188,184" fill="#F7F1E5" stroke="#171717" strokeWidth="4" />
            </g>

            {/* PANEL 3 (BOTTOM FULL SPREAD): STREET BOOMBOX ROBOT & SKATEBOARD */}
            <g transform="translate(45, 345)">
              {/* Flying Skateboard Deck */}
              <rect
                x="40"
                y="175"
                width="420"
                height="42"
                rx="21"
                fill="#F04438"
                stroke="#171717"
                strokeWidth="7"
              />
              {/* Skate Wheels */}
              <circle cx="115" cy="232" r="22" fill="#FFD83D" stroke="#171717" strokeWidth="7" />
              <circle cx="115" cy="232" r="7" fill="#171717" />
              <circle cx="385" cy="232" r="22" fill="#FFD83D" stroke="#171717" strokeWidth="7" />
              <circle cx="385" cy="232" r="7" fill="#171717" />

              {/* Boombox Retro Head Character Sitting on Deck */}
              <rect
                x="135"
                y="35"
                width="230"
                height="135"
                rx="12"
                fill="#F7F1E5"
                stroke="#171717"
                strokeWidth="7"
              />
              {/* Speakers */}
              <circle cx="188" cy="105" r="36" fill="#171717" />
              <circle cx="188" cy="105" r="16" fill="#FFD83D" stroke="#171717" strokeWidth="4" />
              <circle cx="312" cy="105" r="36" fill="#171717" />
              <circle cx="312" cy="105" r="16" fill="#FF78AD" stroke="#171717" strokeWidth="4" />
              {/* Cassette Tape Center */}
              <rect x="230" y="82" width="40" height="44" fill="#F04438" stroke="#171717" strokeWidth="4" />

              {/* Comic Action Burst Onomatopoeia */}
              <g transform="translate(375, -15) rotate(8)">
                <polygon
                  points="65,0 85,25 120,12 108,45 140,65 108,85 118,118 82,105 62,135 42,105 8,115 20,82 0,60 28,42 18,10 50,24"
                  fill="#FFD83D"
                  stroke="#171717"
                  strokeWidth="6"
                />
                <text
                  x="70"
                  y="78"
                  textAnchor="middle"
                  fill="#171717"
                  fontFamily="Bangers, Impact, sans-serif"
                  fontSize="34"
                >
                  ¡BOOM!
                </text>
              </g>
            </g>

            {/* Hand-Drawn Stars & Arrows */}
            <path
              d="M35,345 L55,320 L75,345 L50,335 Z"
              fill="#FFD83D"
              stroke="#171717"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* Bottom Hand-Written Fanzine Caption */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zink">
          <span className="font-bold">ARTE ORIGINAL DEL COLECTIVO COMICVERSE</span>
          <span className="font-marker text-zred text-sm">
            ★ &quot;WELCOME TO THE CRAZY SIDE OF ART!&quot;
          </span>
        </div>
      </div>

      {/* Floating Overlapping Stickers */}
      <div className="sticker-pill absolute -bottom-5 -left-3 z-30 bg-zlime text-zink px-4 py-2 -rotate-6 font-comic text-xl tracking-wider uppercase">
        ¡FANZINES &amp; STREET ART!
      </div>
      <div className="sticker-pill absolute -bottom-4 right-4 z-30 bg-zred text-zpaper px-4 py-2 rotate-6 font-mono text-xs font-bold uppercase">
        EDICIÓN LIMITADA · 100% INDIE
      </div>
    </div>
  );
};

export const HandDrawnArrowSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 80 50"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M5,35 Q35,10 68,25 M54,12 L72,25 L52,38"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HandDrawnStarSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M24 3L29.8 16.6L44.5 18.2L33.3 27.9L36.7 42.3L24 34.6L11.3 42.3L14.7 27.9L3.5 18.2L18.2 16.6L24 3Z"
      stroke="#171717"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

