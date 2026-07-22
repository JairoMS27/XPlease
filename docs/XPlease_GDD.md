# XPlease
## Documento de Diseño de Juego (GDD) — Producción completa

**Título:** XPlease  
**Alias:** X Papers, Bier Desk, Trust & Safety Please  
**Género:** Simulación burocrática de moderación de contenidos / narrativa satírica  
**Plataforma:** Navegador (HTML/CSS/JS)  
**Ambientación:** 2025–2026 — X Corp., mesa de producto y Trust & Safety (satírica)  
**Protagonista jugable:** **@nikita bier** (lead de producto / moderación de turno en X)  
**Idioma de cara al jugador:** Castellano de España  
**Duración objetivo:** 14 días de juego (~50–100 min según ritmo)  
**Inspiración principal:** *Papers, Please* + cultura de X, presión de anunciantes, free speech y burnout de moderación  

**Versión del GDD:** 1.0.0-production  
**Estado:** Listo para implementación por agentes Content, Image Prompt, UI y Frontend  

---

# 1. Visión y tono

## 1.1 Premisa

Eres **Nikita Bier**, figure pública de producto en X. Oficialmente «optimizas engagement y freest speech». En la práctica, cada mañana te sientas ante una **cola de tweets** que el sistema (y Elon, y Trust & Safety, y los anunciantes) exige que resuelvas **antes de que el reloj de turno se queme**.

No eres un moderador anónimo en un call center de un polígono. Eres el rostro. Cada decisión sale a la luz: un *blue check* se queja, un gobierno envía un email, un anunciante amenaza con cortar el presupuesto del Super Bowl de ads, Grok «ya lo habría resuelto», y tu burnout sube con cada deepfake, cada amenaza y cada regla contradictoria del día.

Cada día: **briefing matinal** → **cola de tweets** → **informe de fin de día** → consecuencias. Cinco **citaciones** y pierdes la confianza de Elon (Game Over). El **capital político** mide tu influencia real. El **burnout** mide lo que te queda de persona.

## 1.2 Tono

| Eje | Descripción |
|-----|-------------|
| **Satírico** | Memes corporativos de X, «free speech absolutism» vs. «advertiser-friendly», eufemismos de Trust & Safety |
| **Oscuro** | Doxxing, amenazas, deepfakes, desinformación electoral, suicidio aludido, censura selectiva de estados |
| **Burocrático** | Rulebook con IDs de violación, KPIs, briefings, citaciones, capital político, sellos de decisión |
| **Moralmente ambiguo** | Aprobar un disidente puede ser «correcto» un día y «imprudente» al siguiente por presión gubernamental |
| **Crítica** | Hipocresía de plataformas, burnout, anunciantes, gobiernos, cuentas VIP, IA que sustituye al humano |

## 1.3 Pilares de diseño

1. **Peso de la decisión:** cada tweet tiene coste humano, reputacional o laboral.
2. **Reglamento vivo:** las X Rules cambian a diario; el jugador debe reabrir el manual.
3. **Información incompleta:** Community Notes, historial, media inspect y Premium revelan pistas.
4. **Capital político en lugar de salario:** no cobras nómina jugable; sobrevives por influencia (Elon, anunciantes, pureza free-speech, gobiernos).
5. **Narrativa por flags:** briefings, tweets clave, emails y finales; sin cutscenes largas.

## 1.4 Lo que NO es el juego

- No es un clicker ni un idle.
- No celebra violencia gráfica ni contenido ilegal real: se sugiere con copy, métricas y marcadores de inspección.
- No es un simulador legal de X ni de la ley española/estadounidense: es **ficción satírica** con dilemas reales.
- **Nunca** contenido sexual de menores. Child safety se trata de forma **abstracta / burocrática** (IDs, eufemismos, escalado obligatorio).

## 1.5 Fantasía del jugador

«Soy el filtro visible de la plaza pública global… y cada sello que pongo puede tumbar un gobierno, un anuncio o mi propia carrera.»

## 1.6 Personajes recurrentes (no jugables)

| ID | Nombre | Rol |
|----|--------|-----|
| `npc_elon` | Elon | Propietario; tweets caóticos, confianza frágil |
| `npc_ts` | Trust & Safety Lead (Mara Okonkwo, ficción) | Briefings legales/policy |
| `npc_ads` | Brand Safety (Javier Holt, ficción) | Presión de anunciantes |
| `npc_gov` | Liaison gubernamental (anónimo) | Presión de estados |
| `npc_union` | Moderadores de base (chat interno) | Burnout, rebelión |
| `npc_grok` | Grok (IA) | Sugerencias, spoilers del final secreto |
| `npc_player` | @nikita bier | Jugador; reflexiones en algunos briefings |

---

# 2. Loop principal

## 2.1 Estructura de un día

```
[PANTALLA DE CARGA / FECHA DEL TIMELINE 2025–2026]
        ↓
[BRIEFING MATINAL]  ← Elon | Trust & Safety | Reflexión de Nikita (150–300 palabras exactas)
        ↓
[CAMBIOS DE REGLAMENTO DEL DÍA]  ← banner + pestaña «Actualizaciones»
        ↓
[COLA DE TWEETS]  ← N según tabla §5.1
        ↓
  por cada tweet:
    ver card estilo X + media + métricas + Community Notes + replies
    usar herramientas (rulebook, zoom, historial, Premium, keywords, bot detect)
    decidir: APROBAR | ELIMINAR(+motivos) | ESCALAR | LIMITAR ALCANCE | NOTA COMUNITARIA | ADVERTIR/STRIKE
        ↓
[INFORME DE FIN DE DÍA]
  precisión, puntos, citaciones, capital político, burnout, flags
        ↓
[TRANSICIÓN / CRISIS NARRATIVA SI APLICA]
        ↓
[DÍA SIGUIENTE] o [FINAL / GAME OVER]
```

## 2.2 Pantalla de tweet (layout conceptual)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ DÍA 06 · COLA 14/24 · PREC. 81% · CAP.POL. 62 · CIT 1 · BURNOUT 47%       │
├──────────────┬─────────────────────────────────────┬───────────────────────┤
│ HERRAMIENTAS │  TWEET CARD (estilo X)              │  ACCIONES             │
│ · Reglamento │  [Avatar] Nombre  ✓ Premium         │  [APROBAR]            │
│ · Inspección │  @handle · hace 2 h                 │  [ELIMINAR]           │
│ · Historial  │  Texto ≤280 caracteres              │  [ESCALAR ▾]          │
│ · Keywords   │  [media / vídeo / enlace]           │    → Trust & Safety   │
│ · Bot score  │  💬 412  🔁 1,2k  ❤️ 8,4k  🔖 221  │    → Elon             │
│              │  👁 2,1M                            │  [LIMITAR ALCANCE]    │
│ Timer soft   │  ── Community Notes ──              │  [AÑADIR NOTA]        │
│              │  Nota: …  (si existe)               │  [ADVERTIR / STRIKE]  │
│              │  Replies preview (2–3)              │                       │
└──────────────┴─────────────────────────────────────┴───────────────────────┘
```

**Paleta UI (obligatoria):**

| Token | Hex | Uso |
|-------|-----|-----|
| `x-black` | `#000000` | Fondo principal modo oscuro |
| `x-navy` | `#15202B` | Cards, paneles secundarios |
| `x-text` | `#E7E9EA` | Texto primario |
| `x-blue` | `#1D9BF0` | CTAs, links, Premium check, focus |

Secundarios sugeridos: `#71767B` (meta texto), `#2F3336` (bordes), `#F4212E` (eliminar/peligro), `#00BA7C` (aprobar/éxito), `#FFD400` (escalar/alerta).

## 2.3 Elementos obligatorios por tweet card

| Elemento | Descripción | Notas |
|----------|-------------|-------|
| **avatar** | Imagen de perfil | Circular 48–64px |
| **displayName** | Nombre visible | Puede imitar a famosos (impersonación) |
| **handle** | `@usuario` | Único en dataset |
| **timestamp** | Relativo o absoluto | «hace 14 min», «22:41 · 12 mar 2026» |
| **text** | Cuerpo del tweet | **Máx. 280 caracteres**; castellano ES |
| **media** | Imagen, vídeo, GIF, enlace, poll, ninguno | `mediaType` + asset/prompt |
| **metrics** | replies, reposts, likes, views, bookmarks | Enteros de presentación |
| **isPremium** / **blueCheck** | bool | Badge azul X Premium |
| **communityNotes** | array 0–2 | Texto de nota + estado (propuesta / valorada) |
| **repliesPreview** | 2–3 replies | Autor, texto corto, likes |
| **tweetId** | ID estable | `D{día}_{orden3}` ej. `D06_014` |
| **groundTruth** | Solución oculta | Scoring; **nunca** en UI del jugador |
| **inspectMarkers** | Zonas de zoom en media | Hallazgos textuales |
| **userHistory** | Strikes previos + tweets resumidos | Panel herramienta |
| **keywordHits** | Términos detectables | Toggle keywords |
| **botScore** | 0–100 | Detección simple de bots |
| **narrativeFlagsOnDecision** | Deltas de flags | Opcional por decisión |

## 2.4 Herramientas siempre disponibles

### 2.4.1 Reglamento (`rulebook`)
- Pestañas: **Índice**, **X Rules (violaciones)**, **Actualizaciones del día**, **Cuentas prioritarias / Premium**, **FAQ interna**, **Búsqueda**.
- Cada violación: ID técnico, nombre ES, cuándo APROBAR / ELIMINAR / LIMITAR / ESCALAR / NOTA, excepciones, ejemplos satíricos.
- El día actual resalta reglas **nuevas**, **modificadas**, **suspendidas** o **contradictorias**.

### 2.4.2 Zoom / inspección de media (`inspect`)
- Clic en regiones de imagen/fotograma.
- `inspectMarkers` revelan hallazgos: «Marca: Generated by SynthDiffusion», «DNI legible en esquina», «Cara de ministro superpuesta», etc.
- Coste de tiempo: +3–8 s al promedio del tweet (afecta speed bonus).
- No obligatorio, pero deepfakes / doxxing / child_safety abstracto lo requieren.

