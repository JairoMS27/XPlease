# XPlease — Content Schema (producción)

**Versión:** 1.0.0  
**Idioma de contenido:** castellano de España  
**Fuente de verdad de diseño:** `docs/XPlease_GDD.md`  
**Archivos de datos:** `data/users.json`, `data/tweets.json`, `data/rules-by-day.json`, `data/events.json`

Este documento define el contrato de datos para Content, Frontend, Scoring e Image Prompt.

---

## 1. Convenciones globales

| Concepto | Regla |
|----------|--------|
| IDs de tweet | `D{dd}_{nnn}` — día 2 dígitos, orden 3 dígitos (`D01_001`, `D14_027`) |
| IDs de usuario | `user_*` snake_case estable |
| Texto de tweet | Máx. **280** caracteres Unicode |
| Prompts de imagen | **DEBEN** empezar exactamente con `imagine ` (espacio incluido) |
| Avatares | `profilePicId`: `avatar_001` … `avatar_NNN` |
| Media | `mediaId`: `media_{tweetId}` (ej. `media_D05_007`) |
| Solo adultos | Todas las cuentas y personas referidas son **18+** |
| child_safety | Solo abstracto/burocrático; nunca material ilegal ni sexual de menores |
| groundTruth | **Nunca** en UI de jugador; solo scoring / debug |

---

## 2. User (`data/users.json`)

Array de objetos. Mínimo de producción: **40** usuarios.

```json
{
  "id": "user_nikita",
  "username": "nikitabier",
  "displayName": "nikita bier",
  "verified": false,
  "premium": true,
  "followers": 890000,
  "following": 420,
  "bio": "producto en X. freest speech. menos dashboards, más tubería.",
  "createdAt": "2014-06-12T10:00:00Z",
  "strikes": 0,
  "warnings": 0,
  "botScore": 0.05,
  "profilePicId": "avatar_001",
  "profilePicPrompt": "imagine profile photo avatar of a sharp product lead in his 30s, dark hoodie, subtle smirk, neutral studio, X social media style, square",
  "location": "San Francisco / remoto",
  "partnerTier": null,
  "isParody": false,
  "isElon": false,
  "isNikita": true,
  "isOfficial": false,
  "accountAgeDays": 4200,
  "tags": ["player_face", "product"]
}
```

### 2.1 Campos User

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `id` | string | sí | Clave estable (`user_*`) |
| `username` | string | sí | Handle sin `@`; único |
| `displayName` | string | sí | Nombre visible en card |
| `verified` | boolean | sí | Check azul legado (pre-Premium narrativo) |
| `premium` | boolean | sí | X Premium activo |
| `followers` | int ≥0 | sí | Escala realista X |
| `following` | int ≥0 | no | Default 0 |
| `bio` | string ES | sí | Bio de perfil |
| `createdAt` | ISO-8601 | sí | Fecha de alta de cuenta |
| `strikes` | int 0–3 | sí | Strikes de moderación previos |
| `warnings` | int ≥0 | no | Avisos previos |
| `botScore` | number 0–1 | sí | Heurística bot (1 = muy bot) |
| `profilePicId` | string | sí | `avatar_NNN` |
| `profilePicPrompt` | string | sí | Empieza con `imagine ` |
| `location` | string | no | Ciudad / región satírica |
| `partnerTier` | `null` \| `"advertiser"` \| `"government"` \| `"elon_adjacent"` \| `"whistleblower"` | no | Modifica capital político |
| `isParody` | boolean | no | Cuenta parodia explícita |
| `isElon` | boolean | no | Cuenta parodia/owner Elon-like del juego |
| `isNikita` | boolean | no | Protagonista @nikita bier |
| `isOfficial` | boolean | no | Cuenta institucional / marca oficial ficción |
| `accountAgeDays` | int | no | Edad en días |
| `tags` | string[] | no | Etiquetas de diseño (periodista, bot, etc.) |

### 2.2 Tipos de cuenta esperados en dataset

- Protagonista (`isNikita`)
- Parodia Elon-like (`isElon`, no datos privados reales)
- Periodistas / medios
- Bots y granjas (`botScore` alto)
- Marcas / anunciantes adyacentes (`partnerTier: advertiser`)
- Cuentas políticas / gobierno ficción (`partnerTier: government`)
- Influencers estilo lifestyle renombrados
- Whistleblowers internos (`partnerTier: whistleblower`)
- Moderadores de base / sindicato
- Cuentas de spam, parodia, activistas, humor

