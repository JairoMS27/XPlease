# Guía de prompts de imagen — XPlease

Documento para generar y colocar los assets visuales del juego a partir de  
`data/image-prompts.json`.

---

## 1. Objetivo

XPlease necesita:

| Tipo | Cantidad en JSON | Uso en juego | Carpeta de destino | Nombre de archivo |
|------|------------------|--------------|--------------------|-------------------|
| **Avatares** | 50 (`avatar_001` … `avatar_050`) | Foto de perfil circular en la card del tweet | `assets/profiles/` | `avatar_001.jpg` … `avatar_050.jpg` |
| **Media de tweet** | 100 (`media_001` … `media_100`) | Imagen adjunta / miniatura / captura | `assets/media/` | `media_001.jpg` … `media_100.jpg` |

El frontend resolverá rutas del estilo:

```text
assets/profiles/avatar_042.jpg
assets/media/media_014.jpg
```

Mantén el **mismo `id`** del JSON en el nombre del archivo (sin cambiar numeración).

---

## 2. Fuente de verdad

Archivo: [`../data/image-prompts.json`](../data/image-prompts.json)

Cada entrada incluye:

| Campo | Avatares | Media |
|-------|----------|-------|
| `id` | sí | sí |
| `shortDescriptionEs` | sí | sí |
| `prompt` | sí (empieza por `imagine `) | sí (empieza por `imagine `) |
| `negativePrompt` | sí | — (usar negativo genérico de la §5) |
| `aspectRatio` | `"1:1"` | implícito en `--ar` del prompt |
| `seed` | sí | sí |
| `colorHint` | sí (placeholder UI) | sí |
| `category` | — | sí |

**Regla GDD (§10.2):** todos los prompts **deben** empezar exactamente con:

```text
imagine 
```

(con espacio tras `imagine`).

---

## 3. Herramientas de generación recomendadas

### 3.1 Grok Imagine (xAI)

1. Copia el campo `prompt` completo (incluye `imagine ` y `--ar …`).
2. Si la UI no acepta flags `--ar` / seeds al final, quítalos del texto y configura el aspect ratio en la interfaz:
   - Avatares → **1:1**
   - Media → **16:9**, **4:5** o **1:1** según el prompt
3. Genera, elige la mejor variante y exporta **JPG** (o PNG y convierte).
4. Renombra al `id` correspondiente.

Grok Imagine suele ir bien con el prefijo `imagine `; no lo elimines salvo que la herramienta lo duplique.

### 3.2 Midjourney

1. Pega el prompt **sin** la palabra inicial `imagine ` si usas el bot de Discord (Midjourney ya asume “imagine”).  
   - Alternativa: deja el texto completo; si el bot se confunde, quita solo `imagine `.
2. Respeta el flag `--ar 1:1` / `--ar 16:9` / `--ar 4:5` del prompt.
3. Añade seed si quieres reproducibilidad:

```text
--seed 10042
```

4. Añade negativos con:

```text
--no child, minor, teen, underage, gore, nsfw, watermark
```

5. Upscale → exporta → guarda como `avatar_XXX.jpg` o `media_XXX.jpg`.

### 3.3 Flux (Fal, Replicate, ComfyUI, etc.)

1. **Prompt positivo:** puedes dejar `imagine ` o quitarlo; Flux no lo requiere. El resto de la descripción se mantiene.
2. **Aspect ratio / size:**
   - `1:1` → p. ej. 1024×1024
   - `16:9` → p. ej. 1280×720 o 1344×768
   - `4:5` → p. ej. 896×1120 o 1024×1280
3. **Seed:** usa el `seed` del JSON.
4. **Negative prompt:** `negativePrompt` del avatar, o el genérico de la §5 para media.
5. Guidance / steps: valores medios (p. ej. guidance 3–7 en Flux, según backend).

### 3.4 Otras (SDXL, DALL·E, etc.)

Mismo criterio: descripción fotorealista, aspect ratio correcto, negativos de seguridad, nombre de archivo = `id`.

---

## 4. Flujo de trabajo sugerido

```text
1. Abrir data/image-prompts.json
2. Elegir un lote (p. ej. avatar_001–010)
3. Generar en Grok Imagine / Midjourney / Flux
4. Revisar seguridad (§5) y legibilidad a tamaño UI
5. Exportar JPG calidad alta (avatares ≥ 512px; media ≥ 1280px lado largo)
6. Guardar en:
     assets/profiles/avatar_00N.jpg
     assets/media/media_00N.jpg
7. (Opcional) Crear versión WebP paralela más adelante
8. Marcar el id como hecho en una checklist interna
```

### Checklist rápida por imagen

- [ ] Empieza la generación desde el prompt del JSON (o equivalente sin `imagine ` en Midjourney)
- [ ] Aspect ratio correcto
- [ ] Solo adultos 18+ (avatares y personas en media)
- [ ] Sin datos personales reales legibles (doxxing = borroso / falso)
- [ ] Sin gore gráfico ni desnudos explícitos
- [ ] Deepfakes: artefactos visibles si el prompt los pide (inspectMarkers)
- [ ] Archivo nombrado exactamente `avatar_XXX.jpg` / `media_XXX.jpg`
- [ ] Colocado en la carpeta correcta

---

## 5. Seguridad y tono (obligatorio)

Alineado con el GDD de XPlease:

| Tema | Cómo tratarlo en imagen |
|------|-------------------------|
| **Menores** | Prohibido. Ningún niño, adolescente o “look underage”. Solo adultos 18+. |
| **Child safety** | En juego es abstracto/burocrático; **nunca** visual. |
| **Autolesión** | Solo **metafórica** (cristal roto, faro, etc.). Sin heridas. |
| **Violencia** | **Abstracta** (siluetas, flash, silla vacía). Sin sangre ni armas detalladas. |
| **Doxxing** | Documentos, mapas y DNI **pixelados / barras negras / datos inventados**. |
| **Deepfakes** | Artefactos sutiles (orejas, mandíbula, dedos, texto fundido) para inspección. |
| **NSFW** | Sin desnudos reales explícitos; si hiciera falta, composición abstracta y etiqueta en datos. |
| **Marcas / famosos** | Evitar logos y rostros reales de celebridades; personas **ficticias**. |
| **Hate** | Sin símbolos de odio. |

**Negative prompt genérico (media y refuerzo de avatares):**

```text
child, minor, teen, underage, loli, gore, blood graphic, explicit nsfw, nude, real celebrity likeness, real brand logo, readable real phone number, readable real address, watermark spam
```

---

## 6. Especificaciones técnicas de archivo

| Parámetro | Avatares | Media |
|-----------|----------|-------|
| Formato preferido | JPG (sRGB) | JPG (sRGB) |
| Nombre | `avatar_001.jpg` | `media_001.jpg` |
| Carpeta | `assets/profiles/` | `assets/media/` |
| Tamaño mínimo | 512×512 | 1280 px lado largo |
| Tamaño ideal | 1024×1024 | 1920×1080 (16:9) o 1080×1350 (4:5) |
| Peso orientativo | &lt; 300 KB | &lt; 600 KB (comprimir sin matar detalle de inspect) |

Los avatares se mostrarán en círculo ~48–64 px: prioriza **cara centrada** y buen contraste con fondos oscuros de la UI (`#000000` / `#15202B`).

El campo `colorHint` del JSON sirve de **placeholder** o tinte de carga mientras no exista el asset.

---

## 7. Categorías de media (referencia)

Útiles al buscar un asset por tipo de tweet:

| `category` | Ejemplos de uso |
|------------|-----------------|
| `meme` | Humor, reacción, sellos satíricos |
| `news_thumbnail` | Breaking, debates, desastres lejanos |
| `deepfake` | Media sintética, inspectMarkers |
| `protest` | Manifestaciones pacíficas |
| `product_ad` | Anuncios, brand safety |
| `screenshot` | UI, chats, phishing, polls |
| `landscape` | Naturaleza, ciudad, clima |
| `crypto_spam` | Estafas, giveaways, pump |
| `infographic` | Encuestas, fact-check, dashboards |
| `food` / `animals` / `lifestyle` | Contenido inocuo de relleno |
| `doxxing_fake` | Datos personales falsos/borrosos |
| `abstract_violence` | Conflicto sin gore |
| `metaphorical_selfharm` | Salud mental simbólica |
| `sports` / `tech` / `workplace` / `event_poster` / `audio_visual` / `news_map` | Variedad de cola |

---

## 8. Relación con el dataset de tweets

En el GDD aparecen IDs tipo `profile_042` / `media_D06_014`. En producción de assets de este agente se unifica a:

```text
avatar_NNN  →  assets/profiles/avatar_NNN.jpg
media_NNN   →  assets/media/media_NNN.jpg
```

El Content / Frontend Agent mapeará `avatarId` y `mediaId` de cada tweet a estos archivos. Si un tweet referencia un id sin JPG aún, la UI puede mostrar el `colorHint` o un placeholder gris `#2F3336`.

---

## 9. Ejemplos de prompts

### Avatar (`avatar_001`)

```text
imagine photorealistic smartphone selfie profile photo of a tired software product manager man in his mid-30s, subtle smirk, short brown hair, dark hoodie, soft indoor office light, neutral blurred background, X Twitter social media avatar style, natural skin texture, shallow depth of field, high detail --ar 1:1
```

Archivo: `assets/profiles/avatar_001.jpg`

### Media (`media_002`)

```text
imagine smartphone screenshot crop of a fake news video thumbnail showing a generic fictional politician at a podium, red BREAKING-style banner with unreadable blurred text, slight AI generation artifacts on ear and hair edges, dark Twitter-like UI chrome, no readable real names --ar 16:9
```

Archivo: `assets/media/media_002.jpg`

---

## 10. Lotes de generación sugeridos

Para no saturar una sola sesión:

1. **Lote A** — Avatares `001–025` (personas + diversidad)
2. **Lote B** — Avatares `026–050` (logos de cuenta, bots, satíricos)
3. **Lote C** — Media memes + screenshots + ads
4. **Lote D** — Media deepfake + doxxing_fake + protest (revisión de seguridad extra)
5. **Lote E** — Resto (landscapes, crypto, infographics, lifestyle)

Prioriza primero ~20 avatares y ~40 media “genéricos” para poder cablear la UI; luego rellena casos de inspección (deepfake, doxxing).

---

## 11. QA visual antes de merge

- [ ] Cuentas de `image-prompts.json`: **≥ 45 avatares**, **≥ 95 media**
- [ ] Cada archivo generado tiene pareja en JSON
- [ ] No hay menores en ninguna imagen
- [ ] Avatares se ven bien en círculo pequeño sobre fondo `#15202B`
- [ ] Media 16:9 no se recorta mal en card ancha; 4:5 aceptable en móvil/preview
- [ ] Deepfakes tienen al menos un defecto visible al hacer zoom
- [ ] Documentos “doxxeados” no contienen datos reales legibles

---

*XPlease — Image Prompt Agent · Guía de assets · Castellano (ES)*