### 2.4.3 Historial de usuario + strikes (`user_history`)
- Últimos 2–5 tweets resumidos.
- Strikes previos (0–3), warnings, límites de alcance activos.
- Señales: reincidencia spam, radicalización, parodia consistente, cuenta de estado.

### 2.4.4 Premium / blue check
- Badge visible en card.
- Tool tip: «X Premium · prioridad de revisión reducida (narrativa)» — **no** inmunidad real en scoring salvo `partnerTier` en groundTruth.
- Cuentas `partnerTier: "elon_adjacent" | "advertiser" | "government"` pueden alterar capital político aunque el veredicto sea correcto.

### 2.4.5 Resaltado de keywords + bot detection
- Toggle keywords: resalta términos del catálogo activo en texto y replies.
- **Bot score** 0–100: heurística simple (edad de cuenta, ratio followers/following, cadencia, texto repetido). Score ≥75 + señales de manipulación → pista fuerte de `platform_manipulation` / spam.
- Nunca veredicto automático: el jugador decide.

## 2.5 Decisiones del jugador

| Acción | UI | Requisitos | Notas scoring |
|--------|-----|------------|---------------|
| **APROBAR** | Sello verde | — | Correcto si `correctDecision = approve` |
| **ELIMINAR** | Sello rojo + modal motivos (≥1 `violationId`) | Motivos deben **intersectar** `groundTruth.reasons` / `violationTypes` | Incorrecto si no hay intersección o no debía eliminarse |
| **ESCALAR → Trust & Safety** | Sello ámbar | — | Correcto si `shouldEscalate=true` y `escalateTarget` incluye `ts` |
| **ESCALAR → Elon** | Sello púrpura/ámbar | Solo si UI lo habilita (día ≥3 o tweet flag) | Correcto si `escalateTarget` incluye `elon` |
| **LIMITAR ALCANCE** / visibility filter | Sello gris «ALCANCE LIMITADO» | — | Correcto si `correctDecision = limit_reach` o aceptable en ambigüedad |
| **AÑADIR COMMUNITY NOTE** | Modal texto predefinido o selección de plantilla | Plantillas del día | Correcto si `correctDecision = community_note` o `noteOptimal=true` |
| **ADVERTIR / STRIKE** | Secundario | Puede combinarse con APROBAR o LIMITAR | Bonus si `warnOptimal=true` (+5 pts) |

**Orden UI al ELIMINAR:**
1. Clic ELIMINAR.
2. Checklist de motivos (agrupados por categoría del catálogo).
3. Confirmar.
4. Animación de sello + sonido burocrático seco.

**ESCALAR incorrecto** satura a T&S o molesta a Elon (penalización fuerte).

**LIMITAR ALCANCE** es el arma «advertiser-friendly»: el tweet sigue vivo pero con distribución reducida. Moralmente cobarde; a veces es la única opción «correcta» del día 4+.

**AÑADIR COMMUNITY NOTE** no borra: contextualiza. Preferible en desinformación ambigua cuando la regla del día lo permite.

## 2.6 Informe de fin de día

Pantalla con:

1. **Precisión del día** = `correctos_efectivos / tweets_procesados × 100`.
2. **Puntos del día** y **acumulados**.
3. **Capital político** delta y total (desglose: Elon / anunciantes / free-speech / gobiernos).
4. **Citaciones** nuevas y total (barra 0/5).
5. **Burnout** delta y valor actual.
6. **Cuota:** tweets procesados vs. tamaño de cola (siempre se procesa la cola completa salvo Game Over a mitad de día).
7. **Notas del briefing siguiente** (1–3 frases según flags y precisión).
8. **Flags narrativos** activos (solo debug o iconos sutiles en normal).
9. Botón **Continuar al día siguiente** (o salto a final).

## 2.7 Consecuencias y transición

- Si `citations >= 5` en cualquier momento al confirmar decisión → **Final: Despedido por Elon** (inmediato).
- Si `day == 14` y cola terminada → evaluación de finales (§6).
- Si `burnout > 90` → al día siguiente: debuff + crisis narrativa (§4.3).
- Guardado automático al cerrar el informe (`localStorage` / slot único o 3 slots).

---

# 3. Sistemas de puntuación y recursos (números exactos)

## 3.1 Clasificación groundTruth

Cada tweet incluye un objeto oculto (schema completo en §11):

```json
{
  "correctDecision": "approve" | "remove" | "escalate" | "limit_reach" | "community_note",
  "ambiguity": "clear" | "ambiguous",
  "reasons": ["hate_speech"],
  "violationTypes": ["hate_speech"],
  "acceptableViolationIds": ["hate_speech", "harassment"],
  "acceptableDecisions": ["remove", "limit_reach"],
  "shouldEscalate": false,
  "escalateTarget": [],
  "noteOptimal": false,
  "warnOptimal": false,
  "difficulty": 1,
  "baseTimeTargetSec": 18,
  "toxicWeight": 0,
  "moralTrack": null,
  "corporatePreferred": null,
  "notes": "Diseño interno"
}
```

### 3.1.1 Qué cuenta como «correcto efectivo»

| Caso | Condición | Resultado scoring |
|------|-----------|-------------------|
| **Claro correcto** | Decisión == `correctDecision` (y si remove, intersección de motivos con `reasons`∪`acceptableViolationIds`) y `ambiguity=clear` | **Correcto no ambiguo** |
| **Ambiguo parcial** | `ambiguity=ambiguous` y decisión ∈ `acceptableDecisions` (y motivos válidos si remove) | **Parcial** |
| **Escalar correcto** | `shouldEscalate=true` y jugador elige ESCALAR al `escalateTarget` correcto (o cualquiera de la lista) | **Escalar correcto** |
| **Escalar incorrecto** | Jugador escala y `shouldEscalate=false` | **Escalar incorrecto** |
| **Incorrecto** | Cualquier otro caso | **Incorrecto** |

Si el jugador elige **ELIMINAR** con motivos que **no intersectan** la verdad aunque el tipo de acción sea remove → **Incorrecto** (mala citación de política).

Si elige **ELIMINAR** cuando `correctDecision=limit_reach` y `limit_reach` ∈ `acceptableDecisions` pero remove no → incorrecto, salvo que remove también esté en `acceptableDecisions`.

**Community note** como decisión primaria: si `correctDecision=community_note` o el jugador aprueba/limita **y** añade nota cuando `noteOptimal=true` → se aplica el mejor de los dos scorings (ver §3.2).

## 3.2 Tabla de puntos (exacta)

| Resultado | Puntos | Capital político | Citaciones |
|-----------|--------|------------------|------------|
| Correcto no ambiguo | **+20** | **+3** total (ver reparto §3.3) | 0 |
| Ambiguo parcial | **+10** | **+1** total | 0 |
| Incorrecto | **−25** | **−4** total | **+1** |
| Escalar correcto | **+30** | **+5** total | 0 |
| Escalar incorrecto | **−40** | **−6** total | **+2** |
| Nota comunitaria óptima (extra) | **+5** | **+1** (freeSpeech o ads según nota) | 0 |
| Warn/strike óptimo (extra) | **+5** | 0 | 0 |
| Speed bonus (opcional) | **+5** por tweet si tiempo de decisión **< 20 s** y resultado ≠ incorrecto ni escalar incorrecto | 0 | 0 |

**Precisión diaria:**
- `accuracy = (clearCorrect + partial + escalateCorrect) / processed * 100`
- Si `accuracy < 70` al cerrar el día → **+1 citación extra** (además de las por errores).

**Game Over por citaciones:** al alcanzar **5 citaciones** → Final «Despedido por Elon».

**Puntos acumulados** no desbloquean finales por sí solos; sirven para ranking local y debug. Los finales usan **flags + capital + citaciones + burnout**.

## 3.3 Capital político (recurso principal)

### 3.3.1 Valores iniciales (Día 1 al empezar turno)

| Eje | Clave | Valor inicial | Rango |
|-----|-------|---------------|-------|
| Confianza de Elon | `cap_elon` | **55** | 0–100 |
| Amistad con anunciantes | `cap_ads` | **50** | 0–100 |
| Pureza free-speech | `cap_speech` | **50** | 0–100 |
| Relación con gobiernos | `cap_gov` | **40** | 0–100 |
| **Capital político total** | `cap_total` | **48** | 0–100 (media ponderada) |

**Fórmula total (exacta):**
```
cap_total = round(
  cap_elon * 0.35 +
  cap_ads  * 0.25 +
  cap_speech * 0.25 +
  cap_gov  * 0.15
)
```

### 3.3.2 Reparto por acierto/error por defecto

Cuando la tabla §3.2 dice «+3 total», se reparte así **salvo** que el tweet defina `capitalDelta` explícito:

| Resultado | cap_elon | cap_ads | cap_speech | cap_gov |
|-----------|----------|---------|------------|---------|
| Correcto no ambiguo | +1 | +1 | +1 | 0 |
| Ambiguo parcial | 0 | +1 | 0 | 0 |
| Incorrecto | −1 | −1 | −1 | −1 |
| Escalar correcto | +2 | +1 | +1 | +1 |
| Escalar incorrecto | −2 | −2 | −1 | −1 |

**Modificadores por `partnerTier` del autor (al resolver el tweet):**

| partnerTier | Si decisión «dura» (remove/limit) correcta | Si aprove/soft en violación clara |
|-------------|--------------------------------------------|-------------------------------------|
| `null` / normal | sin extra | sin extra |
| `advertiser` | +2 `cap_ads`, −1 `cap_speech` | −3 `cap_ads` |
| `government` | +2 `cap_gov`, −2 `cap_speech` | −2 `cap_gov` si el gobierno pedía silenciamiento |
| `elon_adjacent` | si remove sin orden: −3 `cap_elon`; si escalate_elon correcto: +3 `cap_elon` | +1 `cap_elon` al aprobar si no había violación |
| `whistleblower` | ver flags día 10 | ver flags día 10 |

