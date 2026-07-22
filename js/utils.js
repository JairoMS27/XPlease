(function (g) {
  'use strict';
  const Utils = {
    clamp(n, a, b) { return Math.max(a, Math.min(b, n)); },
    pad2(n) { return String(n).padStart(2, '0'); },
    formatCompact(n) {
      n = Number(n) || 0;
      if (n >= 1_000_000) {
        const v = n / 1_000_000;
        return (v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, '')) + 'M';
      }
      if (n >= 1000) {
        const v = n / 1000;
        return (v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, '')) + 'K';
      }
      return new Intl.NumberFormat('es-ES').format(n);
    },
    escapeHtml(s) {
      return String(s ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    },
    linkifyEntities(text, keywords, on) {
      const raw = String(text ?? '');
      const parts = [];
      const re = /([@#][\wáéíóúñüÁÉÍÓÚÑÜ]+)/g;
      let last = 0, m;
      while ((m = re.exec(raw))) {
        parts.push({ t: 'text', v: raw.slice(last, m.index) });
        parts.push({ t: 'ent', v: m[0] });
        last = m.index + m[0].length;
      }
      parts.push({ t: 'text', v: raw.slice(last) });
      const kw = on && keywords?.length ? keywords : [];
      return parts.map((p) => {
        if (p.t === 'ent') return `<span class="entity-link">${Utils.escapeHtml(p.v)}</span>`;
        if (!kw.length) return Utils.escapeHtml(p.v);
        return Utils.highlightKeywords(p.v, kw);
      }).join('');
    },
    highlightKeywords(text, keywords) {
      const raw = String(text ?? '');
      if (!keywords?.length) return Utils.escapeHtml(raw);
      const unique = [...new Set(keywords.filter(Boolean))].sort((a, b) => b.length - a.length);
      const lower = raw.toLowerCase();
      const ranges = [];
      for (const kw of unique) {
        const k = kw.toLowerCase();
        let i = 0;
        while ((i = lower.indexOf(k, i)) !== -1) {
          ranges.push({ s: i, e: i + kw.length });
          i += kw.length;
        }
      }
      if (!ranges.length) return Utils.escapeHtml(raw);
      ranges.sort((a, b) => a.s - b.s);
      const merged = [];
      for (const r of ranges) {
        const last = merged[merged.length - 1];
        if (last && r.s < last.e) continue;
        merged.push({ ...r });
      }
      let out = '', c = 0;
      for (const r of merged) {
        out += Utils.escapeHtml(raw.slice(c, r.s));
        out += `<mark class="kw-hit">${Utils.escapeHtml(raw.slice(r.s, r.e))}</mark>`;
        c = r.e;
      }
      return out + Utils.escapeHtml(raw.slice(c));
    },
    intersects(a, b) {
      if (!a?.length || !b?.length) return false;
      const s = new Set(b);
      return a.some((x) => s.has(x));
    },
    deepClone(o) { return JSON.parse(JSON.stringify(o)); },
    seedRand(seed) {
      let s = seed >>> 0;
      return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 0xffffffff; };
    },
    hash(str) {
      let h = 0;
      const s = String(str);
      for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
      return h;
    },
    storage: {
      key: 'xplease_save_v2',
      save(data) {
        try { localStorage.setItem(this.key, JSON.stringify(data)); return true; }
        catch (_) { return false; }
      },
      load() {
        try {
          const r = localStorage.getItem(this.key);
          return r ? JSON.parse(r) : null;
        } catch (_) { return null; }
      },
      clear() {
        try { localStorage.removeItem(this.key); } catch (_) { /* */ }
      },
    },
    isDebug() {
      try { if (localStorage.getItem('DEBUG_XPLEASE') === '1') return true; } catch (_) { /* */ }
      return /[?&]debug=1(?:&|$)/.test(location.search);
    },
  };
  g.Utils = Utils;
})(window);
