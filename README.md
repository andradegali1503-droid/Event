<div align="center">

# 💥 COMICVERSE® FREESTYLE FEST
### `¡EL CÓMIC SALE A LA CALLE!`
**COMICS WITHOUT RULES! · ARTISTS. FREAKS. COLLECTORS. · WELCOME TO THE CRAZY SIDE OF ART.**

[![Art Direction](https://img.shields.io/badge/ART_DIRECTION-INDIE_FANZINE_·_STREET_ART_·_RISOGRAPH-F04438?style=for-the-badge&labelColor=171717&color=FFD83D)](#)
[![Architecture](https://img.shields.io/badge/FRAMEWORK-NEXT.JS_15_APP_ROUTER_·_TYPESCRIPT-3155D9?style=for-the-badge&labelColor=171717&color=3155D9)](#)
[![State & Forms](https://img.shields.io/badge/STATE_&_FORMS-ZUSTAND_·_REACT_HOOK_FORM_·_ZOD-B8D957?style=for-the-badge&labelColor=171717&color=B8D957)](#)
[![Illustration](https://img.shields.io/badge/ARTWORK-100%25_ORIGINAL_HAND--INKED_SVG-FF78AD?style=for-the-badge&labelColor=171717&color=FF78AD)](#)

</div>

---

```text
┌──────────────────────────────────────────────────────────────────────────────────────┐
│  ★ ZINE #01 · EDICIÓN CALLEJERA ★     "WELCOME TO THE CRAZY SIDE OF ART!"           │
│  [ CÓMIC UNDERGROUND ]  ×  [ FANZINES & SERIGRAFÍA ]  ×  [ MANGA ]  ×  [ COSPLAY ]  │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

## 01 ★ CONCEPTO CREATIVO: FREESTYLE COMIC CULTURE

**COMICVERSE® FREESTYLE (`Event`)** es la experiencia digital de un festival internacional de cómic, fanzines independientes, ilustración, manga, cosplay y cultura urbana. Diseñado como si un **colectivo de ilustradores, fanzineros y artistas callejeros** hubiera tomado la web con tijeras, cinta de carrocero (`masking-tape`), tinta china, pegatinas troqueladas y serigrafía.

- **Cero Cyberpunk / Cero Plantilla SaaS:** Sin hologramas ni clichés futuristas. Pura textura de papel analógico, tramas de impresión *Ben-Day dots*, tipografía dibujada a mano y bordes entintados de `4px`.
- **Ilustración Original Protagonista en el Hero:** La portada del festival (`src/components/FanzineIllustrations.tsx`) está protagonizada por una **ilustración vectorial 100% original hecha a mano** (una artista manga con pincel gigante entintado, un monstruo Kaiju skater de tres ojos y un personaje Boombox urbano sobre un monopatín con la explosión `"¡BOOM!"`).

---

## 02 ★ PALETA RISOGRÁFICA & DE CARTEL ALTERNATIVO

Cada sección cambia de soporte cromático (blanco papel, negro tinta, amarillo intenso, verde lima, rojo tomate, azul cobalto y rosa chicle) para evitar cualquier monotonía visual:

| Color de Imprenta | Hex | Token Tailwind | Uso en el Fanzine |
| :--- | :--- | :--- | :--- |
| **Blanco Papel** | `#F7F1E5` | `zpaper` | Papel cálido de fanzine en Hero, Mural de Polaroids y Ubicación |
| **Negro Tinta** | `#171717` | `zink` | Tinta china de rotulador, bordes de viñeta, sombras duras (`6px 6px 0 #171717`) |
| **Rojo Tomate** | `#F04438` | `zred` | Cartel punk de Cosplay Contest, sellos urgentes y CTAs *"¡QUIERO ESTAR AHÍ!"* |
| **Amarillo Intenso** | `#FFD83D` | `zyellow` | Doble página de Zonas Temáticas, stickers troquelados y pases destacados |
| **Azul Cobalto** | `#3155D9` | `zblue` | Callejón de Fanzines (Expositores & Artist Alley) y etiquetas técnicas |
| **Rosa Chicle** | `#FF78AD` | `zpink` | Consultorio Fanzinero (FAQ), marcadores de *"Mi Ruta"* y stickers pop-art |
| **Verde Lima** | `#B8D957` | `zlime` | Cartel de Horarios (*Gig Poster Setlist*) y sellos de confirmación |

---

## 03 ★ COMPOSICIONES ÚNICAS POR SECCIÓN & 3 USER JOURNEYS

1. **Portada de Fanzine Gigante (`HeroSection.tsx`):** Titular gigante inclinado *"¡EL CÓMIC SALE A LA CALLE!"*, ilustración original entintada sujeta con cinta adhesiva, stickers de Fecha/Ubicación/Horarios/Ciudad, cuenta atrás estampada y botón **"¡QUIERO ESTAR AHÍ! (ENTRADAS)"**.
2. **Manifiesto en Recortes de Papel (`AboutSection.tsx`):** Sobre fondo `#171717` Negro Tinta con notas pegadas con cinta de carrocero y sello *"COMICS WITHOUT RULES!"*.
3. **Doble Página de Zonas Temáticas (`ZonesSection.tsx`):** Sobre `#FFD83D` Amarillo Intenso con cuadrícula irregular asimétrica (`col-span-4` y `col-span-6` alternados) para las 8 zonas (`01 COMIC ZONE` a `08 SCI-FI & FANTASY`).
4. **Mural de Polaroids & Sketchbook (`GuestsSection.tsx` — *Journey 1*):** *"MEET YOUR HEROES."* Los invitados especiales se presentan como **fotografías Polaroid y hojas de cuaderno de bocetos** pegadas con cinta adhesiva en distintos ángulos, con notas en rotulador (`Permanent Marker`) y filtros por disciplina.
5. **Cartel de Concierto / Gig Poster Setlist (`ScheduleSection.tsx` — *Journey 2*):** *"YOUR NEXT ADVENTURE STARTS HERE."* Programa interactivo por días (*Viernes / Sábado / Domingo*) y categorías sobre `#B8D957` Verde Lima. Permite guardar actividades favoritas en **"Mi Ruta del Festival"** con persistencia real en `Zustand`.
6. **Póster Callejero de Cosplay DIY (`CosplaySection.tsx`):** *"BE WHOEVER YOU WANT TO BE."* Sobre `#F04438` Rojo Tomate con modal de inscripción al **Cosplay Contest** validado con `React Hook Form` + `Zod`.
7. **Callejón de Fanzines & Croquis Interactivo (`ExhibitorsSection.tsx` — *Journey 3*):** *"DISCOVER. COLLECT. CREATE."* Sobre `#3155D9` Azul Cobalto. Incluye buscador en tiempo real, etiquetas horizontales estilo cajas de cerillas, **Croquis Callejero Interactivo por Naves** (haz clic en una nave para filtrar sus stands) y modal de solicitud de mesa con `Zod`.
8. **Pases Serigrafiados Troquelados (`TicketsSection.tsx` — *Journey 1*):** *"YOUR PASS TO ANOTHER UNIVERSE."* 4 acreditaciones colgantes con ranura de lanyard y talón inferior separable con línea de corte discontinua.

---

## 04 ★ STACK TECNOLÓGICO & RENDIMIENTO (NEXT.JS 15 APP ROUTER)

- **Next.js 15 (App Router) + React 18 + TypeScript** (Server Components en la raíz y Client Components modulares con `next/dynamic` code-splitting).
- **Zero-CLS Typography (`next/font/google`):** Auto-alojamiento nativo de `Anton`, `Bangers`, `Permanent Marker`, `Plus Jakarta Sans` y `Space Mono`.
- **Zustand Persistent Store (`src/store/useEventStore.ts`):** Persistencia en `localStorage` de la agenda personalizada del visitante (*"Mi Ruta"*).
- **React Hook Form + Zod:** Validación tipada y accesible (WCAG 2.2 AA) en los formularios de Cosplay Contest, Solicitud de Mesa de Expositor y Boletín Fanzinero (Newsletter).

```bash
# 1. Entrar al directorio del proyecto
cd Event

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor Next.js (puerto 3005)
npm run dev

# 4. Compilar versión estática de producción
npm run build
```

---

<div align="center">
  <sub>Creado con metodología <b>UI/UX Pro Max</b> · <b>COMICVERSE® FREESTYLE FEST — HECHO CON TINTA Y AMOR AL CÓMIC</b></sub>
</div>