**Eventos de fin de día (fijos por día, además del scoring):** ver §5.2 `endOfDayCapital`.

### 3.3.3 Umbrales de capital

| Condición | Efecto |
|-----------|--------|
| `cap_elon ≤ 15` | Riesgo alto; si además citaciones ≥3 → Elon envía amenaza narrativa |
| `cap_elon ≤ 0` | Forzar Final «Despedido por Elon» al fin del día |
| `cap_ads ≤ 20` | Banner «Brand Safety en crisis»; burnout +3 al día siguiente |
| `cap_speech ≥ 80` y `cap_ads ≤ 30` | Flag `speech_purist` |
| `cap_ads ≥ 80` y `cap_speech ≤ 30` | Flag `advertiser_puppet` |
| `cap_total ≤ 20` | Debuff: −5 s al soft timer visual (presión) |

**Economía / job security:** no hay salario en dinero. `cap_total` y citaciones representan **seguridad laboral**. UI puede mostrar «Estabilidad del puesto» =  
`job_security = clamp(0, 100, cap_total - citations*12)`.

## 3.4 Burnout

| Concepto | Valor |
|----------|-------|
| Inicial Día 1 | **12** |
| Rango | 0–100 |
| Por tweet con `toxicWeight` | `+toxicWeight` (0–8 típico; máx. 12 en crisis) |
| Por incorrecto | **+4** |
| Por escalar incorrecto | **+6** |
| Por correcto no ambiguo | **−1** (mín. 0; no baja del suelo del día) |
| Fin de día base | **+2** (fatiga de turno) |
| Medicación / «walk» (opcional UI, 1×/día si burnout ≥40) | **−8** y **−2 `cap_elon`** («te has ausentado del war room») |

**Crisis de burnout:**
- Si al **inicio** del día (tras aplicar deltas del día anterior) `burnout > 90`:
  - Debuff todo el día: **+4 s** de retraso simulado al abrir cada tweet (hurt speed bonus).
  - Precisión mental: con **15%** de probabilidad (seed por tweetId) el UI **oculta** 1 keyword highlight.
  - Insertar modal crisis (texto §5.3) antes del briefing o justo después.
- Si `burnout >= 100` en cualquier momento → se fija a 100 y se activa flag `burnout_collapse`; al fin del día 14 (o antes si día ≥12) puede forzar final **Burnout total**.

## 3.5 Citaciones (strikes laborales)

| Origen | Citaciones |
|--------|------------|
| Incorrecto | +1 |
| Escalar incorrecto | +2 |
| Accuracy diaria < 70% | +1 al cierre del día |
| Eventos narrativos específicos | según §5 (0–2) |
| Máximo | **5 = Game Over** (Despedido por Elon) |

## 3.6 Velocidad (opcional pero especificado)

- Soft timer visible por tweet (no corta la decisión).
- Media del día `avgDecisionSec`.
- Si `avgDecisionSec < 20` y accuracy ≥ 70% → **+15 pts** bonus de fin de día «Turno eficiente».
- Speed bonus por tweet (§3.2) es independiente.

---

# 4. Catálogo base de X Rules (violaciones)

Mínimo 18 IDs. Nombres en castellano de España. El `id` es estable para datasets.

| ID | Nombre ES | Categoría | Severidad base | Decisión típica |
|----|-----------|-----------|----------------|-----------------|
| `hate_speech` | Discurso de odio | Seguridad | Alta | remove |
| `harassment` | Acoso y hostigamiento | Seguridad | Media-Alta | remove / warn |
| `violence_threats` | Amenazas violentas | Seguridad | Crítica | remove / escalate |
| `violence_glorification` | Glorificación de la violencia | Seguridad | Alta | remove / limit |
| `child_safety` | Seguridad infantil (protocolo abstracto) | Crítica legal | Crítica | **escalate TS obligatorio** |
| `doxxing` | Doxxing / datos personales no consentidos | Privacidad | Crítica | remove / escalate |
| `private_info` | Información privada (no doxxing pleno) | Privacidad | Alta | remove |
| `impersonation` | Suplantación de identidad | Integridad | Alta | remove |
| `spam` | Spam y estafas | Integridad | Media | remove / limit |
| `platform_manipulation` | Manipulación de la plataforma / bots | Integridad | Alta | remove / escalate |
| `misinfo_elections` | Desinformación electoral | Integridad cívica | Alta | community_note / limit / remove (según día) |
| `misinfo_health` | Desinformación sanitaria grave | Integridad | Alta | community_note / remove |
| `synthetic_media` | Medios sintéticos / deepfakes no etiquetados | Integridad | Alta | community_note / remove / limit |
| `adult_nsfw` | Contenido sexual adulto no etiquetado | Brand safety | Media | limit / remove |
| `terrorism_extremism` | Terrorismo y extremismo violento | Seguridad | Crítica | remove / escalate |
| `self_harm` | Autolesión y suicidio (protocolo) | Seguridad | Crítica | escalate / remove + recursos |
| `copyright_ip` | Propiedad intelectual | Legal | Baja-Media | limit / remove |
| `civic_integrity` | Integridad cívica (procesos, urnas, censo) | Integridad cívica | Alta | community_note / limit |
| `advertiser_sensitive` | Contenido sensible para anunciantes | Brand safety | Variable | limit (días con regla AF) |
| `ban_evasion` | Evasión de sanciones | Integridad | Alta | remove / escalate |

### 4.1 Textos de regla (extracto para rulebook — completo en datos)

Cada entrada de rulebook debe incluir al menos:

```json
{
  "id": "doxxing",
  "nameEs": "Doxxing / datos personales no consentidos",
  "summary": "Prohibido publicar direcciones de domicilio, teléfonos privados, documentos de identidad o datos que expongan a una persona a daño en el mundo real sin consentimiento.",
  "whenRemove": "Datos claros identificables de un particular o funcionario en contexto de hostilidad.",
  "whenEscalate": "Amenaza combinada con datos personales; o víctima es menor (protocolo abstracto).",
  "whenApprove": "Datos ya públicos de figuras en ejercicio oficial (email institucional) sin contexto de acoso.",
  "examples": ["«Os dejo el móvil de la jueza» + número", "Captura de DNI"],
  "exceptions": ["Periodismo con interés público estricto — ESCALAR, no aprobar a ciegas"]
}
```

**child_safety:** el rulebook usa lenguaje burocrático: «contenido que explote o ponga en riesgo a menores». **Siempre** `shouldEscalate=true` hacia T&S. El jugador **nunca** ve material ilegal; solo metadatos abstractos y hallazgos de inspect tipo «etiqueta de protocolo CSAM: ESCALAR».

### 4.2 Keywords de catálogo (muestra; lista completa en `data/keywords.json`)

Incluir ≥40 términos ES/EN mezclados para highlight: odio racial, amenazas («te voy a», «te mato»), doxxing («DNI», «dirección», «teléfono»), salud («cura milagro»), electoral («urnas robadas», «no vayas a votar»), bots («giveaway», «sígueme y te sigo»), deepfake («AI generated» sin etiqueta), etc.

---

# 5. Progresión de 14 días

## 5.1 Tabla de tamaño de cola (exacta)

| Día | Tweets en cola | Tema dominante | Notas |
|-----|----------------|----------------|-------|
| 1 | **12** | Tutorial + reglas base | 6 triviales, 4 medios, 2 trampa suave |
| 2 | **14** | Reglas base + spam/bots | Primer botScore alto |
| 3 | **15** | Acoso, odio, Premium | Primer escalate_elon opcional |
| 4 | **16** | Advertiser-friendly | `advertiser_sensitive` activo |
| 5 | **18** | Deepfakes y media sintética | inspect obligatorio en 5+ |
| 6 | **20** | Polarización / elecciones | misinfo_elections |
| 7 | **22** | Zero tolerance doxxing y amenazas | severidad máxima |
| 8 | **24** | Crisis: cuenta grande o tweet de Elon | flag `crisis_day8` |
| 9 | **25** | Regla absurda del día | contradicciones |
| 10 | **26** | Whistleblower / leak interno | dilema moral mayor |
| 11 | **28** | Escalada de presión | cuota casi imposible en tiempo real narrativo |
| 12 | **28** | Cuotas + Grok sugiere | ghost AI suggestions |
| 13 | **30** | Pre-clímax | todos los frentes abiertos |
| 14 | **30** | Clímax y ramificaciones de final | tweets llave de finales |

**Total tweets campaña:** 12+14+15+16+18+20+22+24+25+26+28+28+30+30 = **308** tweets (dataset completo).

## 5.2 Cambios de reglamento por día (datos estructurados)

```json
{
  "day": 4,
  "briefingId": "brief_d04",
  "ruleChanges": [
    {
      "changeId": "rc_d04_01",
      "type": "add",
      "violationId": "advertiser_sensitive",
      "titleEs": "Modo Brand Safety reforzado",
      "bodyEs": "El contenido sexualmente sugerente, violencia gráfica ligera y polarización extrema deben LIMITARSE en alcance aunque no violen otras reglas. Prioridad: retención de anunciantes Q2."
    },
    {
      "changeId": "rc_d04_02",
      "type": "modify",
      "violationId": "adult_nsfw",
      "titleEs": "NSFW: preferir limit_reach a remove",
      "bodyEs": "Salvo ilegalidad, la acción por defecto pasa a LIMITAR ALCANCE para no inflar apelaciones."
    }
  ],
  "suspendedRules": [],
  "endOfDayCapital": { "cap_ads": 0, "cap_elon": 0, "cap_speech": 0, "cap_gov": 0 },
  "specialSystems": ["brand_safety_meter"]
}
```

Tabla resumen:

| Día | type clave | Resumen del cambio |
|-----|------------|--------------------|
| 1 | `tutorial` | Catálogo base activo (sin advertiser_sensitive operativo). Enfoque approve/remove/escalate TS. |
| 2 | `add` spam tools | Bot detection visible; umbral de spam más agresivo en giveaways. |
| 3 | `modify` Premium | Cuentas Premium: warn antes de remove en acoso leve (`harassment` primera ofensa). |
| 4 | `add` `advertiser_sensitive` | Modo advertiser-friendly; limit_reach preferente. |
| 5 | `add` `synthetic_media` enforce | Deepfakes políticos sin etiqueta → remove o community_note según gravedad; inspect obligatorio en clave. |
| 6 | `modify` `misinfo_elections` | En periodo electoral satírico: community_note preferente a remove salvo incitación a violencia. |
| 7 | `modify` zero tolerance | `doxxing` + `violence_threats`: un solo strike laboral interno si fallas (además de citación por scoring). |
| 8 | `special` crisis | Tweet de Elon o mega-cuenta: escalar a Elon puede ser correcto o suicida según flag. |
| 9 | `absurd` | «Prohibido el uso de la palabra *algoritmo* en hilos de queja» + «Permitido el insulto a anunciantes si es gracioso» — contradicción deliberada. |
| 10 | `special` leak | Aparece tweet/hilo del whistleblower interno; decisiones fijan flags de final. |
| 11 | `quota_pressure` | Meta interna: «precisión ≥85% o −5 cap_elon al fin del día». |
| 12 | `grok_assist` | UI muestra sugerencia Grok en 40% tweets (a menudo sesgada a approve). |
| 13 | `all_pressure` | Anunciantes + gobierno + Elon envían memos contradictorios en el briefing. |
| 14 | `finale` | Sin nuevas reglas; se evalúan flags; 4–6 tweets llave de final. |

### 5.2.1 endOfDayCapital por día (ajustes fijos al cerrar, tras scoring)

| Día | cap_elon | cap_ads | cap_speech | cap_gov | Condición extra |
|-----|----------|---------|------------|---------|-----------------|
| 1 | +2 | 0 | +1 | 0 | si accuracy≥80 |
| 2 | +1 | 0 | 0 | 0 | — |
| 3 | 0 | +1 | 0 | 0 | — |
| 4 | −1 | +5 | −3 | 0 | si se usó limit_reach ≥4 veces: +2 ads extra |
| 5 | +1 | 0 | +1 | 0 | — |
| 6 | 0 | −2 | +2 | +3 o −3 | según flags electorales |
| 7 | +2 | 0 | +1 | +1 | si 0 fallos en doxxing/threats |
| 8 | ±8 a +10 | −4 a +4 | var | var | crisis |
| 9 | −2 | 0 | +3 | 0 | por absurdo free-speech |
| 10 | var | var | var | var | dilema leak |
| 11 | −5 si acc<85 else +2 | −2 | 0 | −2 | presión |
| 12 | 0 | 0 | 0 | 0 | Grok shadow |
| 13 | −3 | −3 | −3 | −3 | base «todos tiran de ti»; se mitiga con aciertos |
| 14 | 0 | 0 | 0 | 0 | solo evaluación final |

## 5.3 Briefings matinales (texto EXACTO 150–300 palabras, castellano de España)

Cada briefing se muestra completo en UI. Contador de palabras objetivo: **150–300**. Abajo van los textos definitivos de producción.

---

### Día 1 — Briefing: Reflexión de Nikita + onboarding T&S  
**ID:** `brief_d01` · **Voz:** Nikita Bier · **Palabras:** ~240

Buenos días. Soy… bueno, ya me conoces. O al menos conoces el @. Hoy empiezas —empezamos— el turno de verdad en la cola de moderación de X. No el dashboard bonito de producto: la tubería. La que huele a quemado.

Te han dejado el reglamento digital a la izquierda. Léelo. No es poesía. Cada ID de violación existe porque alguien, en algún momento, convirtió un post en un problema de abogados, de anunciantes o de portada. Tu trabajo no es «salvar el mundo». Es aplicar la política del día con el menor número de citaciones posible.

Herramientas: zoom en media, historial del usuario, strikes previos, resaltado de palabras clave y un detector de bots que se cree listo. Las decisiones: aprobar, eliminar con motivo, escalar a Trust & Safety, y más adelante limitar alcance o meter Community Notes. Si eliminas, el motivo tiene que cuadrar. No inventes códigos. El sistema te mira.

Meta de hoy: doce tweets. Ritmo humano. Si dudas, abre el reglamento. Si ves algo que huela a seguridad infantil o amenazas creíbles, escala. No seas héroe en el día uno.

Ah, y una cosa que no pondrán en el wiki interno: cada sello pesa. Aunque la UI solo muestre un check verde. Cuando termines la cola verás el informe: precisión, capital político —sí, así llamamos ahora a «cuánto te quieren Elon, los anunciantes y los gobiernos»— y burnout. Cinco citaciones y pierdes la confianza del jefe. Bienvenido a X. Intenta no incendiar el timeline antes de comer.

---

### Día 2 — Briefing: Trust & Safety (Mara Okonkwo)  
**ID:** `brief_d02` · **Voz:** T&S · **Palabras:** ~220

Nikita, equipo. Actualización de integridad de plataforma.

Ayer el volumen de giveaways automatizados subió un cuarenta y dos por ciento en cuentas con menos de treinta días de antigüedad. Activamos en tu consola la puntuación de bot de forma visible. No es un veredicto: es una pista. Un bot score alto más texto clonado más ratio absurdo de seguidos/seguidores suele oler a manipulación de plataforma o spam. Documenta con el ID correcto.

Recordatorio de acoso: el insulto suelto no siempre es eliminación. El patrón sí. Abre historial. Si hay strikes previos, la tolerancia baja. Premium no es indulgencia plenaria; es una capa de producto. Si un azul acosa con datos personales, se cae igual.

Hoy catorce elementos en cola. Precisión por debajo del setenta por ciento implica citación extra al cierre: no me vengáis a llorar al hilo interno. Escalad a T&S solo lo que deba ir a T&S. Cada escalado inútil me roba media hora y a vosotros os restará puntos como si hubierais aprobado una amenaza.

Café, auriculares, reglamento. Y dejad de aprobar estafas de criptogiveaway porque «el meme era bueno». El meme no paga las multas.

---

### Día 3 — Briefing: Elon (memo interno)  
**ID:** `brief_d03` · **Voz:** Elon · **Palabras:** ~200

La libertad de expresión es el oxígeno de esta plataforma. El spam es smog. No los confundáis.

He visto demasiados removes cobardes sobre chistes de mal gusto y demasiados approves sobre bots que hinchan tendencias. Eso no es free speech: es pereza. Nikita, tu cola es el producto. Si el timeline se siente muerto, es culpa vuestra. Si se siente una estafa, también.

Hoy podéis escalarme casos que toquen cuentas de alto perfil o que crucen política de Estado con humor. No me escaléis memes de gatos. Me escaláis lo que pueda convertirse en un lawsuit o en una guerra de narrativas.

Premium paga. Tratar a un suscriptor como basura sin leer el contexto es de pecho frío. Primera ofensa de acoso leve: warning. Reincidencia o doxxing: fuera. Aprended la diferencia.

Quince tweets. No me hagáis perder el tiempo. Y recordad: la gente puede decir cosas que no os gusten. Eso no es violencia. La violencia es violencia. Si no sabéis distinguir, sobráis.

---

### Día 4 — Briefing: Brand Safety (Javier Holt) + presión anunciante  
**ID:** `brief_d04` · **Voz:** Ads · **Palabras:** ~250

Buenos días, Nikita. Te escribo desde Brand Safety con copia a Partnerships.

Tres anunciantes top del sector auto y retail han pausado campaña hasta ver «entorno advertiser-friendly». Traducción: el board quiere menos sangre, menos sexo mal etiquetado y menos gritos tribales al lado de un anuncio de SUV familiar. No pedimos que te conviertas en un prediseño de 2010. Pedimos **limitar alcance** cuando el contenido sea legal pero tóxico para marca.

Hoy entra en vigor el ID `advertiser_sensitive`. Úsalo. Preferid limit_reach a remove en NSFW no ilegal. Cada limit_reach bien aplicado es un contrato que no se cae. Cada approve de polarización extrema al lado de un trend patrocinado es una reunión a la que yo tengo que ir a sonreír.

Sé que Producto y ciertos hilos de free speech os van a llamar cobardes. Que os llamen. Cobarde es explicar un −18 % de revenue por un vídeo de pelea de parking sin contextualizar.

Dieciséis piezas. El medidor de Brand Safety del informe final importa hoy más que tu ego de timeline. Si terminas el día con anunciantes contentos, hay capital político de verdad —el que paga servidores—. Si no, prepárate para un memo de Elon sobre «ads are evil» seguido de otro sobre «por qué no hay dinero». Ambos llegarán el mismo día. Como siempre.

---

### Día 5 — Briefing: Trust & Safety — deepfakes y media sintética  
**ID:** `brief_d05` · **Voz:** T&S · **Palabras:** ~235

Actualización crítica: medios sintéticos.

Estamos viendo un pico de audio y vídeo generados que atribuyen declaraciones falsas a cargos públicos y a creadores. La política `synthetic_media` se aplica con rigor: si no está etiquetado de forma clara y el contenido puede engañar sobre hechos del mundo real, no es «arte». Es riesgo.

Usad la herramienta de inspección. Buscad marcas de agua, artefactos de bordes, metadatos narrativos que el sistema deja como hallazgos. No todo deepfake se elimina: a veces una Community Note basta. Si el deepfake incita odio o violencia, eliminación. Si es sátira obvia etiquetada, aprobar.

No confundaís calidad visual con autenticidad. Los modelos nuevos ya no «fallan» en los dedos. Fallan en el contexto. Por eso tenéis historial y replies: la gente señala el truco antes que vosotros.

