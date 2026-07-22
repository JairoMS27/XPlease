# XPlease

Bureaucratic **X** content-moderation sim inspired by *Papers, Please*.  
You are always signed in as **@nikitabier** (Nikita Bier · Head of Product).

**Language:** English · **Stack:** HTML5 + CSS3 + Vanilla JS · **100% client-side**

---

## Play

1. Open `index.html` or serve the folder: `python -m http.server 8770`
2. Visit http://127.0.0.1:8770/
3. **Sign in & start shift** → morning briefing → queue
4. Session bar always shows Nikita’s avatar, handle, Premium check, title, and **Trust / political capital**
5. Every action: stamp + toast + tweet badge + **Activity log**
6. Use **ⓘ** for tool/action help
7. **End shift** unlocks only when real quota is met

### Shortcuts

| Key | Action |
|-----|--------|
| A | Approve |
| X | Remove (+ reasons) |
| E | Escalate (T&S / Elon / Legal) |
| L | Limit reach |
| N | Community Note (≥25 chars) |
| W | Warn / Strike |
| R I H P K B | Rulebook, inspect, history, Premium, keywords, bot |

Debug: `?debug=1`

---

## Images (Grok Imagine)

Generated assets live under:

- `assets/profiles/avatar_nikita.jpg` (+ `avatar_001`…`avatar_050`)
- `assets/media/media_*.jpg` and narrative IDs (`media_D05_007.jpg`, …)

Prompts in `data/image-prompts.json` all start with **`imagine `**.  
Regenerate / expand with Grok Imagine; filenames must match IDs.

**Note:** Nikita’s in-game avatar is a **fictional product-executive look** for the satirical character (not a verified real-person clone), due to likeness-safety rules.

---

## Scoring (short)

Correct +20 · Partial +10 · Wrong −25 +1 cit · Escalate OK +30 · Bad escalate −40 +2 cit  
Daily accuracy &lt;70% → +1 cit · **5 citations or Elon capital ≤0 = Game Over**

---

## Edit content

| What | File |
|------|------|
| Tweets + groundTruth | `data/tweets.json` |
| Users | `data/users.json` |
| Briefings / quotas | `data/rules-by-day.json` |
| Endings | `data/events.json` |

After editing JSON, regenerate `data/*.data.js` (see PowerShell in project history) so `file://` still works.

---

## Credits

Satirical fiction. Not affiliated with X Corp. Inspired by *Papers, Please* (tone/loop only).  
Zero minor-related content. Adults only in image prompts.
