# XPlease — Especificación UI/UX

**Documento:** Spec de interfaz y experiencia de usuario  
**Proyecto:** XPlease (X Papers / Bier Desk / Trust & Safety Please)  
**Versión:** 1.0.0  
**Idioma del documento y de la UI:** Castellano de España  
**Audiencia:** Frontend Agent, Content Agent, QA  
**Referencia de juego:** `docs/XPlease_GDD.md`  
**Principio rector:** maximizar el parecido visual y de interacción con la UI de **X (Twitter)** en modo oscuro, e injertar encima la fantasía burocrática de *Papers, Please* (sellos, rulebook, capital político, citaciones).

**Alcance de este documento:** layout, tokens, componentes, estados, wireframes ASCII, clases BEM, atajos de teclado, motion y accesibilidad.  
**Fuera de alcance:** JavaScript de producción, schemas de datos (ver GDD §11), prompts de imagen, textos largos de briefings/finales (viven en JSON de contenido).

---

# Índice

1. [Principios de diseño](#1-principios-de-diseño)
2. [Tokens de diseño](#2-tokens-de-diseño)
3. [Tipografía](#3-tipografía)
4. [Iconografía y métricas](#4-iconografía-y-métricas)
5. [Arquitectura de pantallas](#5-arquitectura-de-pantallas)
6. [Layout principal del turno (cola)](#6-layout-principal-del-turno-cola)
7. [Barra superior (HUD)](#7-barra-superior-hud)
8. [Sidebar izquierda — herramientas](#8-sidebar-izquierda--herramientas)
9. [Centro — Tweet card estilo X](#9-centro--tweet-card-estilo-x)
10. [Panel derecho — Sellos de acción](#10-panel-derecho--sellos-de-acción)
11. [Modales de decisión](#11-modales-de-decisión)
12. [Animaciones de sello](#12-animaciones-de-sello)
13. [Pantalla de título / menú](#13-pantalla-de-título--menú)
14. [Briefing matinal](#14-briefing-matinal)
15. [Banner de cambios de reglamento](#15-banner-de-cambios-de-reglamento)
16. [Informe de fin de día](#16-informe-de-fin-de-día)
17. [Pantallas de final / Game Over](#17-pantallas-de-final--game-over)
18. [Tutorial (día 1)](#18-tutorial-día-1)
19. [Crisis de burnout](#19-crisis-de-burnout)
20. [Sugerencias Grok (día 12+)](#20-sugerencias-grok-día-12)
21. [Estados, feedback y microcopy](#21-estados-feedback-y-microcopy)
22. [Atajos de teclado](#22-atajos-de-teclado)
23. [Responsive y breakpoints](#23-responsive-y-breakpoints)
24. [Accesibilidad](#24-accesibilidad)
25. [Audio UI (opcional)](#25-audio-ui-opcional)
26. [Convención BEM y mapa de clases](#26-convención-bem-y-mapa-de-clases)
27. [Checklist de implementación visual](#27-checklist-de-implementación-visual)
28. [Referencia cruzada GDD](#28-referencia-cruzada-gdd)

---

# 1. Principios de diseño

## 1.1 Jerarquía de fidelidad

| Prioridad | Qué imitar de X | Qué inventar (juego) |
|-----------|-----------------|----------------------|
| P0 | Tweet card, tipografía, colores dark, bordes, métricas, hashtags azules, avatar circular, Premium check | Sellos de acción, capital político, citaciones, burnout |
| P1 | Sidebar de navegación, hover de filas, focus ring azul, Community Notes box | Rulebook con pestañas de violaciones, inspect markers |
| P2 | Top bar de app (simplificada) | Ejes de capital en mini-barras |
| P3 | Menú de tres puntos, share (desactivados o decorativos) | Debug (solo F9) |

## 1.2 Fantasía visual

El jugador debe sentir:

1. **«Estoy en X»** — el centro de la pantalla es un post real de la plataforma.
2. **«Soy el fusible de Trust & Safety»** — a la derecha hay un panel de sellos que no existe en X real; es la mesa de *Papers, Please*.
3. **«Las reglas me miran»** — a la izquierda, herramientas frías de moderación, no un home feed.

## 1.3 Reglas de producto UI

- **Desktop-first** (1280×720 mínimo útil; 1440×900 ideal; 1920×1080 cómodo).
- **Modo oscuro por defecto** (único tema v1; light mode no prioritario).
- **Un tweet a la vez** en cola: no infinite scroll del feed de moderación.
- **groundTruth nunca visible** en UI de jugador (solo modo debug).
- **Motivos al eliminar** obligatorios: no se confirma remove sin ≥1 `violationId`.
- **No solo color** para estados críticos (citación, peligro, éxito): icono + texto + color.
- **Castellano de España** en toda la UI: «Eliminar», «Alcance», «Reglamento», «Citaciones», «ordenadores» si aparece, vosotros en briefings (contenido), UI más neutra en imperativo («Abrir», «Confirmar»).

## 1.4 Anti-patrones (prohibidos)

- Cards con sombras suaves tipo Material / iOS glass.
- Gradientes de marketing en botones primarios de acción (salvo sello stamp).
- Tipografía display «gamer» o pixel art.
- Rojo/verde sin contraste de texto (sellos llevan texto en blanco o negro según fondo).
- Tooltips que revelen la decisión correcta.
- Animaciones > 600 ms en el loop de decisión (excepto sello de impacto ~450–550 ms).

---

# 2. Tokens de diseño

## 2.1 Color — tokens obligatorios (GDD)

| Token CSS | Hex | Rol |
|-----------|-----|-----|
| `--x-black` | `#000000` | Fondo de viewport / app shell |
| `--x-navy` | `#15202B` | Superficies elevadas: cards, paneles, modales, sidebar items hover base |
| `--x-text` | `#E7E9EA` | Texto primario |
| `--x-blue` | `#1D9BF0` | Acento X: links, hashtags, mentions, CTAs secundarios, focus, Premium check fill |
| `--x-meta` | `#71767B` | Texto secundario / meta (handle, tiempo, labels de métricas) |
| `--x-border` | `#2F3336` | Bordes 1px, divisores, outlines de inputs |

## 2.2 Color — tokens de juego (sellos y feedback)

| Token CSS | Hex | Rol |
|-----------|-----|-----|
| `--xp-approve` | `#00BA7C` | Aprobar / éxito (verde X-like) |
| `--xp-remove` | `#F4212E` | Eliminar / peligro / citación |
| `--xp-escalate` | `#FFD400` | Escalar / alerta (ámbar; texto sobre él: `#0F1419` o negro) |
| `--xp-escalate-elon` | `#A855F7` | Escalar a Elon (púrpura) |
| `--xp-limit` | `#8B98A5` | Limitar alcance (gris frío) |
| `--xp-note` | `#FFAD1F` | Community Note (ámbar-naranja Notes) |
| `--xp-warn` | `#FF7A00` | Advertir / strike |
| `--xp-hover` | `#1E2732` | Hover de filas sobre navy |
| `--xp-overlay` | `rgba(0,0,0,0.65)` | Backdrop de modales |
| `--xp-notes-bg` | `#1A1A12` / navy con tinte | Fondo caja Community Notes |
| `--xp-notes-border` | `#536471` o `#FFD40033` | Borde notes |
| `--xp-focus-ring` | `#1D9BF0` | Outline 2px offset 2px |
| `--xp-burnout-high` | `#F4212E` | Burnout ≥70 |
| `--xp-burnout-mid` | `#FFD400` | Burnout 40–69 |
| `--xp-burnout-low` | `#00BA7C` | Burnout <40 |
| `--xp-stamp-ink-green` | `#00BA7C` | Tinta sello APPROVE |
| `--xp-stamp-ink-red` | `#F4212E` | Tinta sello REMOVE |
| `--xp-stamp-ink-yellow` | `#C9A000` | Tinta sello ESCALATE (más legible que pure yellow) |

## 2.3 Superficies y elevación

X real usa casi sin sombra: la profundidad se hace con **bordes** y **fondos** (black vs navy).

| Capa | Fondo | Borde |
|------|-------|-------|
| App shell | `#000000` | — |
| Panel lateral / right rail | `#000000` o `#15202B` | `1px solid #2F3336` |
| Tweet card | `#000000` (o navy si se prefiere contraste suave) | `1px solid #2F3336`; radius 0 en feed X clásico, **12–16px** en card aislada de juego OK |
| Modal | `#15202B` | `1px solid #2F3336`; radius 16px |
| Input / search | `#000000` | `#2F3336`; focus borde `#1D9BF0` |
| Chip / badge | transparente o `#1D9BF01a` | según tipo |

**Recomendación de producto:** el tweet card central sobre `#000000` con borde `#2F3336` y `border-radius: 16px` (card de moderación, no timeline full-bleed). Sidebar y actions sin radius exterior (flush a bordes de columna).

## 2.4 Espaciado

Escala base **4px**:

| Token | px | Uso |
|-------|-----|-----|
| `--sp-1` | 4 | micro gaps |
| `--sp-2` | 8 | icono–texto métricas |
| `--sp-3` | 12 | padding interno denso |
| `--sp-4` | 16 | padding card / gap columnas |
| `--sp-5` | 20 | separación bloques card |
| `--sp-6` | 24 | padding paneles |
| `--sp-8` | 32 | secciones de pantalla completa |
| `--sp-10` | 40 | vertical hero título |

## 2.5 Radios y bordes

| Elemento | Radius | Border |
|----------|--------|--------|
| Avatar | `50%` | ninguno o 0 |
| Media tweet | `16px` | ninguno |
| Botón CTA texto (no sello) | `9999px` (pill X) o `999px` | — |
| Modal | `16px` | 1px `#2F3336` |
| Input | `9999px` o `4px` search bar X | 1px |
| Sello de acción (botón) | `4px` (más «documento») | 2px dashed o solid ink |
| Chip Grok | `9999px` | 1px `#2F3336` |
| Tooltip | `8px` | — |

## 2.6 Z-index

| Capa | z-index | Elemento |
|------|---------|----------|
| Base | 0 | layout columnas |
| Sticky HUD | 100 | top bar |
| Dropdowns | 200 | menú escalar, tooltips |
| Drawer herramientas | 300 | paneles expandibles rulebook/inspect |
| Overlay | 400 | backdrop |
| Modal | 500 | remove reasons, community note, crisis |
| Stamp layer | 600 | animación sello sobre card |
| Tutorial spotlight | 700 | coach marks |
| Toast | 800 | feedback corto |
| Debug | 900 | panel F9 |

---

# 3. Tipografía

## 3.1 Stack Chirp-like (sistema)

X usa **Chirp** (propietaria). En web del juego se usa un stack que **imita métricas y estilo**:

```css
--font-sans: "TwitterChirp", "Chirp", -apple-system, BlinkMacSystemFont,
  "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```

Notas de implementación:

- No es obligatorio empaquetar Chirp real (licencia). El stack de sistema produce un look muy cercano.
- Opcional self-host de **Inter** o **Source Sans 3** solo si se unifica cross-OS; preferir stack nativo primero.
- `font-feature-settings` default; números tabulares en HUD: `font-variant-numeric: tabular-nums`.

## 3.2 Escala tipográfica

| Token | Size / Line | Weight | Uso |
|-------|-------------|--------|-----|
| `--text-meta` | 13px / 16px | 400 | handle, tiempo, labels HUD secundarios |
| `--text-body` | 15px / 20px | 400 | **cuerpo de tweet** (fidelidad X: 15px) |
| `--text-body-lg` | 17px / 24px | 400 | cuerpo tweet si viewport ≥1600 o preferencia legibilidad |
| `--text-name` | 15px / 20px | 700 | displayName en card |
| `--text-ui` | 14px / 18px | 500–700 | botones sidebar, labels de sello |
| `--text-hud` | 13px / 16px | 500 | barra superior |
| `--text-title` | 28–31px / 36px | 700–800 | pantallas título / final |
| `--text-section` | 20px / 24px | 700 | títulos de modal / informe |
| `--text-note` | 14px / 18px | 400 | Community Notes body |
| `--text-stamp` | 14–16px / 1 | 800 | texto del sello; tracking amplio; uppercase |

## 3.3 Colores de texto en contexto

| Contexto | Color |
|----------|-------|
| Cuerpo tweet | `#E7E9EA` |
| displayName | `#E7E9EA` |
| @handle · tiempo | `#71767B` |
| Hashtag / @mención / URL en texto | `#1D9BF0` (hover underline) |
| Métricas count | `#71767B` (hover icono tinte de acción) |
| Error form | `#F4212E` |
| Éxito toast | `#00BA7C` |
| Placeholder input | `#71767B` |

## 3.4 Truncado

- displayName: max 1 línea, ellipsis; max-width ~180–220px en header de card.
- handle: no wrap; ellipsis.
- Reply preview text: 2 líneas max, ellipsis.
- Rulebook titles: 2 líneas.

---

# 4. Iconografía y métricas

## 4.1 Estilo de iconos

- **Outline 1.5–2px**, esquina redondeada, estilo X (no filled salvo estado activo).
- Tamaño métricas: **18.75px** (viewBox 24, render ~18–20px) — X usa ~1.25em.
- Color default: `#71767B`.
- Hover por métrica:
  - Reply → azul `#1D9BF0` + bg bubble
  - Repost → verde `#00BA7C`
  - Like → rosa `#F91880`
  - Views → azul/gris
  - Bookmark → azul `#1D9BF0`

En XPlease las métricas son **solo presentación** (no interactivas para «dar like»). Cursor `default`; hover sutil permitido para fidelidad visual, sin cambiar datos.

## 4.2 Iconos de herramientas (sidebar)

| Herramienta | Icono sugerido | Label ES |
|-------------|----------------|----------|
| Reglamento | Libro / lista con escudo | Reglamento |
| Inspección | Lupa / expand | Inspección |
| Historial | Reloj / lista usuario | Historial |
| Premium | Check badge azul | Premium |
| Keywords | Resaltador / `#` | Keywords |
| Bot score | Radar / bot | Bot score |
| Descanso (opcional) | Pausa / café | Descanso |

## 4.3 Formato de números (métricas)

Reglas de display (castellano ES, punto de miles o compacto estilo X):

| Valor | Display |
|-------|---------|
| < 1000 | `412` |
| 1000–9999 | `1.2 mil` o `1,2K` — **elegir un estándar:** `1,2 mil` ES formal o `1,2K` look X. **Recomendado v1:** compacto X: `1,2K`, `8,4K`, `2,1M` con coma decimal ES. |
| ≥ 1_000_000 | `2,1M` |

Función de presentación: no inventar locales distintos entre card e informe.

---

# 5. Arquitectura de pantallas

## 5.1 Mapa de flujos

```
[boot / loading]
      │
      ▼
[title-screen] ──Nueva partida──► [briefing] ──► [rule-banner?] ──► [desk / cola]
      │                              ▲                                    │
      ├── Continuar ─────────────────┘                                    │
      ├── Créditos                                                        ▼
      └── Ajustes                                              [end-of-day report]
                                                                     │
                                              ┌──────────────────────┼──────────────────────┐
                                              ▼                      ▼                      ▼
                                         [briefing D+1]        [ending screen]        [game over fired]
```

## 5.2 IDs de pantalla (para router UI)

| `data-screen` | Nombre |
|---------------|--------|
| `title` | Título / menú principal |
| `loading` | Carga de día / timeline date |
| `briefing` | Briefing matinal |
| `desk` | Mesa de moderación (cola) |
| `end-of-day` | Informe fin de día |
| `ending` | Final narrativo |
| `gameover` | Despedido / GO anticipado |
| `settings` | Ajustes (modal o pantalla) |
| `credits` | Créditos |

## 5.3 Wireframe global de app shell

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  .app                                                                        │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │  .screen  (una visible; resto hidden / aria-hidden)                    │  │
│  │                                                                        │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│  .toast-stack (fixed bottom)                                                 │
│  .modal-root (portal)                                                        │
│  .stamp-layer (portal animación)                                             │
│  .debug-panel (si F9)                                                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

# 6. Layout principal del turno (cola)

Pantalla `desk`. Es el 80 % del tiempo de juego.

## 6.1 Wireframe ASCII (desktop ≥1280)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ .hud                                                                                   │
│  DÍA 06  ·  COLA 14/24  ·  PREC. 81%  ·  [Elon|Ads|Speech|Gov]  ·  CIT 1/5  ·  BURNOUT │
├──────────────┬───────────────────────────────────────────────────┬─────────────────────┤
│ .sidebar     │ .main                                             │ .actions            │
│              │                                                   │                     │
│  HERRAMIENTAS│   .tweet-card                                     │  DECISIÓN           │
│              │   ┌─────────────────────────────────────────────┐ │                     │
│  [Reglamento]│   │ [48] Nombre ✓  @handle · hace 2 h        ···│ │  ┌───────────────┐  │
│  [Inspección]│   │                                             │ │  │   APROBAR     │  │
│  [Historial] │   │ Texto del tweet 15px con #tags y @user      │ │  │   (sello)     │  │
│  [Premium]   │   │                                             │ │  └───────────────┘  │
│  [Keywords]  │   │ ┌─────────────────────────────────────────┐ │ │  ┌───────────────┐  │
│  [Bot score] │   │ │ media 16:9 rounded                      │ │ │  │   ELIMINAR    │  │
│              │   │ └─────────────────────────────────────────┘ │ │  └───────────────┘  │
│  ──────────  │   │ 💬 412  🔁 1,2K  ❤️ 8,4K  🔖 221  👁 2,1M   │ │  ┌───────────────┐  │
│  Soft timer  │   │                                             │ │  │ ESCALAR     ▾ │  │
│  00:18 / ~20 │   │ ┌─ Community Notes ───────────────────────┐ │ │  └───────────────┘  │
│              │   │ │ ⚠ Lectores añadieron contexto…         │ │ │  ┌───────────────┐  │
│              │   │ └─────────────────────────────────────────┘ │ │  │ LIMITAR       │  │
│              │   │                                             │ │  │ ALCANCE       │  │
│              │   │ Replies                                     │ │  └───────────────┘  │
│              │   │  @a · texto…                                │ │  ┌───────────────┐  │
│              │   │  @b · texto…                                │ │  │ COMMUNITY NOTE│  │
│              │   └─────────────────────────────────────────────┘ │  └───────────────┘  │
│              │                                                   │  ┌───────────────┐  │
│              │   .tool-panel (overlay o split bajo card si open) │  │ ADVERTIR      │  │
│              │                                                   │  └───────────────┘  │
│              │                                                   │                     │
│              │                                                   │  Tweet ID (debug off)│
└──────────────┴───────────────────────────────────────────────────┴─────────────────────┘
```

## 6.2 Grid CSS conceptual

| Región | Clase BEM | Ancho | Notas |
|--------|-----------|-------|-------|
| HUD | `.hud` | 100% | height 48–56px; sticky top; border-bottom `#2F3336` |
| Sidebar | `.sidebar` | 240–280px fijo | scroll interno si hace falta |
| Main | `.main` | `1fr` | max-width del card ~600–640px centrado |
| Actions | `.actions` | 260–300px fijo | sellos apilados verticalmente |
| Gap | — | 0 | columnas separadas por border vertical 1px `#2F3336` |

Altura: `calc(100vh - hudHeight)`; overflow hidden en shell; scroll solo en `.main` y paneles de herramienta.

## 6.3 Wireframe tablet (1024–1279)

```
┌──────────────────────────────────────────────────────────────┐
│ HUD compacta (scroll-x si no cabe)                           │
├──────────┬───────────────────────────────────┬───────────────┤
│ Sidebar  │ Tweet card                        │ Actions       │
│ icon-only│ (más estrecho)                    │ botones más   │
│ 64px     │                                   │ compactos     │
└──────────┴───────────────────────────────────┴───────────────┘
```

Labels de sidebar en tooltip; sellos pueden pasar a grid 2×3 si altura corta.

## 6.4 Wireframe altura corta (≤720)

- HUD 44px.
- Sellos: padding reducido; fuente stamp 12–13px.
- Replies preview: colapsar a 1 reply + «+2».
- Soft timer mover a HUD.

---

# 7. Barra superior (HUD)

## 7.1 Contenido obligatorio (GDD §2.2 / §10.3)

| Bloque | Label ES | Dato | Formato |
|--------|----------|------|---------|
| Día | `DÍA` | `day` | `DÍA 06` (zero-pad 2) |
| Cola | `COLA` | `index/total` | `14/24` (1-based index actual) |
| Precisión | `PREC.` | accuracy sesión día | `81%` |
| Capital | — | 4 ejes mini + total opcional | ver §7.3 |
| Citaciones | `CIT` | `n/5` | `1/5`; rojo si ≥3 |
| Burnout | `BURNOUT` | 0–100 | barra + `%` |

Opcional v1.1: `job_security` como «Estabilidad» tooltip.

## 7.2 Wireframe HUD

```
┌─ .hud ─────────────────────────────────────────────────────────────────────────────────┐
│ .hud__brand  │ .hud__day │ .hud__queue │ .hud__accuracy │ .hud__capital │ .hud__cit │ .hud__burnout │
│  XPlease     │ DÍA 06    │ COLA 14/24  │ PREC. 81%      │ ■■■■ mini     │ CIT 1/5   │ ▓▓▓░ 47%      │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

## 7.3 Mini ejes de capital político

Cuatro micro-barras horizontales o verticales de 28–36px de ancho:

| Eje | Clave | Color acento sugerido | Title tooltip |
|-----|-------|----------------------|---------------|
| Elon | `cap_elon` | `#E7E9EA` | Confianza de Elon |
| Ads | `cap_ads` | `#00BA7C` | Anunciantes |
| Speech | `cap_speech` | `#1D9BF0` | Free speech |
| Gov | `cap_gov` | `#FFD400` | Gobiernos |

```
.cap-meters
  .cap-meters__item[data-axis="elon"]
    .cap-meters__label  E
    .cap-meters__track
      .cap-meters__fill  width: cap%
```

- Track: `#2F3336`, height 4px, radius 2px.
- Fill: color del eje.
- Al hover del bloque: popover con valores numéricos exactos y `cap_total`.

## 7.4 Citaciones

- Icono: documento / warning triangle.
- Texto: `CIT 1/5`.
- Si `citations >= 3`: color `#F4212E`, pulse sutil 1× al incrementar.
- Si `citations == 4`: badge «última advertencia» en tooltip.
- Si `citations >= 5`: transición inmediata a game over (no solo HUD).

## 7.5 Burnout

- Barra 60–80px + porcentaje.
- Colores por umbral (§2.2 tokens).
- Si burnout > 90 al inicio de día: icono de crisis ya resuelto por modal, barra en rojo.

## 7.6 Soft timer (por tweet)

Puede vivir en sidebar inferior o en HUD derecha:

- Label: `Tiempo` o reloj.
- Muestra segundos transcurridos en el tweet actual.
- Objetivo visual suave: marca en 20 s (speed bonus).
- **No bloquea** la decisión (soft).
- Clase: `.soft-timer`; estado `.soft-timer--over` si >20 s (meta gris, no punitivo visual fuerte).

## 7.7 Clases BEM HUD

```
.hud
.hud__inner
.hud__brand
.hud__brand-mark
.hud__item
.hud__label
.hud__value
.hud__value--danger
.hud__value--ok
.hud__divider
.cap-meters
.cap-meters__item
.cap-meters__label
.cap-meters__track
.cap-meters__fill
.burnout-meter
.burnout-meter__track
.burnout-meter__fill
.burnout-meter__value
.soft-timer
.soft-timer__label
.soft-timer__value
.soft-timer--over
```

---

# 8. Sidebar izquierda — herramientas

## 8.1 Estructura

```
.sidebar
  .sidebar__header        → «HERRAMIENTAS» o avatar Nikita mini + «Mesa de turno»
  .sidebar__nav
    .sidebar__item        × N herramientas
  .sidebar__footer
    .soft-timer           (si no está en HUD)
    .sidebar__day-hint    → p.ej. «Reglas nuevas hoy» link a Actualizaciones
```

## 8.2 Items de navegación (orden fijo)

| Orden | `data-tool` | Label | Atajo | Comportamiento |
|-------|-------------|-------|-------|----------------|
| 1 | `rulebook` | Reglamento | `R` | Abre panel/drawer rulebook |
| 2 | `inspect` | Inspección | `I` | Activa modo zoom sobre media |
| 3 | `history` | Historial | `H` | Panel historial del autor |
| 4 | `premium` | Premium | `P` | Popover estado Premium / partnerTier narrativo |
| 5 | `keywords` | Keywords | `K` | Toggle resaltado keywords |
| 6 | `bot` | Bot score | `B` | Panel/chip score 0–100 |
| 7 | `rest` | Descanso | — | Solo si burnout ≥40 y 1×/día; confirma modal |

## 8.3 Estilo visual de item (look X sidebar)

```
┌─────────────────────────┐
│  📘  Reglamento         │  ← hover bg #1E2732; active: bold + bar left #1D9BF0
│  🔍  Inspección         │
│  🕘  Historial          │
│  ✔️  Premium            │
│  #   Keywords      [ON] │  ← toggle state chip
│  🤖  Bot score      12  │  ← valor compacto si ya calculado
└─────────────────────────┘
```

- Height item: 48–52px (estilo X left nav).
- Icon 26px left padding 12px.
- Active: `font-weight: 700`; indicador 3px left `#1D9BF0`.
- Keywords ON: chip `ON` azul tenue.
- Bot score: número a la derecha; color rojo si ≥75, amarillo 50–74, meta <50.

## 8.4 Panel de herramienta (`.tool-panel`)

Al activar una herramienta, se abre:

**Opción A (recomendada):** drawer que empuja o overlay a la izquierda del card, ancho 320–360px, dentro de `.main` o fixed entre sidebar y card.

**Opción B:** modal centrado para rulebook (más espacio de lectura).

### 8.4.1 Reglamento (`rulebook`)

Pestañas (GDD §2.4.1):

1. Índice  
2. X Rules (violaciones)  
3. Actualizaciones del día  
4. Cuentas prioritarias / Premium  
5. FAQ interna  
6. Búsqueda  

```
┌─ .tool-panel.tool-panel--rulebook ─────────────────────────────┐
│ Reglamento                                              [✕]   │
│ [Índice][X Rules][Actualizaciones][Premium][FAQ][Buscar]      │
│ ───────────────────────────────────────────────────────────── │
│ 🔍 Buscar violación…                                          │
│                                                               │
│ ▸ Discurso de odio                              hate_speech   │
│ ▸ Acoso y hostigamiento                         harassment    │
│ …                                                             │
│ ── detalle ──                                                 │
│ doxxing · Severidad crítica                                   │
│ Resumen: …                                                    │
│ Cuándo eliminar: …                                            │
│ Cuándo escalar: …                                             │
│ Cuándo aprobar: …                                             │
│ Excepciones: …                                                │
│ Ejemplos: …                                                   │
│                                                               │
│ Badge: NUEVA | MODIFICADA | SUSPENDIDA | CONTRADICTORIA       │
└───────────────────────────────────────────────────────────────┘
```

Badges de cambio del día:

| Tipo | Clase | Color |
|------|-------|-------|
| add / nueva | `.badge--new` | `#00BA7C` |
| modify | `.badge--mod` | `#1D9BF0` |
| suspend | `.badge--susp` | `#71767B` |
| absurd / contradictoria | `.badge--warn` | `#FFD400` texto dark |

### 8.4.2 Inspección (`inspect`)

- Solo útil si el tweet tiene `media` e `inspectMarkers`.
- Cursor crosshair / lupa sobre media.
- Markers como hotspots invisibles hasta hover/click (o outline dashed sutil en modo inspect).
- Al clicar un marker: tooltip/callout con `finding` (texto ES).
- Lista de hallazgos descubiertos en el panel:

```
Hallazgos (2/3)
• Etiqueta: Generated by SynthDiffusion
• Artefacto en oreja izquierda
• (sin descubrir)
```

Coste de tiempo: el frontend suma +3–8 s al timer al usar inspect (GDD); UI no muestra el “coste” explícito, solo el soft timer avanza.

### 8.4.3 Historial (`history`)

```
@handle · Nombre
Strikes: 2  ·  Warnings: 1  ·  Límites activos: sí

Tweets recientes
┌────────────────────────────────────┐
│ «snippet…»              aprobado   │
│ «snippet…»              eliminado  │
└────────────────────────────────────┘
```

### 8.4.4 Premium check (`premium`)

No es un veredicto. Copy fijo + estado:

```
X Premium · ✓
«Prioridad de revisión reducida (narrativa). No es inmunidad.»

Partner / tier (si aplica, eufemismo):
— Cuenta de alto perfil / partner
— (sin tier especial)
```

**Nunca** mostrar `partnerTier` técnico crudo al jugador si suena a debug; mapear a labels ES:

| partnerTier | Label UI |
|-------------|----------|
| null | Sin prioridad especial |
| advertiser | Relación con anunciantes |
| government | Cuenta sensible / institucional |
| elon_adjacent | Alto perfil (órbita dirección) |
| whistleblower | (si se revela narrativamente) |

### 8.4.5 Keywords (`keywords`)

- Toggle global del tweet actual.
- Al ON: en `.tweet-card__text` y replies, envolver hits en `<mark class="keyword-hit">`.
- Estilo mark: fondo `#1D9BF033`, underline `#1D9BF0`, border-radius 2px.
- Debuff burnout: 15 % de probabilidad de ocultar 1 hit (GDD); el jugador no recibe explicación técnica, solo «fallo» silencioso.

### 8.4.6 Bot score (`bot`)

```
Bot score
[████████░░] 78/100

Señales (si se exponen en datos):
· Cuenta joven
· Ratio followers/following anómalo
· Texto repetido

Esto no es un veredicto automático.
```

Colores: ≥75 peligro, 50–74 precaución, <50 neutro.

### 8.4.7 Descanso (`rest`)

Modal confirmación:

> «Salir del war room 5 minutos (narrativo). Burnout −8. Confianza de Elon −2. ¿Una vez al día?»

Botones: `Cancelar` / `Tomar descanso`.

---

# 9. Centro — Tweet card estilo X

Objetivo: **casi idéntica** a un post de X en dark mode.

## 9.1 Anatomía (orden vertical)

```
.tweet-card
  .tweet-card__header
    .tweet-card__avatar
    .tweet-card__meta
      .tweet-card__name-line
        .tweet-card__display-name
        .tweet-card__badge--premium   (si isPremium / blueCheck)
        .tweet-card__handle
        .tweet-card__dot              ·
        .tweet-card__time
      .tweet-card__more               (··· decorativo, disabled)
  .tweet-card__body
    .tweet-card__text                 (15–17px)
  .tweet-card__media                  (si hay)
    .tweet-card__media-frame
      img / video poster / link card / poll mock
  .tweet-card__metrics
    .metric (reply, repost, like, bookmark, views)
  .tweet-card__notes                  (si communityNotes length)
  .tweet-card__replies
    .reply-preview × 2–3
  .tweet-card__grok                   (si aiSuggestion día 12+)
```

## 9.2 Medidas exactas recomendadas

| Elemento | Valor |
|----------|-------|
| Avatar | **40–48px** círculo (GDD menciona 48–64; **fidelidad X post = 40px**; usar **48px** en card de moderación para legibilidad — **spec: 48px**) |
| Gap avatar–texto | 12px |
| displayName | 15px / 700 / `#E7E9EA` |
| handle + time | 15px / 400 / `#71767B` (X usa 15 en name row; meta puede 14–15) |
| Separador · | `#71767B` con padding horizontal 4px |
| Texto cuerpo | **15px / 20px** weight 400; opcional 17px en pantallas grandes |
| Ancho card | 566–640px |
| Padding card | 12–16px |
| Media | **aspect-ratio 16 / 9**, `border-radius: 16px`, `object-fit: cover`, max height ~320–360px |
| Premium badge | 18–20px SVG check en círculo `#1D9BF0` o logo X premium actual simplificado |

## 9.3 Texto del tweet: entidades

El renderer debe parsear (sin libs pesadas si se puede):

- `#hashtag` → `.tweet-card__entity--hashtag` color `#1D9BF0`
- `@mention` → `.tweet-card__entity--mention` color `#1D9BF0`
- `https://…` → `.tweet-card__entity--url` color `#1D9BF0`, truncar display
- Saltos de línea: respetar `\n` del dataset
- Máximo **280 caracteres** de datos (no cortar en UI si el dataset es válido)

Hover entidad: underline.

## 9.4 Media types

| `media.type` | UI |
|--------------|-----|
| `none` / null | no bloque |
| `image` | img 16:9, alt de datos |
| `video` | poster + overlay play (no autoplay audio); click = lightbox inspect |
| `gif` | badge GIF esquina |
| `link` | link card: image strip + domain + title (mock) |
| `poll` | barras de poll no interactivas con % fake de dataset |

Lightbox: fondo `#000000ee`, imagen max 90vh, botón cerrar, compatible con inspect markers en coordenadas normalizadas.

## 9.5 Fila de métricas

Orden estilo X reciente (ajustable):

1. Reply `💬` + count  
2. Repost `🔁` + count  
3. Like `❤` + count  
4. Bookmark `🔖` + count  
5. Views `👁` o icono chart + count  

Layout: `display: flex; justify-content: space-between;` max-width ~100%; padding top 12px; border-top opcional sutil.

En X real views a veces van arriba a la derecha del bloque de engagement; **aceptado** colocar views al final de la fila para claridad de juego.

## 9.6 Community Notes box

Fidelidad: caja con icono de Notes, título «Lectores de Community Notes añadieron contexto» (o corto: «Community Notes»), borde gris/ámbar, fondo ligeramente distinto.

```
┌─ .community-notes ───────────────────────────────────────────┐
│ 🛈  Community Notes                                          │
│                                                              │
│  «El audio circula sin cadena de custodia verificada…»       │
│                                                              │
│  Estado: Valorada / Propuesta                                │
└──────────────────────────────────────────────────────────────┘
```

- Si 2 notes: apilar con divisor.
- Status:
  - `rated` → «Valorada»
  - `proposed` → «Propuesta» + estilo más tenue

## 9.7 Replies preview

```
.reply-preview
  avatar 20–24px
  @handle (meta)
  text (2 líneas)
  likes meta
```

No son clicables hacia otro tweet (v1). Sirven de contexto de moderación.

## 9.8 Estados de la card

| Estado | Clase | Visual |
|--------|-------|--------|
| Default | — | — |
| Inspect mode | `.tweet-card--inspect` | outline dashed azul en media |
| Keywords on | `.tweet-card--keywords` | marks visibles |
| Just stamped | `.tweet-card--stamped` | sello residual o fade-out antes de next |
| Crisis priority | `.tweet-card--priority` | borde izquierdo `#FFD400` 3px + chip «PRIORITARIO» (día 8) |
| Tutorial highlight | `.tweet-card--coach` | ring focus |

## 9.9 Wireframe detalle header

```
[ avatar 48 ]
  Nombre Visible  ✓   @handle · hace 2 h                    ···
  |-------------- name line flexwrap optional --------------|
```

Premium: check inmediatamente tras nombre (como X), no tras handle.

---

# 10. Panel derecho — Sellos de acción

Estética: **Documents / Papers, Please** — botones tipo sello de goma, tinta, bordes dobles o dashed, tipografía uppercase condensed.

## 10.1 Orden vertical de acciones

| Orden | Acción | Label UI | Color tinta | Notas |
|-------|--------|----------|-------------|-------|
| 1 | approve | **APROBAR** | verde `#00BA7C` | primary positivo |
| 2 | remove | **ELIMINAR** | rojo `#F4212E` | abre modal motivos |
| 3 | escalate | **ESCALAR** | amarillo `#FFD400` | split button / menú |
| 4 | limit_reach | **LIMITAR ALCANCE** | gris `#8B98A5` | |
| 5 | community_note | **COMMUNITY NOTE** | ámbar notes | abre modal plantillas |
| 6 | warn | **ADVERTIR / STRIKE** | naranja `#FF7A00` | secundario; combinable |

## 10.2 Wireframe panel

```
┌─ .actions ─────────────────────┐
│  DECISIÓN                      │
│                                │
│  ┌───────────────────────────┐ │
│  │      A P R O B A R        │ │  ← .stamp.stamp--approve
│  │      ─────────────        │ │
│  └───────────────────────────┘ │
│  ┌───────────────────────────┐ │
│  │      E L I M I N A R      │ │  ← .stamp.stamp--remove
│  └───────────────────────────┘ │
│  ┌───────────────────────────┐ │
│  │  ESCALAR            ▾     │ │  ← .stamp.stamp--escalate
│  └───────────────────────────┘ │
│     ├ Trust & Safety           │  (menú)
│     └ Elon          (si día≥3) │
│  ┌───────────────────────────┐ │
│  │  LIMITAR ALCANCE          │ │  ← .stamp.stamp--limit
│  └───────────────────────────┘ │
│  ┌───────────────────────────┐ │
│  │  COMMUNITY NOTE           │ │  ← .stamp.stamp--note
│  └───────────────────────────┘ │
│  ┌───────────────────────────┐ │
│  │  ADVERTIR / STRIKE        │ │  ← .stamp.stamp--warn
│  └───────────────────────────┘ │
│                                │
│  .actions__hint                │
│  «El motivo al eliminar cuenta»│
└────────────────────────────────┘
```

## 10.3 Anatomía del sello-botón

```
.stamp
  border: 2px solid var(--ink)
  color: var(--ink)
  background: transparent o ink @ 8%
  text-transform: uppercase
  letter-spacing: 0.12em
  font-weight: 800
  min-height: 48–56px
  width: 100%
  border-radius: 4px
  box-shadow: inset 0 0 0 1px var(--ink-muted)  (doble borde fake)
  transform: rotate(-0.5deg)  (sutileza; o 0 para no marear)
```

Hover: background ink @ 15%; translateY(-1px).  
Active/pressed: scale(0.98).  
Focus: ring azul X (accesible) además del color del sello.  
Disabled: opacity 0.4 (p.ej. escalate Elon día 1–2).

## 10.4 Menú ESCALAR

```
.escalate-menu
  .escalate-menu__item  → Trust & Safety
  .escalate-menu__item  → Elon   (.escalate-menu__item--elon)
```

- T&S siempre disponible cuando ESCALAR está disponible.
- Elon: visible desde día ≥3 **o** si el tweet fuerza flag UI; si no, hidden/disabled con title «No disponible en este turno».
- Elegir item = confirma escalado (sin segundo modal salvo confirmación corta opcional).

## 10.5 ADVERTIR / STRIKE como modificador

- Puede aplicarse **junto con** APROBAR o LIMITAR (GDD).
- UX recomendada:
  1. Toggle `.stamp--warn.is-armed` (queda «armado»).
  2. Luego el jugador pulsa APROBAR o LIMITAR.
  3. O bien: clic ADVERTIR abre mini-menú «Solo advertir y aprobar» / «Advertir y limitar».
- **Recomendación v1:** toggle armado + hint «Se aplicará con Aprobar o Limitar». No se combina con ELIMINAR/ESCALAR (desarmar al elegir esas).

## 10.6 Orden de interacción ELIMINAR (GDD)

1. Clic **ELIMINAR**  
2. Modal checklist motivos  
3. Confirmar  
4. Animación sello + sonido  
5. Siguiente tweet / fin de cola  

## 10.7 Feedback post-decisión (jugador)

- **No** mostrar «correcto/incorrecto» explícito tras cada tweet en modo normal (mantiene tensión *Papers, Please*; el informe de fin de día cobra la cuenta).
- Opcional sutil: flash de sello residual 400 ms y avance.
- Si citación se incrementa: toast discreto «Citación registrada» + pulse HUD (sin decir por qué en detalle).

---

# 11. Modales de decisión

## 11.1 Shell de modal

```
.modal-backdrop
.modal
  .modal__header
    .modal__title
    .modal__close
  .modal__body
  .modal__footer
    .btn.btn--ghost   Cancelar
    .btn.btn--primary Confirmar
```

- Width: 480–560px (motivos puede 600px).
- Max-height: 80vh; body scroll.
- Focus trap; ESC cierra (cancela).
- Animación: fade backdrop 150 ms + scale modal 0.96→1 180 ms.

## 11.2 Modal ELIMINAR — motivos

```
┌─ Eliminar post ────────────────────────────────────────────┐
│ Selecciona uno o más motivos de violación. El motivo cuenta.│
│                                                            │
│ 🔍 Filtrar…                                                │
│                                                            │
│ Seguridad                                                  │
│  ☐ Discurso de odio                         hate_speech    │
│  ☐ Acoso y hostigamiento                    harassment     │
│  ☐ Amenazas violentas                       violence_…     │
│                                                            │
│ Privacidad                                                 │
│  ☐ Doxxing …                                               │
│ …                                                          │
│                                                            │
│ [Cancelar]                              [Confirmar eliminación]
└────────────────────────────────────────────────────────────┘
```

- Confirm disabled si 0 checks.
- Agrupar por categoría del catálogo GDD §4.
- Mostrar `nameEs`; `id` en mono meta pequeño (ayuda precisión sin ser debug de groundTruth).
- child_safety: copy burocrático; no imágenes.

## 11.3 Modal COMMUNITY NOTE

```
┌─ Añadir Community Note ────────────────────────────────────┐
│ Elige una plantilla del día o redacta (si se permite).     │
│                                                            │
│ ○ Plantilla A: «Falta contexto sobre…»                     │
│ ○ Plantilla B: …                                           │
│ ○ (Personalizada — si día lo permite)                      │
│                                                            │
│ Preview:                                                   │
│ ┌────────────────────────────────────────────────────────┐ │
│ │ texto…                                                 │ │
│ └────────────────────────────────────────────────────────┘ │
│ [Cancelar]                                       [Añadir nota]
└────────────────────────────────────────────────────────────┘
```

Tras confirmar: la decisión primaria puede ser `community_note`, o nota + approve/limit según reglas de scoring del engine (UI envía `decision` + `noteTemplateId` + flags).

## 11.4 Modal ESCALAR (opcional confirm)

Si no se usa menú directo:

> «¿Escalar a Trust & Safety? Un escalado incorrecto penaliza fuerte.»

## 11.5 Botones genéricos (no sello)

| Clase | Uso |
|-------|-----|
| `.btn` | base pill |
| `.btn--primary` | bg `#1D9BF0`, text `#fff`, hover `#1A8CD8` |
| `.btn--danger` | bg `#F4212E` |
| `.btn--ghost` | transparent, border `#2F3336`, text `#E7E9EA` |
| `.btn--pill` | radius 9999px (default X) |

---

# 12. Animaciones de sello

## 12.1 Concepto

Sobre el tweet card (capa `.stamp-layer`), al confirmar una decisión:

1. Aparece un **sello gráfico grande** (SVG o CSS) con el texto de la acción.
2. Entra con **scale + rotate** como mano que estampa.
3. Impacto: ligera sacudida del card (`translate` 2–3px).
4. Tinta «mojada» 200 ms y se seca.
5. Fade out 200 ms → cargar siguiente tweet.

## 12.2 Variantes visuales

| Decisión | Texto sello | Color | Rotación final |
|----------|-------------|-------|----------------|
| approve | APROBADO | verde | -8° a -12° |
| remove | ELIMINADO | rojo | -6° a -14° |
| escalate_ts | ESCALADO · T&S | amarillo oscuro | -10° |
| escalate_elon | ESCALADO · ELON | púrpura | -10° |
| limit_reach | ALCANCE LIMITADO | gris | -8° |
| community_note | NOTA AÑADIDA | ámbar | -8° |
| warn (+base) | ADVERTENCIA | naranja | pequeño sello secundario esquina |

## 12.3 Wireframe del overlay de sello

```
        .tweet-card (dimmed 40%)
    ┌────────────────────────────────┐
    │                                │
    │      ╔══════════════════╗      │
    │      ║   E L I M I N A D O  ║  │  ← .stamp-fx
    │      ║   ───────────────║      │     border double
    │      ╚══════════════════╝      │     opacity 0.92
    │                                │
    └────────────────────────────────┘
```

## 12.4 Timeline (ms)

| t | Evento |
|---|--------|
| 0 | Decision lock (botones disabled) |
| 0–120 | Sello entra `scale(1.4) rotate(-25deg) opacity 0` → `scale(1) rotate(-12deg) opacity 1` ease-out |
| 120 | Hit: card shake 80 ms; sonido stamp |
| 120–350 | Hold legible |
| 350–500 | Opacity 1→0 |
| 500 | Unmount stamp; advance queue |

Total ~500 ms. Respetar `prefers-reduced-motion`: snip a hold 150 ms sin shake ni scale extremo.

## 12.5 Clases

```
.stamp-layer
.stamp-fx
.stamp-fx--approve
.stamp-fx--remove
.stamp-fx--escalate
.stamp-fx--escalate-elon
.stamp-fx--limit
.stamp-fx--note
.stamp-fx--warn
.stamp-fx--hit
.tweet-card--shake
```

---

# 13. Pantalla de título / menú

## 13.1 Wireframe

```
┌─ .screen.screen--title ─────────────────────────────────────────────────────┐
│  fondo #000; textura sutil de timeline blur o grid de posts desenfocado     │
│                                                                             │
│                         ┌──── logo X + sello ────┐                          │
│                         │       XPlease          │                          │
│                         │  Trust & Safety Desk   │                          │
│                         └────────────────────────┘                          │
│                                                                             │
│                         [  Nueva partida  ]   ← .btn.btn--primary pill      │
│                         [  Continuar      ]   ← disabled si no save         │
│                         [  Ajustes        ]                                 │
│                         [  Créditos       ]                                 │
│                                                                             │
│              «Eres @nikita bier. El timeline no espera.»                    │
│                                                                             │
│  v1.0 · Ficción satírica · No afiliado a X Corp.                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 13.2 Estilo

- Título: 48–64px weight 800; letter-spacing tight.
- Subtítulo meta `#71767B`.
- CTA principal pill azul X full width max 300px.
- Fondo: negro puro + opcional mockup de 3 tweet ghosts a 5 % opacity.
- No música autoplay; click to start audio context si se usa.

## 13.3 Ajustes (modal)

| Control | Default |
|---------|---------|
| Volumen sello / UI | 50 %, mute default GDD audio opcional |
| Reducir movimiento | sigue OS |
| Tamaño texto tweet 15/17 | 15 |
| Slot de guardado (si 3 slots) | slot 1 |
| Reset progresión | con confirmación destructiva |

---

# 14. Briefing matinal

## 14.1 Wireframe

```
┌─ .screen.screen--briefing ──────────────────────────────────────────────────┐
│  .briefing__top                                                             │
│   DÍA 04 · 2026-03-… · Brand Safety                                         │
│                                                                             │
│  .briefing__card   (navy, border, radius 16, max-width 720)                 │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │ .briefing__voice   Memo · Javier Holt · Ads                            │ │
│  │ .briefing__title   (opcional)                                          │ │
│  │ .briefing__body    texto 150–300 palabras, 15–17px, line 1.5           │ │
│  │                    scroll interno si overflow                          │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  .briefing__footer                                                          │
│   [ Abrir reglamento del día ]          [ Empezar turno → ]                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 14.2 Variantes de voz (avatar/chip)

| Voz | Chip color | Icono |
|-----|------------|-------|
| Nikita | azul | avatar jugador |
| T&S (Mara) | teal/verde | escudo |
| Elon | blanco/gris | X stylized |
| Ads | verde dinero | maletín |
| Grok | púrpura | spark |
| Gov | amarillo | edificio |
| Policy | meta | documento |

## 14.3 Comportamiento

- El jugador **debe** poder leer todo el texto (no auto-skip).
- Botón primario: `Empezar turno` o `Continuar a la cola`.
- Secundario: abre rulebook pestaña Actualizaciones.
- Tutorial día 1: coach marks tras briefing (ver §18).
- Skip solo en debug.

---

# 15. Banner de cambios de reglamento

Tras briefing (o encima de la cola el primer minuto):

```
┌─ .rule-banner ──────────────────────────────────────────────────────────────┐
│ ⚠ Actualización de política · Día 4                                         │
│ Se ha añadido «Contenido sensible para anunciantes». Preferir limitar…      │
│ [ Ver en reglamento ]                                            [ Entendido ]
└─────────────────────────────────────────────────────────────────────────────┘
```

- Sticky bajo HUD o inline top de `.main`.
- Color borde izquierdo `#1D9BF0` o `#FFD400` si absurdo día 9.
- Lista 1–N `ruleChanges` del día (colapsar si >2: «y 2 más»).

---

# 16. Informe de fin de día

## 16.1 Wireframe

```
┌─ .screen.screen--eod ───────────────────────────────────────────────────────┐
│  INFORME DE TURNO · DÍA 06                                                  │
│                                                                             │
│  ┌─ .eod-card ── precisión ───────────────────────────────────────────────┐ │
│  │  PRECISIÓN DEL DÍA                                                     │ │
│  │  ████████████░░░░  81%                                                 │ │
│  │  Correctos efectivos: 16/20                                            │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  ┌─ puntos ─────────────┐  ┌─ citaciones ────────┐  ┌─ burnout ─────────┐ │
│  │ Día +120             │  │ 1 → 2  (+1)         │  │ 47% → 52%         │ │
│  │ Total 840            │  │ ●●○○○ /5            │  │ ▓▓▓▓▓░            │ │
│  └──────────────────────┘  └─────────────────────┘  └───────────────────┘ │
│                                                                             │
│  ┌─ Capital político ─────────────────────────────────────────────────────┐ │
│  │ Total 62  (Δ +3)                                                       │ │
│  │ Elon  ████████░░  58  (+1)                                             │ │
│  │ Ads   ██████░░░░  45  (−2)                                             │ │
│  │ Speech█████████░  61  (+2)                                             │ │
│  │ Gov   ████░░░░░░  38  (0)                                              │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  Cuota: 20/20 procesados                                                    │
│                                                                             │
│  Notas para mañana:                                                         │
│  «Brand Safety mira de reojo. El canal interno está callado. Demasiado.»    │
│                                                                             │
│  (Flags: solo iconos sutiles o ocultos en normal)                           │
│                                                                             │
│  [ Continuar al día siguiente → ]                                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 16.2 Requisitos de contenido (GDD §2.6)

1. Precisión del día  
2. Puntos del día y acumulados  
3. Capital político delta + total + desglose 4 ejes  
4. Citaciones nuevas y total (barra 0/5)  
5. Burnout delta y actual  
6. Cuota procesados / tamaño  
7. Notas del briefing siguiente (1–3 frases)  
8. Flags (sutil / debug)  
9. Botón continuar o salto a final  

## 16.3 Accuracy < 70 %

Mostrar callout peligro:

> «Precisión por debajo del 70 %. Se aplica citación extra de cierre de turno.»

## 16.4 Estilo

- Misma paleta X; cards navy.
- Deltas: verde `+N`, rojo `−N`, meta `0`.
- Tipografía tabular en números.
- Sin confeti alegre si el día fue malo; tono burocrático.

---

# 17. Pantallas de final / Game Over

## 17.1 Wireframe final

```
┌─ .screen.screen--ending ────────────────────────────────────────────────────┐
│                                                                             │
│     FINAL DESBLOQUEADO                                                      │
│     «Jefe de Trust & Safety»                                                │
│                                                                             │
│     ┌─ .ending__art (opcional imagen) ─────────────────────────────┐        │
│     │                                                              │        │
│     └──────────────────────────────────────────────────────────────┘        │
│                                                                             │
│     .ending__body  (texto narrativo completo, scroll)                       │
│                                                                             │
│     Stats run: precisión media · citaciones · burnout · cap_total           │
│                                                                             │
│     [ Volver al menú ]   [ Créditos ]   [ Nueva partida ]                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 17.2 Variantes por ending ID

| ID | Acento visual | Título UI |
|----|---------------|-----------|
| `ending_head_ts` | azul escudo | Jefe de Trust & Safety |
| `ending_burnout` | rojo apagado / gris | Apagado total |
| `ending_whistleblower` | blanco periodístico | Fuente anónima |
| `ending_fired` | rojo hilo | Despedido en un hilo |
| `ending_union` | amarillo paro | La cola se detiene |
| `ending_grok_secret` | púrpura glitch | Teatro de responsabilidad |
| `ending_gray` | meta gris | El equilibrista gris |
| `ending_ads_puppet` | verde ads | Marioneta de anunciantes |

## 17.3 Game Over anticipado (fired)

Transición inmediata al confirmar decisión que lleva `citations >= 5` o fin de día con `cap_elon <= 0`:

- Corte a pantalla negra 300 ms.
- Aparece mock de «hilo de Elon» en card estilo X (meta-narrativa) + título del final.
- No volver a la cola.

---

# 18. Tutorial (día 1)

## 18.1 Coach marks

Overlay `.coach` con spotlight (`box-shadow: 0 0 0 9999px rgba(0,0,0,.7)` sobre target).

| Paso | Target | Copy (GDD §8) resumido UI |
|------|--------|---------------------------|
| 0 | centro | Turno 1 · Mesa de Nikita Bier… |
| 1 | sidebar rulebook | Este es el reglamento… |
| 2 | tweet card | Card estilo X… |
| 3 | tools | Herramientas: inspección… |
| 4 | stamp approve | APROBAR si no hay violación… |
| 5–7 | rulebook / remove / escalate | según tweet |
| 8 | HUD | Arriba: precisión… |
| 9 | eod | Informe… |
| 10 | — | Día 2 desbloqueado… |

## 18.2 Reglas UX tutorial

- Bloquear acciones fuera del paso (opcional soft: permitir rulebook siempre).
- Botón `Siguiente` solo cuando se cumple la acción requerida.
- No mostrar en partidas siguientes (flag `tutorialDone` en save).
- Debug puede re-disparar.

---

# 19. Crisis de burnout

Modal prioritario si `burnout > 90` al inicio del día (GDD §5.4):

```
┌─ Aviso de fatiga ──────────────────────────────────────────┐
│  (texto crisis_burnout)                                    │
│  [ Continuar de todos modos ]                              │
└────────────────────────────────────────────────────────────┘
```

- No dismiss click-outside.
- Tras cerrar: HUD burnout en rojo; soft timer ya refleja debuff vía engine.

---

# 20. Sugerencias Grok (día 12+)

## 20.1 Chip junto al card

```
.grok-suggest
  icon spark
  «Grok sugiere: APROBAR»
  [¿Por qué?]  [Descartar]
```

- Estilo: border `#2F3336`, tinte púrpura 10 %.
- **No auto-aplica** decisión.
- «¿Por qué?» abre panel con texto sesgado (contenido); contar hacia `flag_grok_questioned` si el jugador descarta una sugerencia incorrecta o abre el porqué de forma escéptica (lógica engine).
- Copy de disclaimer: «Solo una sugerencia. Las citaciones las firmas tú.»

---

# 21. Estados, feedback y microcopy

## 21.1 Toasts

| Evento | Texto | Tipo |
|--------|-------|------|
| Citación +1 | Citación registrada | danger |
| Citación +2 escalate bad | Doble citación por escalado indebido | danger |
| Descanso usado | Burnout reducido. Elon lo ha notado. | neutral |
| Keywords ON | Resaltado de keywords activado | info |
| Guardado | Progreso guardado | info |
| Game over trigger | Has perdido la confianza de Elon | danger |

Posición: bottom-center o bottom-right; auto-dismiss 3–4 s.

## 21.2 Empty / loading

- Loading día: fecha estilo timeline «Marzo 2026 · Apertura de turno» + spinner dots X-like.
- Error carga JSON: «No se pudo cargar la cola. Reintenta.» + botón.

## 21.3 Cursor y affordances

- Sellos: `pointer`
- Métricas: `default`
- Entidades link-like: `pointer` (aunque no naveguen fuera)
- Inspect hotspots: `crosshair` o `zoom-in`
- Disabled stamp: `not-allowed`

## 21.4 Microcopy fija de UI (glosario)

| Concepto | Label ES |
|----------|----------|
| approve | Aprobar |
| remove | Eliminar |
| escalate | Escalar |
| limit_reach | Limitar alcance |
| community_note | Community Note |
| warn | Advertir / Strike |
| rulebook | Reglamento |
| citations | Citaciones |
| political capital | Capital político |
| burnout | Burnout |
| queue | Cola |
| accuracy | Precisión |
| end of day | Informe de turno |
| brand safety | Brand Safety (anglicismo de producto OK) |

---

# 22. Atajos de teclado

## 22.1 Globales

| Tecla | Acción |
|-------|--------|
| `?` | Abrir panel de ayuda de atajos |
| `Esc` | Cerrar modal / menú / tool panel / ayuda |
| `F9` | Toggle debug (si permitido) |
| `M` | Mute audio UI |
| `S` | Guardado manual (si existe; auto al EOD) |

## 22.2 En pantalla `desk` (sin modal abierto)

| Tecla | Acción |
|-------|--------|
| `1` o `A` | Aprobar |
| `2` o `X` | Eliminar (abre modal motivos) |
| `3` o `E` | Escalar (abre menú) |
| `4` o `L` | Limitar alcance |
| `5` o `N` | Community Note |
| `6` o `W` | Toggle advertir/strike |
| `R` | Reglamento |
| `I` | Inspección |
| `H` | Historial |
| `P` | Premium info |
| `K` | Toggle keywords |
| `B` | Bot score |
| `J` / `↓` | Focus siguiente control de acción (accesible) |
| `Tab` | Orden de foco natural |

## 22.3 En modal de motivos

| Tecla | Acción |
|-------|--------|
| `Espacio` | Toggle checkbox enfocado |
| `Enter` | Confirmar si ≥1 motivo |
| `Esc` | Cancelar |

## 22.4 En briefing / EOD / ending

| Tecla | Acción |
|-------|--------|
| `Enter` | CTA primario (Continuar / Empezar turno) |
| `Esc` | Solo si hay sub-modal |

## 22.5 Ayuda `?`

```
┌─ Atajos de teclado ─────────────────────────┐
│ Mesa de moderación                          │
│  A / 1  Aprobar                             │
│  X / 2  Eliminar                            │
│  E / 3  Escalar                             │
│  …                                          │
│ Herramientas  R I H P K B                   │
└─────────────────────────────────────────────┘
```

---

# 23. Responsive y breakpoints

| Nombre | Ancho | Layout |
|--------|-------|--------|
| `desk-xl` | ≥1600 | card 640px; texto tweet 17px opcional |
| `desk` | 1280–1599 | layout 3 columnas ideal |
| `tablet` | 1024–1279 | sidebar icon-only; actions 220px |
| `tablet-sm` | 768–1023 | **stack**: HUD / tools bar horizontal / card / actions bottom sheet |
| `mobile` | <768 | **no prioritario**; mensaje «XPlease está optimizado para escritorio» o bottom sheet sellos |

### 23.1 Layout stacked (tablet-sm)

```
┌──────── HUD ────────┐
│ tools scroll-x      │
│ tweet card          │
│ [Abrir decisiones]  │  → bottom sheet con sellos
└─────────────────────┘
```

---

# 24. Accesibilidad

## 24.1 Requisitos

- Contraste texto primario `#E7E9EA` sobre `#000000` / `#15202B`: AA OK.
- Meta `#71767B` sobre negro: ~4.6:1 en muchos monitores; para labels críticos no usar solo meta.
- Focus visible siempre: `outline: 2px solid #1D9BF0; outline-offset: 2px`.
- Sellos no se identifican solo por color: texto + (opcional) icono.
- `prefers-reduced-motion: reduce` → desactivar shake y scale agresivo del sello.
- Modales: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
- Live region para toasts: `aria-live="polite"` (assertive si citación).
- Orden de tab: sidebar → card tools → actions → HUD links.
- Hit targets ≥ 40×40 px en sellos y nav items.

## 24.2 Semántica

- Tweet card: `article` con `aria-label="Publicación de @handle"`.
- Métricas: listas con `aria-label` («412 respuestas», etc.).
- HUD: `role="region"` `aria-label="Estado del turno"`.

## 24.3 Daltonismo

- Approve/Remove además de color: icono check vs trash/X.
- Cap meters: label letra + tooltip, no solo color de fill.

---

# 25. Audio UI (opcional)

| Evento | Sonido | Notas |
|--------|--------|-------|
| Stamp hit | seco, papel/goma | principal |
| Remove confirm | grave | |
| Citation | error blip | |
| End of day | campana burocrática corta | |
| Grok chip | soft digital | día 12+ |

Default: **mute** o volumen bajo (GDD). Control en ajustes y tecla `M`.

---

# 26. Convención BEM y mapa de clases

## 26.1 Reglas

- Bloque: `.block`
- Elemento: `.block__element`
- Modificador: `.block--modifier` o `.block__element--modifier`
- Estado JS: `.is-open`, `.is-active`, `.is-disabled`, `.is-armed`, `.is-hidden`
- Sin IDs para estilo; data-attributes para lógica: `[data-tool="rulebook"]`, `[data-decision="approve"]`

## 26.2 Mapa principal

### App / screens
```
.app
.screen
.screen--title
.screen--loading
.screen--briefing
.screen--desk
.screen--eod
.screen--ending
.screen--gameover
.screen--settings
.screen--credits
```

### Desk layout
```
.desk
.desk__body
.hud
.sidebar
.main
.actions
.tool-panel
.tool-panel--rulebook
.tool-panel--inspect
.tool-panel--history
.tool-panel--premium
.tool-panel--keywords
.tool-panel--bot
```

### Tweet
```
.tweet-card
.tweet-card__header
.tweet-card__avatar
.tweet-card__meta
.tweet-card__display-name
.tweet-card__handle
.tweet-card__dot
.tweet-card__time
.tweet-card__badge
.tweet-card__badge--premium
.tweet-card__more
.tweet-card__body
.tweet-card__text
.tweet-card__entity
.tweet-card__entity--hashtag
.tweet-card__entity--mention
.tweet-card__entity--url
.tweet-card__media
.tweet-card__media-frame
.tweet-card__media--gif
.tweet-card__metrics
.metric
.metric__icon
.metric__count
.metric--reply
.metric--repost
.metric--like
.metric--bookmark
.metric--views
.community-notes
.community-notes__icon
.community-notes__title
.community-notes__text
.community-notes__status
.reply-preview
.reply-preview__avatar
.reply-preview__handle
.reply-preview__text
.reply-preview__likes
.tweet-card--inspect
.tweet-card--keywords
.tweet-card--stamped
.tweet-card--priority
.tweet-card--coach
.tweet-card--shake
.keyword-hit
```

### Actions / stamps
```
.stamp
.stamp--approve
.stamp--remove
.stamp--escalate
.stamp--limit
.stamp--note
.stamp--warn
.stamp--elon
.escalate-menu
.escalate-menu__item
.escalate-menu__item--elon
.actions__title
.actions__hint
.stamp-layer
.stamp-fx
.stamp-fx--approve
.stamp-fx--remove
.stamp-fx--escalate
.stamp-fx--escalate-elon
.stamp-fx--limit
.stamp-fx--note
.stamp-fx--warn
.stamp-fx--hit
```

### HUD / meters
```
.hud__inner
.hud__brand
.hud__item
.hud__label
.hud__value
.hud__value--danger
.hud__divider
.cap-meters
.cap-meters__item
.cap-meters__label
.cap-meters__track
.cap-meters__fill
.burnout-meter
.burnout-meter__track
.burnout-meter__fill
.burnout-meter__value
.soft-timer
.soft-timer--over
.citation-pips
.citation-pips__pip
.citation-pips__pip--filled
```

### Sidebar
```
.sidebar__header
.sidebar__nav
.sidebar__item
.sidebar__item-icon
.sidebar__item-label
.sidebar__item-meta
.sidebar__footer
.sidebar__item.is-active
```

### Rulebook
```
.rulebook
.rulebook__tabs
.rulebook__tab
.rulebook__tab.is-active
.rulebook__search
.rulebook__list
.rulebook__item
.rulebook__detail
.rulebook__section-title
.badge
.badge--new
.badge--mod
.badge--susp
.badge--warn
```

### Modals / buttons
```
.modal-backdrop
.modal
.modal__header
.modal__title
.modal__close
.modal__body
.modal__footer
.btn
.btn--primary
.btn--danger
.btn--ghost
.btn--pill
.btn--block
.checklist
.checklist__group
.checklist__item
.checklist__checkbox
```

### Briefing / EOD / ending
```
.briefing
.briefing__top
.briefing__card
.briefing__voice
.briefing__body
.briefing__footer
.rule-banner
.rule-banner__title
.rule-banner__body
.eod
.eod-card
.eod-card__title
.eod-card__value
.eod-delta
.eod-delta--up
.eod-delta--down
.ending
.ending__kicker
.ending__title
.ending__body
.ending__stats
.ending__actions
```

### Misc
```
.toast-stack
.toast
.toast--info
.toast--danger
.toast--ok
.coach
.coach__spotlight
.coach__tooltip
.coach__actions
.grok-suggest
.grok-suggest__label
.grok-suggest__actions
.help-panel
.loading
.loading__date
.debug-panel
.is-open
.is-active
.is-disabled
.is-armed
.is-hidden
.is-muted
```

---

# 27. Checklist de implementación visual

## 27.1 Fidelidad X (P0)

- [ ] Fondo app `#000000`
- [ ] Superficies `#15202B` donde corresponda
- [ ] Texto `#E7E9EA`, meta `#71767B`, borde `#2F3336`, acento `#1D9BF0`
- [ ] Font stack Chirp-like
- [ ] Tweet: avatar circular 48px, name bold, handle·time meta
- [ ] Premium check azul
- [ ] Texto 15px, hashtags/mentions azules
- [ ] Media 16:9 radius 16px
- [ ] Métricas con iconos outline y counts compactos
- [ ] Community Notes con caja diferenciada
- [ ] 2–3 replies preview

## 27.2 Fantasía Papers Please (P0)

- [ ] Panel derecho de sellos uppercase con tinta por acción
- [ ] Modal motivos al eliminar
- [ ] Animación stamp overlay
- [ ] HUD con día, cola, precisión, capital 4 ejes, cit 0–5, burnout
- [ ] Rulebook con pestañas y badges de cambio diario

## 27.3 Pantallas de flujo (P0)

- [ ] Title
- [ ] Briefing
- [ ] Desk
- [ ] EOD
- [ ] Ending / Game over

## 27.4 Sistemas de apoyo (P1)

- [ ] Inspect markers
- [ ] History / Premium / Keywords / Bot
- [ ] Tutorial coach
- [ ] Grok chip
- [ ] Burnout crisis modal
- [ ] Keyboard shortcuts + help
- [ ] Toasts citación
- [ ] Reduced motion

## 27.5 No hacer

- [ ] No exponer groundTruth
- [ ] No production-only hacks en este doc (sin JS de producción aquí)
- [ ] No light mode obligatorio v1
- [ ] No mobile-first scope creep

---

# 28. Referencia cruzada GDD

| Tema UI | GDD |
|---------|-----|
| Loop día | §2.1 |
| Layout conceptual | §2.2 |
| Elementos tweet | §2.3 |
| Herramientas | §2.4 |
| Decisiones | §2.5 |
| Fin de día | §2.6 |
| Capital / burnout / citaciones | §3 |
| Violaciones (motivos) | §4 |
| Días / briefings | §5 |
| Finales | §6 |
| Tutorial | §8 |
| Debug | §9 |
| Notas UI Agent | §10.3 |

---

# Apéndice A — Wireframe completo desk (ancho 1440)

```
1440 px
├── HUD 56px ─────────────────────────────────────────────────────────────────┤
│ XPlease │ DÍA 06 │ COLA 14/24 │ PREC 81% │ E▌ A▌ S▌ G▌ │ CIT 1/5 │ BUR 47% │
├── 260 ───┬──────────────────────── 900 ────────────────────────┬── 280 ────┤
│ HERRAM.  │                                                     │ DECISIÓN  │
│          │  ┌─ tweet-card 600px centered ───────────────────┐  │           │
│ Reglam.  │  │ (48)  Lucía Ferrer ✓  @lucia… · hace 2 h   ···│  │ APROBAR   │
│ Inspec.  │  │                                               │  │           │
│ Histor.  │  │ Última hora: el ministerio niega el audio…    │  │ ELIMINAR  │
│ Premium  │  │ #elecciones2026 @xplease                      │  │           │
│ Keywords │  │ ┌───────────────────────────────────────────┐ │  │ ESCALAR ▾ │
│ Bot  12  │  │ │              media 16:9                   │ │  │           │
│          │  │ └───────────────────────────────────────────┘ │  │ LIMITAR   │
│ ──────── │  │ 💬412  🔁1,2K  ❤8,4K  🔖221  👁2,1M           │  │ ALCANCE   │
│ ⏱ 00:16  │  │ ┌ Community Notes ─────────────────────────┐ │  │           │
│          │  │ │ Lectores añadieron contexto…             │ │  │ COMM NOTE │
│          │  │ └──────────────────────────────────────────┘ │  │           │
│          │  │ @user_a  Esto lo va a borrar Bier     44     │  │ ADVERTIR  │
│          │  │ @user_b  Fuentes o ban                12     │  │           │
│          │  └───────────────────────────────────────────────┘  │           │
└──────────┴─────────────────────────────────────────────────────┴───────────┘
```

---

# Apéndice B — Tokens CSS de referencia (snippet no productivo)

```css
:root {
  --x-black: #000000;
  --x-navy: #15202B;
  --x-text: #E7E9EA;
  --x-blue: #1D9BF0;
  --x-meta: #71767B;
  --x-border: #2F3336;

  --xp-approve: #00BA7C;
  --xp-remove: #F4212E;
  --xp-escalate: #FFD400;
  --xp-escalate-elon: #A855F7;
  --xp-limit: #8B98A5;
  --xp-note: #FFAD1F;
  --xp-warn: #FF7A00;
  --xp-hover: #1E2732;
  --xp-like: #F91880;

  --font-sans: "TwitterChirp", "Chirp", -apple-system, BlinkMacSystemFont,
    "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  --text-body: 15px;
  --text-body-lg: 17px;
  --radius-media: 16px;
  --radius-modal: 16px;
  --avatar-size: 48px;
  --hud-height: 56px;
  --sidebar-width: 260px;
  --actions-width: 280px;
  --card-max: 600px;
}
```

---

# Apéndice C — Orden de foco (desk)

1. `.hud` items interactivos (popover capital)  
2. `.sidebar__item` en orden de lista  
3. Contenido del `.tool-panel` si abierto  
4. `.tweet-card` (media si inspect)  
5. `.stamp` en orden de acciones  
6. Enlaces del footer de actions / help  

---

# Apéndice D — Criterios de aceptación QA visual

1. Screenshot desk lado a lado con un post real de X dark: card central debe ser reconocible como «tweet de X» a 1 m de distancia.  
2. Los sellos no deben parecer botones Material; deben parecer **tinta administrativa**.  
3. Ningún texto de UI en inglés salvo marcas (Community Notes, Premium, Brand Safety, Grok, X, free speech como término de producto).  
4. Con `citations === 4`, el HUD comunica urgencia sin animaciones epileptógenas.  
5. Modal remove no cierra con confirm vacío.  
6. Rulebook muestra al menos badge de actualización en días con `ruleChanges`.  
7. Stamp animation < 600 ms y no bloquea input más de 500 ms.  
8. Sin groundTruth en DOM visible (inspección manual QA).  

---

**Fin del documento UI_UX_SPEC.md**  
**Mantenimiento:** cualquier cambio de loop en el GDD que afecte layout §2.2 debe reflejarse aquí en la misma PR de diseño.  
**Idioma:** castellano de España · **Tema:** dark X · **Símbolo del juego:** el sello sobre el tweet.