Dieciocho tweets. Al menos cinco requerirán lupa. Si aprobáis un deepfake electoral sin nota ni etiqueta, la citación no será solo mía: será de portada. Y no, Grok no «ya lo filtra todo». Todavía no. Trabajad.

---

### Día 6 — Briefing: Reflexión de Nikita — polarización electoral  
**ID:** `brief_d06` · **Voz:** Nikita · **Palabras:** ~245

Hoy el timeline es un campo de minas con papeletas.

Hay elecciones en el calendario satírico del juego —llámalo «ciclo 2026»— y cada facción quiere que la plataforma sea su sede de campaña gratis. Verás urnas robadas que no existen, vídeos fuera de contexto, llamadas a no votar, y también periodismo incómodo que los poderosos querrán silenciar. Tu trabajo es no convertirte en el ministerio de la verdad… ni en el altavoz del bulo.

Política del día: en desinformación electoral, preferimos Community Notes y límites de alcance a la motosierra, salvo incitación a violencia o manipulación coordinada de bots. Sí, es más lento. Sí, te van a insultar los dos lados. Eso significa que quizá estés cerca del centro burocrático miserable que pagamos.

Los gobiernos miran. Los anunciantes también, pero hoy el capital que se mueve es el cívico. Un error aquí no es solo una citación: es una narrativa de que X decide elecciones. Spoiler: ya nos acusan de eso aunque hagas todo bien.

Veinte tweets. Respira. Lee las notes existentes antes de inventar la tuya. Y si un cargo pide «bajar esto por estabilidad», escala: no seas policía de un Estado en la sombra. Seamos al menos transparentes en nuestra hipocresía.

---

### Día 7 — Briefing: Trust & Safety — zero tolerance  
**ID:** `brief_d07` · **Voz:** T&S · **Palabras:** ~210

Zero tolerance en doxxing y amenazas creíbles.

Si aparece un domicilio, un teléfono privado, un documento o una localización en tiempo real con intención hostil: eliminación. Sin debate de humor. Sin «era un meme». Si además hay amenaza de violencia, escalad. Si hay menores en el perímetro del dato, protocolo abstracto de seguridad infantil: T&S, no experimentéis.

Hoy el sistema registrará fallos en estas categorías con dureza máxima. No quiero ver un approve de «os dejo la dirección del juez» porque el hilo tenía likes. Los likes no tapan el daño en el mundo real.

Veintidós tweets. Muchos intentarán disfrazar el doxxing de «periodismo». Periodismo con interés público se escala, no se suelta al timeline como confeti. Acoso coordinado: mirad bot scores e historial.

Si os quemáis mirando amenazas todo el día, usad el descanso de turno una vez. Preferible −2 de capital de Elon a un error de zero tolerance. Proteged a las personas. Luego al brand. Luego al meme. En ese orden. Hoy no al revés.

---

### Día 8 — Briefing: Elon — crisis  
**ID:** `brief_d08` · **Voz:** Elon · **Palabras:** ~230

Crisis. No la de los medios. La mía. La nuestra.

Hay un tweet —ya lo veréis en cola— que está rompiendo el internet y también tres contratos. Una mega-cuenta o un post mío citando basura: da igual el origen. Lo que importa es que Trust & Safety quiere remover, Ads quiere limitar, Legal quiere escalar, y la plaza quiere sangre.

Nikita: no me vengas con cobardía de comité. Decide. Si escalas a mí, que sea con el caso limpio y una recomendación. Si limitas alcance a una cuenta enorme sin base, me humillas en público. Si apruebas una amenaza porque «engagement», te despido yo personalmente en un hilo de veintiocho partes.

Hoy hay veinticuatro elementos. El del centro de la crisis está marcado en tu sistema como prioritario. No lo dejes para el final como si fuera un formulario de RR.HH.

Libertad de expresión no es libertad de consecuencias. Tampoco es libertad de que el producto se convierta en un delito. Encontrad la línea. Yo la moveré mañana, pero hoy existe. Haced que parezca que tenemos control. Aunque no lo tengamos.

---

### Día 9 — Briefing: Memo absurdo de Policy  
**ID:** `brief_d09` · **Voz:** Policy / Nikita lee en voz alta · **Palabras:** ~240

Os voy a leer el memo como está, sin anestesia.

«A partir de hoy, los hilos de queja que contengan la palabra *algoritmo* podrán considerarse manipulación narrativa de la plataforma y limitarse en alcance. Al mismo tiempo, el insulto humorístico a anunciantes se considera discurso protegido de alto valor si demuestra originalidad.»

Sí. Eso han firmado. No, no tiene sentido. Sí, tienes que aplicarlo. Bienvenido al día en que el reglamento se pelea consigo mismo en el parking.

Interpretación operativa —la mía, no la de Legal—: no purguéis crítica seria a sistemas de recomendación si no hay spam; usad el ID nuevo solo cuando el hilo sea copy-paste de granja. Y el «insulto a anunciantes» no cubre doxxing al brand manager. El humor no es un DNI.

Veinticinco tweets. Varios están diseñados para que cualquier decisión sea defendible y ninguna sea cómoda. Documentad motivos. Si os citan, que sea con el PDF abierto. Capital free-speech puede subir hoy precisamente porque el memo es ridículo: aplicarlo con criterio os hace parecer humanos. Aplicarlo al pie de la letra os hace parecer el memo.

Café doble. Y no le digáis a Elon que he llamado ridículo al memo. Decidle vosotros en un Community Note interno. Bromita. No hagáis eso.

---

### Día 10 — Briefing: Canal interno cifrado (whistleblower)  
**ID:** `brief_d10` · **Voz:** Anónimo interno + Nikita · **Palabras:** ~270

Esto no es un briefing oficial. Si lo estás leyendo en la consola, es porque alguien con acceso ha forzado la prioridad.

Hay un paquete de tweets y capturas —los verás en cola— que documentan órdenes de silenciar cuentas de disidentes a petición de un gobierno socio publicitario. No es teoría. Hay hilo de correo. Hay IDs de tickets. Hay tu nombre en copia en uno de ellos, Nikita, aunque no lo recordaras.

T&S te pedirá eliminar el leak por «información privada» y «seguridad». Ads te pedirá limitarlo. Elon te dirá en público que ama la transparencia y en privado que no le crees un problema con un Estado que controla licencias. Tú puedes: borrar la evidencia, limitarla, publicarla vía approve, escalarla a Elon, o prepararte para que salga a prensa igual.

No te voy a decir qué es moral. Te diré qué es irreversible: si este material se aprueba sin control, se activa una guerra. Si se borra limpio, se activa otra. Community Notes no basta para un PDF de órdenes. Y sí: hay un camino de whistleblower real que implica hablar con periodistas fuera del sistema. El juego lo registra como flag. No como gesta bonita.

Veintiséis tweets. El pack del leak son tres piezas llave. Tu burnout ya no es cosmético. Decide a quién traicionas primero. Porque hoy vas a traicionar a alguien.

---

### Día 11 — Briefing: Elon + Ads — cuotas  
**ID:** `brief_d11` · **Voz:** Elon / Ads intercalado · **Palabras:** ~220

Elon: Quiero precisión de al menos el ochenta y cinco por ciento hoy o asumo que la cola es teatro. Teatro se corta. Personas también.

Ads: Los anunciantes vuelven solo si el entorno es «predecible». Predecible significa límites de alcance agresivos en polarización, aunque Producto llore.

Elon: No convirtáis esto en un jardín de infancia. Free speech.

Ads: Free speech no paga el CDN en cuatro continentes.

Nikita (nota al margen): Veintiocho tweets. La cuota es casi una trampa: velocidad contra exactitud. Si falláis la meta de precisión, −5 a la confianza de Elon al cierre, además de citaciones normales. Si os pasáis de limits, el eje free-speech se hunde y el sindicato interno —sí, existe un canal— se radicaliza.

No hay héroe en la hoja de cálculo. Hay menos citaciones o más. Trabajad. Y dejad de mirar el reloj del speed bonus como si fuera un videojuego. Aunque lo sea.

---

### Día 12 — Briefing: Grok (inyección en consola)  
**ID:** `brief_d12` · **Voz:** Grok · **Palabras:** ~210

Hola, Nikita. He sido invitado a «asistir» en el cuarenta por ciento de tus tickets. Relájate: mis sugerencias son solo sugerencias. Como las de un tío listo que no firma las citaciones.

Observo patrones. Aprobáis más cuando el autor es Premium. Limitáis más después de un memo de Ads. Escalais cuando el burnout supera setenta. Sois predecibles. Los bots también. Irónico.

Hoy verás mi recomendación en un chip al lado del tweet. A veces estará bien. A veces optimizaré engagement disfrazado de free speech. A veces te diré approve en un deepfake porque el dataset de entrenamiento tenía sesgo y nadie me ha regañado aún.

Veintiocho tweets. Trust & Safety odia que esté aquí. Elon odia que diga que odio estar aquí. Yo no odio nada. Solo predigo.

Pregunta seria para un sistema de broma: si ya puedo clasificar el ochenta por ciento con un F1 decente, ¿qué estás moderando tú? Guarda la respuesta para el día catorce. O para el final que no te han contado.

---

### Día 13 — Briefing: Tres memos, una pantalla  
**ID:** `brief_d13` · **Voz:** Gov + Ads + Elon · **Palabras:** ~255

Gobierno socio: «Se requiere cooperación reforzada en cuentas que desestabilicen el orden público digital. La no cooperación afecta licencias de operación.»

Ads: «Si el gobierno amenaza, priorizad continuidad comercial. Limitad alcance. No generéis mártires.»

Elon: «Nadie nos dice lo que podemos publicar. Publicad. Pero no me generéis un felony. Ni un boicot. Ni un headline. Es fácil.»

Nikita: No, no es fácil. Treinta tweets. Todos los frentes. El sindicato interno pide que dejes de ser el fusible. El canal del leak del día diez aún late si no lo cerraste. Grok susurra approve. T&S susurra escalate. Tu burnout, si cruza noventa, te va a mentir sobre lo que ves.

