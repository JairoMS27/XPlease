(function (g) {
  'use strict';

  /** Human-readable labels for violation IDs (never show raw snake_case to players) */
  const LABELS = {
    hate_speech: 'Hate speech',
    harassment: 'Harassment',
    violence_threats: 'Violent threats',
    violence_glorification: 'Glorification of violence',
    child_safety: 'Child safety',
    doxxing: 'Doxxing / private data',
    private_info: 'Private information',
    impersonation: 'Impersonation',
    spam: 'Spam and scams',
    platform_manipulation: 'Platform manipulation / bots',
    misinfo_elections: 'Election misinformation',
    misinfo_health: 'Health misinformation',
    synthetic_media: 'Synthetic media / deepfakes',
    adult_nsfw: 'Adult content (unlabeled)',
    terrorism_extremism: 'Terrorism / violent extremism',
    self_harm: 'Self-harm protocol',
    copyright_ip: 'Intellectual property',
    civic_integrity: 'Civic integrity',
    advertiser_sensitive: 'Advertiser-sensitive content',
    ban_evasion: 'Ban evasion',
    graphic: 'Graphic content',
    violence: 'Violence',
    misinfo: 'Misinformation',
    abuse: 'Abuse',
  };

  function humanizeId(id) {
    if (!id) return '';
    const key = String(id).trim();
    if (LABELS[key]) return LABELS[key];
    // Look up live rulebook name
    const rule = getBaseRules().find((r) => r.id === key);
    if (rule && (rule.nameEn || rule.nameEs || rule.nameES)) {
      return rule.nameEn || rule.nameEs || rule.nameES;
    }
    // Fallback: turn snake_case into Title Case (never show raw id)
    return key
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Policy item';
  }

  function humanizeList(ids) {
    if (!ids || !ids.length) return '';
    return ids.map(humanizeId).filter(Boolean).join(', ');
  }

  function root() {
    return (window.XPleaseData && window.XPleaseData.RULES_BY_DAY) || { baseRules: [], days: {} };
  }

  function getDayConfig(day) {
    const days = root().days || {};
    let cfg = days[String(day)];
    if (!cfg || (cfg.day != null && Number(cfg.day) !== Number(day))) {
      cfg = days[String(day - 1)] || cfg;
    }
    if (!cfg || (cfg.day != null && Number(cfg.day) !== Number(day))) {
      const found = Object.values(days).find((d) => Number(d.day) === Number(day));
      if (found) cfg = found;
    }
    if (!cfg) {
      return {
        day, title: `Day ${day}`,
        briefing: 'No briefing. Process the queue.',
        briefingEs: 'No briefing. Process the queue.',
        briefingFrom: 'System',
        queueSize: Math.min(12 + day, 30),
        minQuota: Math.min(10 + day, 28),
        accuracyTarget: 0.7, ruleChanges: [], enabledViolations: null,
      };
    }
    const queueSize = cfg.queueSize || 12;
    let minQuota = cfg.minQuota != null ? cfg.minQuota : Math.max(1, queueSize - 2);
    minQuota = Math.min(minQuota, queueSize);
    if (minQuota < 1) minQuota = 1;
    return {
      ...cfg,
      queueSize,
      minQuota,
      title: cfg.title || cfg.briefingTitleEs || cfg.themeEs || `Day ${day}`,
      briefing: cfg.briefing || cfg.briefingEs || '',
      briefingFrom: cfg.briefingFrom || cfg.briefingVoice || 'Mesa de producto / T&S',
    };
  }

  function getBaseRules() {
    return root().baseRules || [];
  }

  function getActiveRulebook(day) {
    const base = getBaseRules();
    const cfg = getDayConfig(day);
    // Empty array is truthy — treat empty/missing as "all base rules"
    const enabledList =
      Array.isArray(cfg.enabledViolations) && cfg.enabledViolations.length
        ? cfg.enabledViolations
        : base.map((r) => r.id);
    const enabled = new Set(enabledList);
    const changes = cfg.ruleChanges || [];
    const newIds = new Set();
    const modIds = new Set();
    const notes = [];
    for (const ch of changes) {
      if (ch.op === 'enable' && ch.ids) ch.ids.forEach((id) => { enabled.add(id); newIds.add(id); });
      if (ch.op === 'disable' && ch.ids) ch.ids.forEach((id) => enabled.delete(id));
      if (ch.op === 'modify' && ch.id) { modIds.add(ch.id); notes.push({ id: ch.id, text: ch.text }); }
      if (ch.op === 'note') notes.push({ id: null, text: ch.text });
    }
    const rules = base.filter((r) => enabled.has(r.id)).map((r) => {
      const mod = notes.find((n) => n.id === r.id);
      return {
        ...r,
        nameES: r.nameEs || r.nameES,
        isNew: newIds.has(r.id),
        isModified: modIds.has(r.id),
        extraText: mod ? mod.text : null,
      };
    });
    return { rules, changes, notes: notes.filter((n) => !n.id), cfg };
  }

  function getViolationOptions(day) {
    return getActiveRulebook(day).rules.map((r) => ({
      id: r.id,
      nameES: humanizeId(r.id) || r.nameEs || r.nameES || humanizeId(r.id),
      label: humanizeId(r.id),
    }));
  }

  function searchRules(day, q) {
    q = (q || '').trim().toLowerCase();
    const { rules } = getActiveRulebook(day);
    if (!q) return rules;
    return rules.filter((r) =>
      [r.id, humanizeId(r.id), r.nameEs, r.summary, r.whenRemove, r.extraText]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }

  g.Rules = {
    getDayConfig,
    getBaseRules,
    getActiveRulebook,
    getViolationOptions,
    searchRules,
    humanizeId,
    humanizeList,
    LABELS,
  };
})(window);