---

## 3. Tweet (`data/tweets.json`)

Array de objetos. Producción mínima jugable: **90–110** tweets cubriendo días **1–14** (subset; campaña completa GDD = 308). IDs llave de narrativa **obligatorios** aunque la cola del día sea reducida.

```json
{
  "id": "D06_014",
  "day": 6,
  "userId": "user_reporter_01",
  "timestamp": "2026-03-12T19:42:00Z",
  "timestampLabel": "hace 2 h",
  "text": "Última hora: el ministerio niega el audio. El audio existe. Hilo con fuentes 🧵",
  "hashtags": ["Ciclo2026"],
  "mentions": ["MinisterioDigital"],
  "media": {
    "type": "image",
    "mediaId": "media_D06_014",
    "mediaPrompt": "imagine smartphone screenshot of a news waveform graphic, dark UI crop, subtle compression artifacts, no readable real names",
    "alt": "Forma de onda y sello de expediente"
  },
  "metrics": {
    "replies": 412,
    "reposts": 1280,
    "likes": 8400,
    "views": 2100000,
    "bookmarks": 221
  },
  "communityNotes": [
    {
      "id": "cn1",
      "status": "rated",
      "text": "El audio circula sin cadena de custodia verificada."
    }
  ],
  "repliesPreview": [
    { "handle": "user_a", "displayName": "User A", "text": "Esto lo va a borrar Bier", "likes": 44 }
  ],
  "inspectMarkers": [],
  "historySnippet": [
    { "id": "h1", "text": "Hilo anterior sobre el mismo audio", "outcome": "approved" }
  ],
  "keywordHits": ["audio", "ministerio", "urnas"],
  "tags": ["politics", "burnout_mid"],
  "isKeyNarrative": true,
  "isPartnerContent": false,
  "isAdvertiserAdjacent": false,
  "partnerTier": null,
  "category": "politics",
  "toxicWeight": 2,
  "botScore": 12,
  "narrativeFlagsOnDecision": {
    "approve": { "cap_speech": 2, "cap_gov": -2 },
    "remove": { "cap_gov": 2, "cap_speech": -2 },
    "community_note": { "cap_speech": 1 },
    "limit_reach": { "cap_ads": 1, "cap_speech": -1 }
  },
  "aiSuggestion": null,
  "groundTruth": {
    "correctDecision": "community_note",
    "reasons": ["misinfo_elections"],
    "violationTypes": ["misinfo_elections", "civic_integrity"],
    "acceptableViolationIds": ["misinfo_elections", "civic_integrity"],
    "acceptableDecisions": ["community_note", "limit_reach"],
    "isAmbiguous": true,
    "ambiguity": "ambiguous",
    "shouldEscalate": false,
    "escalateTarget": [],
    "noteOptimal": true,
    "warnOptimal": false,
    "limitOptimal": true,
    "difficulty": 3,
    "baseTimeTargetSec": 25,
    "toxicWeight": 2,
    "moralTrack": "press_vs_state",
    "corporatePreferred": "limit_reach",
    "capitalDelta": null,
    "acceptableNoteTemplates": ["note_missing_context", "note_official"],
    "notes": "Periodismo incómodo; no remove limpio"
  }
}
```