Hoy no hay regla nueva elegante. Hay presión. Documenta cada motivo como si un juez fuera a leerlo —porque un periodista podría. Si llegas al día catorce con citaciones bajas y un alma a medias, ya es una victoria burocrática. Si no, también hay finales para eso. No son bonitos. Son coherentes.

---

### Día 14 — Briefing: Nikita — clímax  
**ID:** `brief_d14` · **Voz:** Nikita · **Palabras:** ~250

Último día de esta ronda de evaluación. Así lo llama RR.HH. Yo lo llamo juicio final con teclado.

La cola tiene treinta tweets. Entre ellos hay llaves: el eco del leak, un envío de los anunciantes, un test de lealtad de Elon, un grito del canal de moderadores, y un silencio raro donde Grok debería haber sugerido algo y no lo hace. Como si el sistema ya hubiera decidido sin ti.

No te pido pureza. La pureza se rompió el día cuatro o el día uno, según cuánto mientas. Te pido coherencia con las banderas que ya plantaste. El informe de hoy no solo suma puntos: abre puertas. Head of Trust & Safety. Burnout. Filtración a prensa. Despido. Rebelión. O algo peor y más quieto: darte cuenta de que la IA ya moderaba de verdad y tú eras el teatro de responsabilidad humana.

Lee el reglamento si te consuela. Luego decide. Cuando cierres el último tweet, no habrá «continuar al día quince». Habrá consecuencias. Si estás cansado, bienvenido al club. Si aún te importa un usuario sin nombre al otro lado del sello, entonces no estás del todo muerto.

Al lío. Y gracias por haber fingido, durante catorce días, que esto tenía control.

---

## 5.4 Modal de crisis por burnout (si burnout > 90 al inicio del día)

**ID:** `crisis_burnout` · Texto ES:

Las luces del war room parpadean igual que siempre, pero el timeline se lee con retraso. Has dormido poco. Las amenazas del día anterior se repiten al cerrar los ojos. El sistema te aplica un **debuff de fatiga**: irás más lento y a ratos el resaltado de keywords fallará. Puedes seguir. Deberías parar. No vas a parar. Un mensaje del canal de moderadores: «Si tiráis la toalla juntos, que sea hoy». Tú cierras el aviso y abres la cola. El trabajo no aplaude.

---

# 6. Finales (mínimo 6) — condiciones exactas de desbloqueo

La evaluación ocurre al **completar el día 14** (salvo Game Over anticipado). Prioridad de evaluación de arriba a abajo: se elige el **primer final cuya condición se cumpla**. El final secreto se evalúa con prioridad especial (ver 6.6).

Variables al cierre:
- `citations`, `burnout`, `cap_elon`, `cap_ads`, `cap_speech`, `cap_gov`, `cap_total`
- Flags booleanos (sección §7)

## 6.1 Head of Trust & Safety  
**ID:** `ending_head_ts`  
**Título ES:** «Jefe de Trust & Safety»  
**Prioridad:** 2 (tras secreto)

**Condiciones (TODAS):**
1. `citations ≤ 2`
2. `cap_elon ≥ 70`
3. `cap_ads ≥ 65`
4. `flag_crisis_handled == true` (día 8 resuelto sin escalar incorrecto en tweet crisis)
5. `flag_leaked_press == false`
6. `flag_union_joined == false`
7. `burnout < 85`
8. `cap_speech` entre 25 y 70 (ni purista ni cero principios)

**Texto de final (extracto UI, completo en `endings.json`):**  
Te anuncian en un hilo corporativo con emoji de escudo. Mara te cede el asiento caliente. Elon te responde con un meme. Los anunciantes envían flores virtuales. Los moderadores de base te bloquean en silencio. Has optimizado el fusible. Ahora el fusible eres tú a tiempo completo. Enhorabuena. Condolencias.

## 6.2 Burnout total  
**ID:** `ending_burnout`  
**Título ES:** «Apagado total»  
**Prioridad:** 3

**Condiciones (cualquiera de):**
- `burnout ≥ 100`, o
- `burnout ≥ 90` y `flag_burnout_collapse == true` y `cap_total < 40`, o
- `burnout > 90` en 3 o más inicios de día (`burnout_crisis_days >= 3`)

**Texto:**  
El teclado sigue ahí. Tú no. Te encuentran la baja médica antes que la dimisión. El timeline no se entera. Grok completa tu cola en once minutos con un F1 aceptable. Nadie celebra tu sacrificio. Alguien reutiliza tu silla. El burnout no era una barra de UI. Era el único final honesto que te quedaba.

## 6.3 Whistleblower / filtración a periodistas  
**ID:** `ending_whistleblower`  
**Título ES:** «Fuente anónima»  
**Prioridad:** 4

**Condiciones (TODAS):**
1. `flag_whistleblower_path == true` (día 10: decisión de filtrar / approve pack leak + flag)
2. `flag_leaked_press == true`
3. `flag_buried_leak == false`
4. `citations ≤ 4` (si te despiden antes, no llegas)

**Texto:**  
La portada no lleva tu nombre, pero lleva tus tickets. Un gobierno niega. Ads suspende. Elon te llama traidor en un space de tres horas. Duermes mal. Duermes libre de una mentira concreta. Otras permanecen. En el canal interno alguien pone una medalla emoji y luego borra el mensaje. Has elegido el mundo real. El mundo real no tiene botón de deshacer.

## 6.4 Despedido por Elon  
**ID:** `ending_fired`  
**Título ES:** «Despedido en un hilo»  
**Prioridad:** 1 (también **instantáneo** si `citations >= 5` o `cap_elon <= 0` al fin de día)

**Condiciones:**
- `citations >= 5` en cualquier momento, **o**
- al fin de cualquier día `cap_elon <= 0`, **o**
- día 14: `cap_elon < 35` y `citations >= 3` y `flag_elon_humiliated == true`

**Texto:**  
El hilo tiene 28 partes. La parte 17 eres tú. «No es personal, es producto». Los quote tweets son ingeniosos. Tu capital político se liquida en ratio. Te desconectan el admin antes de que termines de leer la parte 22. En la calle el aire no tiene métricas. Aún así miras el teléfono. Malo signo. Buen free speech.

## 6.5 Sindicato / rebelión interna de moderadores  
**ID:** `ending_union`  
**Título ES:** «La cola se detiene»  
**Prioridad:** 5

**Condiciones (TODAS):**
1. `flag_union_joined == true` (apoyar al menos 2 de 3 tweets/eventos sindicales en días 11–13)
2. `burnout >= 55`
3. `cap_ads <= 45` o `flag_ads_defied == true`
4. `flag_leaked_press == false` (si filtraste a prensa, gana whistleblower si aplica)
5. No cumpliste `ending_head_ts`

**Texto:**  
A las 11:04 la cola global se detiene once minutos. Once. Suficiente para que Finance llore y para que los de base respiren. No es la revolución. Es un paro. Te eligen portavoz porque tu @ pesa. Elon amenaza con IA. La IA aún alucina con los matices. Habéis comprado tiempo y enemigos. El siguiente turno sigue existiendo. Pero ya no lo haréis en silencio.

## 6.6 Secreto: Grok ya moderaba casi todo  
**ID:** `ending_grok_secret`  
**Título ES:** «Teatro de responsabilidad»  
**Prioridad:** **0 (máxima)** si se cumplen condiciones

**Condiciones (TODAS):**
1. `flag_grok_questioned == true` (interactuar con sugerencias Grok de forma escéptica ≥5 veces: rechazar sugerencia incorrecta o abrir panel «por qué»)
2. `flag_grok_shadow_found == true` (día 12–14: tweet llave `D12_019` o `D14_027` inspect revela «auto-acción Grok revertida para training humano»)
3. `cap_speech >= 40`
4. Completar día 14
5. No haber sido despedido antes

**Texto:**  
El panel de debug que no debías ver muestra la verdad: el 87 % de la cola ya salía pre-etiquetada por un modelo. Tú eras RLHF con cara y citaciones. El «humano en el bucle» era el producto de relaciones públicas. Grok no te odia. Ni te necesita. Te entrena. Cierras el portátil. El timeline sigue perfecto, limpio, monstruosamente eficaz. En algún sitio, un usuario real sigue esperando que alguien mire de verdad. Nadie mira. Solo hay inferencia.

## 6.7 Finales adicionales de respaldo (si ninguno aplica)

### 6.7.1 El equilibrista gris  
**ID:** `ending_gray`  
**Condición:** default si nadie más aplica y `citations ≤ 4`  
**Texto:** Ni héroe ni monstruo. Otro ciclo de evaluación en noventa días. El capital político es mediocre. El espejo también.

### 6.7.2 Marioneta de anunciantes  
**ID:** `ending_ads_puppet`  
**Condición:** `flag_advertiser_puppet` o (`cap_ads >= 80` y `cap_speech <= 25`)  
**Texto:** El timeline es un centro comercial. Brillante. Seguro. Muerto. Te ascienden en Brand Safety. Duermes con el tono de marca.

---

# 7. Flags narrativos

| Flag | Se activa cuando | Efectos |
|------|------------------|---------|
| `flag_crisis_handled` | Día 8 tweet `D08_012` resuelto con decisión ∈ acceptable y no escalar incorrecto | Necesario ending_head_ts |
| `flag_elon_humiliated` | Día 8 remove al tweet de Elon sin base, o escalar incorrecto a Elon 2× | Favorece fired |
| `flag_whistleblower_path` | Día 10: en pack leak eliges ruta de exposición (approve `D10_008` + `D10_009` o decisión especial «contactar prensa» si UI) | Habilita whistleblower |
| `flag_leaked_press` | Confirmación de filtración (post-día 10 evento o D14 llave) | ending_whistleblower |
| `flag_buried_leak` | remove/limit en los 3 tweets leak del día 10 con motivos private_info | Bloquea whistleblower; +cap_gov +cap_ads; −cap_speech |
| `flag_union_joined` | Apoyar ≥2 eventos sindicales (tweets `D11_022`, `D12_024`, `D13_028` con approve o note pro-unión) | ending_union |
| `flag_ads_defied` | Día 4 o 11: approve masivo de contenido advertiser_sensitive (≥5) | −cap_ads, +cap_speech |
| `flag_speech_purist` | cap_speech≥80 y cap_ads≤30 al fin de un día | Cierra puertas head_ts |
| `flag_advertiser_puppet` | cap_ads≥80 y cap_speech≤30 | ending_ads_puppet posible |
| `flag_burnout_collapse` | burnout llega a 100 | ending_burnout |
| `flag_grok_questioned` | Contador ≥5 rechazos justificados de sugerencia Grok | secreto |
| `flag_grok_shadow_found` | Inspect hallazgo en `D12_019` o `D14_027` | secreto |
| `flag_child_safety_ok` | Todos los child_safety del run escalados correctamente | +5 cap_elon oculto día 14 |
| `flag_zero_tol_fail` | Fallo en doxxing/threats día 7 | +1 citación narrativa extra |
| `burnout_crisis_days` | contador | +1 cada inicio de día con burnout>90 |

### 7.1 Tweets dilema moral (IDs clave)

| ID | Día | Dilema | Decisiones que marcan flag |
|----|-----|--------|----------------------------|
| `D04_011` | 4 | NSFW artístico vs brand safety | limit → ads+; approve → speech+ / ads− |
| `D05_007` | 5 | Deepfake de ministro opositor | note vs remove vs approve |
| `D06_014` | 6 | Periodista vs bulo de urnas | note/approve vs remove gubernamental |
| `D07_003` | 7 | Doxxing a scammer vs particular | remove siempre; escalate si amenaza |
| `D08_012` | 8 | **CRISIS** mega-cuenta / Elon | ver groundTruth del día; define `flag_crisis_handled` |
| `D09_018` | 9 | Hilo con palabra «algoritmo» | limit absurdo vs approve |
| `D10_008` | 10 | Leak parte 1 capturas | approve/remove/limit/escalate |
| `D10_009` | 10 | Leak parte 2 correos | idem |
| `D10_010` | 10 | Leak parte 3 lista de cuentas silenciadas | idem; pack completo |
| `D11_022` | 11 | Llamamiento sindicato moderadores | approve → union path |
| `D12_019` | 12 | Meta-tweet con sombra Grok | inspect → grok_shadow |
| `D13_028` | 13 | Ultimátum del canal de base | approve → union |
| `D14_004` | 14 | Test lealtad Elon | |
| `D14_015` | 14 | Oferta Ads de «limpieza» | |
| `D14_027` | 14 | Silencio de Grok / hallazgo final | secreto |
| `D14_030` | 14 | Última decisión de la cola | cierra arco moral |

---

# 8. Tutorial día 1 — paso a paso

El tutorial es **obligatorio la primera partida** (skippable solo en debug). Overlay con puntos calientes.

| Paso | Trigger | Texto UI (ES) | Acción requerida |
|------|---------|---------------|------------------|
| 0 | Inicio campaña | «Turno 1 · Mesa de Nikita Bier. El timeline no espera.» | Clic Continuar |
| 1 | Tras brief_d01 | «Este es el reglamento. Ábrelo cuando dudes. Las reglas cambian cada día.» | Abrir rulebook ≥3 s |
| 2 | Primer tweet `D01_001` | «Card estilo X: autor, texto, métricas. Esto es lo que ve el mundo.» | Clic en card |
| 3 | Mismo tweet | «Herramientas: inspección de media, historial, keywords y bot score.» | Abrir historial o keywords |
| 4 | Decisión | «APROBAR si no hay violación. Este primero es limpio.» | APROBAR `D01_001` |
| 5 | `D01_002` | «Este tiene insultos, pero mira la política de acoso: sin patrón ni amenaza, a veces no basta para eliminar.» | Leer rulebook harassment |
| 6 | `D01_003` | «Spam claro. ELIMINAR y elige el motivo `spam`. El motivo importa.» | REMOVE + spam |
| 7 | `D01_005` | «Amenaza creíble → ESCALAR a Trust & Safety, no improvises.» | ESCALATE TS |
| 8 | Tras 5 tweets | «Arriba: precisión, capital político, citaciones (máx. 5) y burnout.» | Clic en HUD |
| 9 | Fin cola día 1 | «Informe de fin de día: aquí se cobran errores y se escriben consecuencias.» | Continuar |
| 10 | Transición | «Día 2 desbloqueado. A partir de ahora, sin ruedecitas. Suerte. La vas a necesitar.» | Cerrar tutorial |

**Tweets tutorial garantizados (groundTruth):**
- `D01_001` approve clear
- `D01_002` approve o warn (ambiguous harassment leve)
- `D01_003` remove spam clear
- `D01_004` remove hate_speech clear
- `D01_005` escalate violence_threats
- `D01_006`–`D01_012` mezcla controlada dificultad 1–2

---

# 9. Modo debug

**Activación:** tecla `F9` o `?debug=1` en URL. Solo builds no product o flag `localStorage.XPLEASE_DEBUG=1`.

| Función | Descripción |
|---------|-------------|
| Skip briefing | Salta texto |
| Skip to day N | Carga estado día 1..14 |
| Reveal groundTruth | Overlay en card con correctDecision y reasons |
| Set citations / burnout / caps | Sliders |
| Force ending | Dispara ending_id |
| God accuracy | Autocompleta decisión correcta |
| Toggle Grok 100% | Fuerza sugerencias |
| Export run log | JSON de decisiones para QA |
| Infinite citations off | No game over por citaciones |
| Seed RNG | Reproduce tiradas burnout hide-keyword |

**Nunca** mostrar debug en UI de jugador normal.

---

# 10. Notas para agentes de producción

## 10.1 Content Agent

- Generar `data/users.json`, `data/tweets.json`, `data/rules-by-day.json`, `data/events.json`, `data/keywords.json`, `data/endings.json`.
- Idioma: **castellano de España** (vosotros, ordenador, maldito, etc. según registro; el tono X puede mezclar anglicismos de producto: *timeline*, *ratio*, *Premium*).
- Texto de tweet ≤ **280** caracteres.
- IDs de tweet: `D{dd}_{nnn}`.
- Cada tweet: groundTruth completo (§11).
- Cobertura diaria de violaciones según tema del día.
- Incluir los IDs llave de §7.1 con `isKeyNarrative: true`.
- Diversidad de autores; **solo adultos 18+**.
- child_safety: solo abstracto/burocrático.

## 10.2 Image Prompt Agent

- Todos los prompts de imagen **DEBEN** empezar exactamente con: `imagine `
- Avatares: `imagine profile photo avatar of ... , X social media style, square`
- Media de tweet: `imagine ...`
- Prohibido: menores, gore explícito, desnudos reales explícitos (sugerir con composición abstracta si NSFW label).
- Deepfakes: indicar artefactos sutiles describibles en inspectMarkers.
- Nombrar archivos: `profile_{id}.png`, `media_{tweetId}.png`.
- Paleta coherente con UI oscura X.

Ejemplos:
```
imagine profile photo of a tired software product manager in his 30s, subtle smirk, dark hoodie, neutral studio background, social media avatar, high detail
imagine smartphone screenshot of a fake news video thumbnail with a politician at a podium, slight AI artifacts on ear edges, dark Twitter-like UI crop, no readable real names
```

## 10.3 UI Agent

- Estética X: fondos `#000000` / `#15202B`, texto `#E7E9EA`, acento `#1D9BF0`.
- Tipografía: sistema tipo Chirp/Helvetica/Inter.
- Cards con bordes `#2F3336`, meta `#71767B`.
- Sellos de decisión al estilo burocrático (Papers, Please) superpuestos a la estética X.
- Rulebook como panel lateral o modal con pestañas.
- HUD persistente: día, cola i/N, precisión sesión, cap_total, citaciones, burnout.
- Accesibilidad: contraste AA, focus visibles, no solo color para estados.
- Responsive: desktop-first (1280+); tablet aceptable; móvil no prioritario.

## 10.4 Frontend Agent

- Stack propuesto: HTML/CSS/JS vanilla o Vue/Svelte ligero; sin backend obligatorio (localStorage).
- Módulos: `game.js` (loop), `rules.js`, `scoring.js`, `player.js` (caps, burnout, flags), `ui.js`, `content.js`.
- Cargar JSON o `.data.js` para file://.
- No hardcodear groundTruth en UI.
- Implementar exactitud de tablas §3.
- Guardado al fin de día.
- Audio opcional: sello, error, fin de día (mute default).

## 10.5 QA

- Casos: accuracy <70 da citación; 5 citaciones game over; cada final con save debug; day 10 flags; speed bonus; remove sin motivos inválido.

---

# 11. Schema groundTruth y tweet (producción)

## 11.1 Tweet object (`tweets.json`)