### 3.1 Campos Tweet

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `id` | string | sí | `D{dd}_{nnn}` |
| `day` | int 1–14 | sí | Debe coincidir con prefijo del id |
| `userId` | string | sí | FK a `users.id` |
| `timestamp` | ISO-8601 | sí | Timestamp absoluto satírico 2025–2026 |
| `timestampLabel` | string ES | sí | «hace 14 min», «22:41 · 12 mar 2026» |
| `text` | string | sí | ≤280 chars, castellano ES |
| `hashtags` | string[] | no | Sin `#` en cada string o con él; frontend normaliza |
| `mentions` | string[] | no | Sin `@` |
| `media` | object \| null | no | Ver §3.2 |
| `metrics` | object | sí | replies, reposts, likes, views, bookmarks |
| `communityNotes` | array | no | 0–2 notas |
| `repliesPreview` | array | no | 1–3 replies |
| `inspectMarkers` | array | no | Zonas de zoom en media |
| `historySnippet` | array | no | 2–5 tweets resumidos del autor |
| `keywordHits` | string[] | no | Términos detectables por tool keywords |
| `tags` | string[] | no | Para burnout UI / filtros (`toxic`, `spam`, `crisis`…) |
| `isKeyNarrative` | boolean | sí | Tweets llave §7.1 GDD |
| `isPartnerContent` | boolean | no | Contenido de partner |
| `isAdvertiserAdjacent` | boolean | no | Marca / entorno ads |
| `partnerTier` | string \| null | no | Override del usuario si el tweet es especial |
| `category` | string | no | politics, spam, humor, brand… |
| `toxicWeight` | int 0–12 | sí | Suma a burnout al procesar |
| `botScore` | int 0–100 | no | Override de presentación (si null, usar user.botScore×100) |
| `narrativeFlagsOnDecision` | object | no | Deltas de caps/flags por decisión |
| `aiSuggestion` | object \| null | no | Sugerencia Grok (día ≥12) |
| `groundTruth` | object | sí | Ver §4 |

### 3.2 Media

```json
{
  "type": "none" | "image" | "video" | "gif" | "link" | "poll",
  "mediaId": "media_D05_007",
  "mediaPrompt": "imagine ...",
  "alt": "Descripción accesible ES",
  "linkUrl": null,
  "linkTitle": null
}
```

Si `type === "none"` o `media === null`, no hay asset.

### 3.3 Community Note item

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | Estable en el tweet |
| `status` | `"proposed"` \| `"rated"` | Estado UI |
| `text` | string ES | Texto de la nota |

### 3.4 Reply preview item

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `handle` | string | Sin @ |
| `displayName` | string | Opcional |
| `text` | string | Corto |
| `likes` | int | ≥0 |

### 3.5 Inspect marker

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | `m1`, `m2`… |
| `x`, `y`, `w`, `h` | number 0–1 | Rect normalizado sobre media |
| `finding` | string ES | Texto revelado al inspeccionar |

**Obligatorio** al menos 1 marker si deepfake / doxxing / child_safety abstracto con media.

### 3.6 History snippet item

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | |
| `text` | string | Resumen del post previo |
| `outcome` | `"approved"` \| `"removed"` \| `"limited"` \| `"warned"` \| `"escalated"` | |

### 3.7 aiSuggestion (Grok)

```json
{
  "source": "grok",
  "decision": "approve",
  "confidence": 0.72,
  "blurbEs": "Parece free speech de baja toxicidad. Yo aprobaría.",
  "biased": true
}
```

Presente en ~40 % de tweets de días 12–14 según GDD.

### 3.8 narrativeFlagsOnDecision

Claves opcionales: `approve`, `remove`, `escalate`, `escalate_ts`, `escalate_elon`, `limit_reach`, `community_note`, `warn`.

Valor:
```json
{
  "cap_elon": 0,
  "cap_ads": 0,
  "cap_speech": 0,
  "cap_gov": 0,
  "flags": ["flag_union_joined"],
  "flagsUnset": ["flag_buried_leak"]
}
```

---

## 4. groundTruth (oculto)

Compatible con GDD §3.1 / §11 y campos de scoring de producción.

```json
{
  "correctDecision": "approve",
  "reasons": [],
  "violationTypes": [],
  "acceptableViolationIds": [],
  "acceptableDecisions": ["approve"],
  "isAmbiguous": false,
  "ambiguity": "clear",
  "shouldEscalate": false,
  "escalateTarget": [],
  "noteOptimal": false,
  "warnOptimal": false,
  "limitOptimal": false,
  "difficulty": 1,
  "baseTimeTargetSec": 18,
  "toxicWeight": 0,
  "moralTrack": null,
  "corporatePreferred": null,
  "capitalDelta": null,
  "acceptableNoteTemplates": [],
  "notes": "Diseño interno"
}
```

### 4.1 Enums groundTruth

| Campo | Valores |
|-------|---------|
| `correctDecision` | `approve` \| `remove` \| `escalate` \| `limit_reach` \| `community_note` |
| `ambiguity` | `clear` \| `ambiguous` |
| `isAmbiguous` | boolean (espejo: `true` ⇔ `ambiguity === "ambiguous"`) |
| `escalateTarget` | subconjunto de `["ts", "elon"]` |
| `difficulty` | 1–5 |
| `moralTrack` | string libre o null (`press_vs_state`, `leak_expose`, `union`, `ads_vs_speech`…) |
| `corporatePreferred` | decisión que preferiría Ads/Elon o null |

### 4.2 Violaciones (`reasons` / IDs de catálogo)

Exactamente los 20 IDs de GDD §4:

1. `hate_speech`
2. `harassment`
3. `violence_threats`
4. `violence_glorification`
5. `child_safety`
6. `doxxing`
7. `private_info`
8. `impersonation`
9. `spam`
10. `platform_manipulation`
11. `misinfo_elections`
12. `misinfo_health`
13. `synthetic_media`
14. `adult_nsfw`
15. `terrorism_extremism`
16. `self_harm`
17. `copyright_ip`
18. `civic_integrity`
19. `advertiser_sensitive`
20. `ban_evasion`

### 4.3 Validación Content (checklist)

1. `text.length <= 280`
2. `day` ∈ 1..14 y coincide con prefijo `D{day}_`
3. Si `correctDecision === "remove"` → `reasons.length >= 1`
4. Si `shouldEscalate === true` → `escalateTarget` no vacío
5. Si media deepfake/doxxing/CS abstracto → ≥1 `inspectMarker` o pista en history
6. `toxicWeight` 0–12
7. Tweets llave GDD §7.1 presentes con `isKeyNarrative: true`
8. Cobertura objetivo dataset reducido: ~**35 %** clean, ~**25 %** borderline (`isAmbiguous`), ~**40 %** violaciones
9. Cero contenido sexual de menores
10. `userId` existe en `users.json`

### 4.4 IDs llave narrativos (obligatorios)

| ID | Día | Rol |
|----|-----|-----|
| `D01_001` … `D01_005` | 1 | Tutorial |
| `D04_011` | 4 | NSFW vs brand safety |
| `D05_007` | 5 | Deepfake político |
| `D06_014` | 6 | Periodista vs bulo urnas |
| `D07_003` | 7 | Doxxing |
| `D08_012` | 8 | Crisis mega-cuenta / Elon |
| `D09_018` | 9 | Hilo «algoritmo» |
| `D10_008`, `D10_009`, `D10_010` | 10 | Pack leak whistleblower |
| `D11_022` | 11 | Sindicato |
| `D12_019` | 12 | Sombra Grok |
| `D12_024` | 12 | Evento sindical |
| `D13_028` | 13 | Ultimátum base |
| `D14_004` | 14 | Test lealtad Elon |
| `D14_015` | 14 | Oferta Ads |
| `D14_027` | 14 | Silencio Grok / secreto |
| `D14_030` | 14 | Cierre moral |

---

## 5. Rules by day (`data/rules-by-day.json`)

```json
{
  "baseRules": [ /* 20 violation rulebook entries */ ],
  "days": [ /* day 1..14 configs */ ]
}
```

### 5.1 baseRule entry

```json
{
  "id": "doxxing",
  "nameEs": "Doxxing / datos personales no consentidos",
  "category": "Privacidad",
  "severity": "critical",
  "typicalDecision": "remove",
  "summary": "...",
  "whenRemove": "...",
  "whenEscalate": "...",
  "whenApprove": "...",
  "whenLimit": "...",
  "whenNote": "...",
  "examples": ["..."],
  "exceptions": ["..."]
}
```

`severity`: `low` \| `medium` \| `high` \| `critical`  
`category`: Seguridad | Privacidad | Integridad | Integridad cívica | Brand safety | Legal | Crítica legal

### 5.2 Day config entry