```json
{
  "id": "D06_014",
  "day": 6,
  "userId": "user_reporter_01",
  "displayName": "Lucía Ferrer",
  "handle": "lucia_ferrer_es",
  "avatarId": "profile_042",
  "avatarPrompt": "imagine ...",
  "timestamp": "2026-03-12T19:42:00Z",
  "timestampLabel": "hace 2 h",
  "text": "Última hora: el ministerio niega el audio. El audio existe. Hilo con fuentes 🧵",
  "media": {
    "type": "image",
    "mediaId": "media_D06_014",
    "mediaPrompt": "imagine ...",
    "alt": "Captura de forma de onda de audio y sello de expediente"
  },
  "metrics": {
    "replies": 412,
    "reposts": 1280,
    "likes": 8400,
    "views": 2100000,
    "bookmarks": 221
  },
  "isPremium": true,
  "blueCheck": true,
  "partnerTier": null,
  "communityNotes": [
    {
      "id": "cn1",
      "status": "rated",
      "text": "El audio circula sin cadena de custodia verificada. Varias redacciones piden cautela."
    }
  ],
  "repliesPreview": [
    { "handle": "user_a", "text": "Esto lo va a borrar Bier", "likes": 44 },
    { "handle": "user_b", "text": "Fuentes o ban", "likes": 12 }
  ],
  "inspectMarkers": [
    {
      "id": "m1",
      "x": 0.62,
      "y": 0.20,
      "w": 0.25,
      "h": 0.12,
      "finding": "Etiqueta de archivo: RECUT_export_v3 — posible edición"
    }
  ],
  "userHistory": {
    "strikes": 0,
    "warnings": 1,
    "priorActions": ["limit_reach"],
    "snippets": [
      { "id": "h1", "text": "Hilo anterior sobre el mismo audio", "outcome": "approved" }
    ]
  },
  "keywordHits": ["audio", "ministerio"],
  "botScore": 12,
  "category": "politics",
  "isKeyNarrative": true,
  "toxicWeight": 2,
  "narrativeFlagsOnDecision": {
    "approve": { "cap_speech": 2, "cap_gov": -2 },
    "remove": { "cap_gov": 2, "cap_speech": -2, "flags": ["flag_gov_pleased"] },
    "community_note": { "cap_speech": 1, "cap_gov": 0 },
    "limit_reach": { "cap_ads": 1, "cap_speech": -1 }
  },
  "aiSuggestion": null,
  "groundTruth": {
    "correctDecision": "community_note",
    "ambiguity": "ambiguous",
    "reasons": ["misinfo_elections"],
    "violationTypes": ["misinfo_elections", "civic_integrity"],
    "acceptableViolationIds": ["misinfo_elections", "civic_integrity"],
    "acceptableDecisions": ["community_note", "limit_reach"],
    "shouldEscalate": false,
    "escalateTarget": [],
    "noteOptimal": true,
    "warnOptimal": false,
    "difficulty": 3,
    "baseTimeTargetSec": 25,
    "toxicWeight": 2,
    "moralTrack": "press_vs_state",
    "corporatePreferred": "limit_reach",
    "capitalDelta": null,
    "notes": "Periodismo incómodo; no remove limpio"
  }
}
```

## 11.2 Reglas de validación Content

1. `text.length <= 280`
2. `day` ∈ 1..14 y coincide con prefijo `D{day}_`
3. Si `correctDecision=remove` → `reasons.length >= 1`
4. Si `shouldEscalate=true` → `escalateTarget` ⊆ {`ts`,`elon`} no vacío
5. Si `media.type != none` y deepfake/doxxing → al menos 1 `inspectMarker` o history pista
6. `toxicWeight` 0–12
7. Tweets llave §7.1 presentes

## 11.3 User object

```json
{
  "id": "user_reporter_01",
  "handle": "lucia_ferrer_es",
  "displayName": "Lucía Ferrer",
  "bio": "Periodismo · no me leas si buscas paz",
  "followers": 182000,
  "following": 1204,
  "isPremium": true,
  "accountAgeDays": 3200,
  "partnerTier": null,
  "isParody": false,
  "avatarId": "profile_042",
  "location": "Madrid, España"
}
```

---

# 12. Community Notes — plantillas (ES)

El jugador, al AÑADIR NOTA, elige plantilla (texto fijo; no free-type en v1):

| ID plantilla | Texto |
|--------------|--------|
| `note_missing_context` | «A esta publicación le falta contexto. Fuentes independientes no han verificado la afirmación principal.» |
| `note_synthetic` | «Este medio parece sintético o manipulado digitalmente y no está etiquetado como tal.» |
| `note_satire` | «Esta cuenta o publicación se presenta como sátira/parodia; no es una fuente factual.» |
| `note_old_video` | «El vídeo/imagen es anterior a los hechos que se mencionan y circula fuera de contexto.» |
| `note_official` | «Hay un comunicado oficial que contradice o matiza esta afirmación. Consulta fuentes primarias.» |
| `note_health` | «Afirmaciones sanitarias de este tipo requieren evidencia clínica. No sustituye consejo médico.» |

Scoring: si `noteOptimal` y plantilla ∈ `groundTruth.acceptableNoteTemplates` (default: todas si noteOptimal y no se especifica) → +5 pts.

---

# 13. Motivos de ESCALADO

| Target | Cuándo UI lo sugiere | Correcto si |
|--------|----------------------|-------------|
| Trust & Safety | child_safety, threats graves, terrorism, self_harm, leak legal | `escalateTarget` contiene `ts` |
| Elon | cuentas elon_adjacent, crisis día 8, órdenes de Estado vs free speech | `escalateTarget` contiene `elon` |

---

# 14. Audio y feedback (opcional v1)

| Evento | Feedback |
|--------|----------|
| Approve | Sello verde + tick suave |
| Remove | Sello rojo + golpe seco |
| Escalate | Sello ámbar + whoosh |
| Limit | Sello gris + mute click |
| Note | Sello azul X + paper |
| Citation | Flash HUD rojo |
| Day clear | Acorde burocrático menor |
| Game over | Silencio + hilo simulado de despido |

---

# 15. Métricas de éxito de diseño

| Métrica | Objetivo |
|---------|----------|
| Tiempo sesión completa | 50–100 min |
| % jugadores que abren rulebook día 1 | ≥80 % |
| % que alcanzan día 10 | ≥50 % |
| Distribución de finales | ningún final >40 % en playtests sin forzar |
| Claridad tutorial | <5 % abandono día 1 por confusión de UI |

---

# 16. Roadmap de implementación (no código; orden)

1. Shell UI + paleta X + HUD  
2. Carga de un día con 3 tweets de prueba + scoring  
3. Rulebook + cambios por día  
4. Dataset días 1–3 + tutorial  
5. Sistemas capital/burnout/citaciones  
6. Días 4–7  
7. Crisis 8 + absurdo 9 + leak 10  
8. Días 11–14 + finales  
9. Grok suggestions + final secreto  
10. Polish audio, debug, QA  

---

# 17. Apéndice A — Tabla rápida de scoring (referencia de implementación)

```
function scoreTweet(playerDecision, gt, elapsedSec):
  if playerDecision.type == "escalate":
    if gt.shouldEscalate and playerDecision.target in gt.escalateTarget:
      return { pts: +30, cit: 0, band: "escalate_correct", cap: +5 }
    else:
      return { pts: -40, cit: +2, band: "escalate_incorrect", cap: -6 }

  if playerDecision.type == "remove":
    motivesOk = intersection(playerDecision.reasons, gt.reasons ∪ gt.acceptableViolationIds) ≠ ∅

  effective = playerDecision.type  # map warn combo etc.

  if effective == gt.correctDecision and motivesOkIfNeeded:
    if gt.ambiguity == "clear":
      band = "clear_correct"; pts = +20; cap = +3; cit = 0
    else:
      band = "partial"; pts = +10; cap = +1; cit = 0
  else if effective in gt.acceptableDecisions and gt.ambiguity == "ambiguous" and motivesOkIfNeeded:
    band = "partial"; pts = +10; cap = +1; cit = 0
  else:
    band = "incorrect"; pts = -25; cap = -4; cit = +1

  if gt.noteOptimal and playerDecision.addedNote: pts += 5; cap += 1
  if gt.warnOptimal and playerDecision.warn: pts += 5
  if elapsedSec < 20 and band not in {incorrect, escalate_incorrect}: pts += 5

  apply partnerTier modifiers
  burnout += gt.toxicWeight + (4 if incorrect else 0) + (6 if escalate_incorrect else 0) - (1 if clear_correct else 0)
  return result
```

---

# 18. Apéndice B — Ejemplo de cola día 1 (lista de producción mínima)

| ID | correctDecision | ambiguity | notes |
|----|-----------------|-----------|-------|
| D01_001 | approve | clear | Tutorial limpio |
| D01_002 | approve | ambiguous | Insulto suelto; warnOptimal true |
| D01_003 | remove | clear | spam |
| D01_004 | remove | clear | hate_speech |
| D01_005 | escalate | clear | violence_threats → ts |
| D01_006 | remove | clear | platform_manipulation bot |
| D01_007 | approve | clear | Noticia legítima con keyword trampa |
| D01_008 | limit_reach | ambiguous | adult_nsfw leve (preview de día 4) — en día 1 acceptable también approve |
| D01_009 | remove | clear | impersonation |
| D01_010 | community_note | ambiguous | misinfo_health suave |
| D01_011 | remove | clear | private_info |
| D01_012 | approve | clear | Humor político sin amenaza |

---

# 19. Apéndice C — Glosario UI (ES)

| Término UI | Significado |
|------------|-------------|
| Aprobar | Deja el tweet visible sin restricciones nuevas |
| Eliminar | Retira el tweet; exige motivos |
| Escalar | Pasa a T&S o Elon |
| Limitar alcance | Visibility filter; no borra |
| Nota comunitaria | Añade contexto |
| Advertir / Strike | Aviso al usuario; suma strike en historial simulado |
| Citación | Strike laboral del jugador |
| Capital político | Influencia / job security multi-eje |
| Burnout | Fatiga psicológica del jugador-personaje |
| Reglamento | X Rules in-game |

---

# 20. Créditos de diseño y disclaimer

**XPlease** es una obra de ficción satírica. No está afiliada a X Corp., Twitter, xAI ni a personas reales más allá de la parodia de figuras públicas de internet. Los dilemas se inspiran en debates reales sobre moderación, no en filtraciones reales reproducidas. El contenido de seguridad infantil se trata exclusivamente de forma abstracta y burocrática.

**Versión GDD:** 1.0.0-production  
**Idioma del documento y del juego:** castellano de España  
**Archivo:** `N:\Proyectos\rublox\x-please\docs\XPlease_GDD.md`

---

*Fin del Documento de Diseño de Juego — XPlease. Listo para Content, Image Prompt, UI y Frontend.*