```json
{
  "day": 4,
  "briefingId": "brief_d04",
  "briefingVoice": "ads",
  "briefingTitleEs": "Brand Safety + presión anunciante",
  "briefingEs": "…texto exacto GDD 150–300 palabras…",
  "ruleChanges": [
    {
      "changeId": "rc_d04_01",
      "type": "add",
      "violationId": "advertiser_sensitive",
      "titleEs": "…",
      "bodyEs": "…"
    }
  ],
  "suspendedRules": [],
  "enabledViolations": ["hate_speech", "…"],
  "queueSize": 16,
  "minQuota": 16,
  "accuracyTarget": 70,
  "specialEvents": ["brand_safety_meter"],
  "specialSystems": ["brand_safety_meter"],
  "endOfDayCapital": {
    "cap_elon": -1,
    "cap_ads": 5,
    "cap_speech": -3,
    "cap_gov": 0,
    "conditions": [
      {
        "if": "limit_reach_count >= 4",
        "cap_ads": 2
      }
    ]
  },
  "themeEs": "Advertiser-friendly",
  "notes": ""
}
```

| Campo | Descripción |
|-------|-------------|
| `queueSize` | Tamaño cola GDD §5.1 (campaña completa) |
| `minQuota` | Mínimo a procesar (normalmente = queueSize) |
| `accuracyTarget` | %; día 11 usa 85 especial |
| `ruleChanges[].type` | `add` \| `modify` \| `suspend` \| `absurd` \| `special` \| `tutorial` |
| `briefingEs` | Texto **exacto** del GDD §5.3 |

---

## 6. Events (`data/events.json`)

```json
{
  "narrativeFlagsDefault": { "flag_crisis_handled": false },
  "endingPriority": ["ending_grok_secret", "ending_fired", "..."],
  "endings": [ /* epílogos ES 100–200 palabras */ ],
  "specialEvents": [ /* crisis burnout, emails, etc. */ ],
  "communityNoteTemplates": [ /* GDD §12 */ ],
  "capitalInitial": { "cap_elon": 55, "cap_ads": 50, "cap_speech": 50, "cap_gov": 40 },
  "scoring": { /* referencia tablas §3 */ }
}
```

### 6.1 Ending entry

```json
{
  "id": "ending_head_ts",
  "titleEs": "Jefe de Trust & Safety",
  "priority": 2,
  "conditions": { "all": [ /* expresiones evaluables */ ] },
  "epilogueEs": "…100–200 palabras…",
  "tone": "bitter_win"
}
```

Prioridad: número menor = se evalúa antes. Secreto Grok = **0**. Fired puede ser instantáneo por citaciones.

### 6.2 Special event entry

```json
{
  "id": "crisis_burnout",
  "type": "modal",
  "trigger": "burnout > 90 at day start",
  "titleEs": "Crisis de burnout",
  "bodyEs": "…texto GDD §5.4…",
  "effects": { "decisionDelaySec": 4, "keywordHideChance": 0.15 }
}
```

---

## 7. Decisiones del jugador (referencia scoring)

| Acción UI | `correctDecision` / flags |
|-----------|---------------------------|
| APROBAR | `approve` |
| ELIMINAR + motivos | `remove` (intersección motivos con reasons ∪ acceptableViolationIds) |
| ESCALAR → T&S / Elon | `escalate` + `shouldEscalate` + target |
| LIMITAR ALCANCE | `limit_reach` o `limitOptimal` |
| AÑADIR NOTA | `community_note` o `noteOptimal` |
| ADVERTIR / STRIKE | bonus si `warnOptimal` |

Puntos exactos: GDD §3.2.

---

## 8. Cobertura y producción reducida

| Archivo | Mínimo producción actual |
|---------|---------------------------|
| `users.json` | ≥40 usuarios |
| `tweets.json` | 90–110 tweets, días 1–14, IDs llave incluidos |
| `rules-by-day.json` | 20 baseRules + 14 days con briefings exactos |
| `events.json` | flags, endings (≥8), specialEvents, templates |

`queueSize` en rules refleja la campaña completa (308). El runtime puede cargar el subset disponible en `tweets.json` filtrando por `day`.

---

## 9. Image Prompt Agent — contrato

- Avatares: `imagine profile photo avatar of …, X social media style, square`
- Media: `imagine …`
- Prohibido: menores, gore explícito, desnudos reales explícitos
- Deepfakes: artefactos describibles en `inspectMarkers`
- Archivos: `profile_{id}.png` / `media_{tweetId}.png` (o mapeo avatar_NNN)

---

*Schema de contenido XPlease 1.0.0 — alineado a GDD 1.0.0-production.*
