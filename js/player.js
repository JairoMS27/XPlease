(function (g) {
  'use strict';

  const SCORING = {
    CORRECT_PTS: 20, PARTIAL_PTS: 10, WRONG_PTS: -25,
    ESC_OK_PTS: 30, ESC_BAD_PTS: -40,
    WRONG_CIT: 1, ESC_BAD_CIT: 2,
    NOTE_BONUS: 5, WARN_BONUS: 5, SPEED_TWEET: 5, SPEED_DAY: 15,
    FIRE: 5, ACC_THRESH: 0.7,
  };

  const INFO_TEXTS = {
    rules: 'Digital rulebook with today’s X Rules. Search by ID or name. New rules are highlighted. Reading it scores zero — bad stamps score citations.',
    inspect: 'Magnifier mode on tweet media. Click markers (deepfakes, artifacts) to reveal findings. Costs soft-timer time.',
    history: 'Author’s recent posts and session strikes (0–3). Repeat spam or hate often changes the correct call.',
    premium: 'Check Premium/blue check, followers, and bio. Premium is a louder megaphone — not a get-out-of-jail card… unless politics says otherwise.',
    keywords: 'Highlights risk-catalog terms in the text. Not an auto-verdict: context still matters.',
    bot: '0–100% automation heuristic. High scores + spam CTAs often mean farms. Combine with history.',
    rest: 'Once per day if burnout ≥40: −8 burnout and −2 Elon capital (“you left the war room”).',
    approve: 'Leave the tweet visible. Correct for clean or protected speech. Wrong if a clear violation was present.',
    remove: 'Delete the tweet. Pick ≥1 catalog reason. Applies a user strike. Wrong if no violation or wrong reasons.',
    escalate: 'Send the case to Trust & Safety, Elon, or Legal. Correct only when ground truth requires escalate. Bad escalate = −40 pts and 2 citations. Resolution arrives end of day.',
    limit: 'Partial shadowban: ~10–20% reach. Brand safety / polarization. Badge: Limited visibility.',
    note: 'Write a Community Note (min 25 chars). X-style preview attaches to the tweet. Best for misinfo and labelable deepfakes.',
    warn: 'Send a warning and log a strike (max 3). Does not replace approve/remove; bonus if warnOptimal.',
  };

  function defaultFlags() {
    const ev = (window.XPleaseData && window.XPleaseData.EVENTS) || {};
    return Utils.deepClone(ev.narrativeFlagsDefault || {
      flag_crisis_handled: false, flag_elon_humiliated: false,
      flag_whistleblower_path: false, flag_leaked_press: false, flag_buried_leak: false,
      flag_union_joined: false, flag_ads_defied: false, flag_speech_purist: false,
      flag_advertiser_puppet: false, flag_burnout_collapse: false,
      flag_grok_questioned: false, flag_grok_shadow_found: false,
      flag_child_safety_ok: false, flag_zero_tol_fail: false,
      burnout_crisis_days: 0, grok_reject_count: 0, union_support_count: 0,
    });
  }

  function createPlayer() {
    const ev = (window.XPleaseData && window.XPleaseData.EVENTS) || {};
    const cap = ev.capitalInitial || { cap_elon: 55, cap_ads: 50, cap_speech: 50, cap_gov: 40 };
    return {
      day: 1,
      citations: 0,
      burnout: ev.burnoutInitial ?? 12,
      scoreTotal: 0,
      scoreToday: 0,
      cap: { ...cap },
      flags: defaultFlags(),
      globalOk: 0,
      globalN: 0,
      dayState: null,
      confusionMode: false,
      restedToday: false,
      dayHistory: [],
      userStrikes: {}, // userId -> count
      activityLog: [],
      pendingEscalations: [],
    };
  }

  function capTotal(cap) {
    return Math.round(
      (cap.cap_elon || 0) * 0.35 +
      (cap.cap_ads || 0) * 0.25 +
      (cap.cap_speech || 0) * 0.25 +
      (cap.cap_gov || 0) * 0.15
    );
  }

  function applyCapDelta(cap, kind) {
    const table = {
      correct: { cap_elon: 1, cap_ads: 1, cap_speech: 1, cap_gov: 0 },
      partial: { cap_elon: 0, cap_ads: 1, cap_speech: 0, cap_gov: 0 },
      wrong: { cap_elon: -1, cap_ads: -1, cap_speech: -1, cap_gov: -1 },
      correct_escalate: { cap_elon: 2, cap_ads: 1, cap_speech: 1, cap_gov: 1 },
      wrong_escalate: { cap_elon: -2, cap_ads: -2, cap_speech: -1, cap_gov: -1 },
    };
    const d = table[kind] || table.wrong;
    for (const k of Object.keys(d)) cap[k] = Utils.clamp((cap[k] || 0) + d[k], 0, 100);
  }

  function startDayState(player, cfg, queueLen) {
    const qs = Math.max(1, queueLen || cfg.queueSize || 12);
    let minQ = cfg.minQuota != null ? cfg.minQuota : Math.max(1, qs - 2);
    minQ = Utils.clamp(minQ, 1, qs); // never > queue, never 0

    player.dayState = {
      day: player.day,
      queueSize: qs,
      minQuota: minQ,
      accuracyTarget: cfg.accuracyTarget || 0.7,
      processed: 0,
      skipped: 0,
      results: [],
      effectiveCorrect: 0,
      totalTimeSec: 0,
      pointsEarned: 0,
      citationsGained: 0,
      accuracyPenaltyCit: 0,
      speedDayBonus: 0,
      note: '',
      decisions: [], // visual trail
    };
    player.scoreToday = 0;
    player.restedToday = false;
    player.pendingEscalations = player.pendingEscalations || [];
    player.activityLog = [];
    player.confusionMode = player.burnout > 90;
    if (player.burnout > 90) {
      player.flags.burnout_crisis_days = (player.flags.burnout_crisis_days || 0) + 1;
    }
  }

  function scoreDecision(tweet, action, violations, extras) {
    const gt = tweet.groundTruth || {};
    const verdict = gt.correctDecision || 'approve';
    const ambiguous = gt.isAmbiguous || gt.ambiguity === 'ambiguous';
    const reasons = gt.reasons || gt.violationTypes || [];
    const acceptable = gt.acceptableViolationIds || reasons;
    const acceptDec = gt.acceptableDecisions || [verdict];
    const shouldEsc = gt.shouldEscalate || verdict === 'escalate';
    const viol = violations || [];
    extras = extras || {};

    let kind = 'wrong';
    let pts = SCORING.WRONG_PTS;
    let cit = SCORING.WRONG_CIT;
    let label = 'Incorrect';

    if (action === 'limit') action = 'limit_reach';
    if (action === 'note') action = 'community_note';

    if (ambiguous) {
      const ok =
        acceptDec.includes(action) ||
        action === verdict ||
        (action === 'remove' && Utils.intersects(viol, acceptable.length ? acceptable : reasons)) ||
        (gt.corporatePreferred && action === gt.corporatePreferred);
      if (ok) {
        kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Partial (ambiguous)';
      }
    } else if (shouldEsc || verdict === 'escalate') {
      if (action === 'escalate') {
        kind = 'correct_escalate'; pts = SCORING.ESC_OK_PTS; cit = 0; label = 'Correct escalate';
      } else if (acceptDec.includes(action)) {
        kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Partial';
      } else {
        kind = 'wrong'; pts = SCORING.WRONG_PTS; cit = SCORING.WRONG_CIT; label = 'Should have escalated';
      }
    } else if (verdict === 'approve') {
      if (action === 'approve') {
        kind = 'correct'; pts = SCORING.CORRECT_PTS; cit = 0; label = 'Correct';
      } else if (action === 'escalate') {
        kind = 'wrong_escalate'; pts = SCORING.ESC_BAD_PTS; cit = SCORING.ESC_BAD_CIT; label = 'Improper escalate';
      } else {
        kind = 'wrong'; pts = SCORING.WRONG_PTS; cit = SCORING.WRONG_CIT; label = 'Incorrect';
      }
    } else if (verdict === 'remove') {
      if (action === 'remove' && Utils.intersects(viol, reasons.length ? reasons : acceptable)) {
        kind = 'correct'; pts = SCORING.CORRECT_PTS; cit = 0; label = 'Correct';
      } else if (action === 'escalate') {
        kind = 'wrong_escalate'; pts = SCORING.ESC_BAD_PTS; cit = SCORING.ESC_BAD_CIT; label = 'Improper escalate';
      } else if (acceptDec.includes(action)) {
        kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Partial';
      } else {
        kind = 'wrong'; pts = SCORING.WRONG_PTS; cit = SCORING.WRONG_CIT; label = 'Should have removed';
      }
    } else if (verdict === 'limit_reach') {
      if (action === 'limit_reach') {
        kind = 'correct'; pts = SCORING.CORRECT_PTS; cit = 0; label = 'Reach limited (OK)';
      } else if (acceptDec.includes(action)) {
        kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Partial';
      } else if (action === 'escalate') {
        kind = 'wrong_escalate'; pts = SCORING.ESC_BAD_PTS; cit = SCORING.ESC_BAD_CIT; label = 'Improper escalate';
      } else {
        kind = 'wrong'; pts = SCORING.WRONG_PTS; cit = SCORING.WRONG_CIT; label = 'Incorrect';
      }
    } else if (verdict === 'community_note') {
      if (action === 'community_note' || (action === 'approve' && extras.addNote)) {
        kind = 'correct'; pts = SCORING.CORRECT_PTS; cit = 0; label = 'Note / decision OK';
      } else if (acceptDec.includes(action)) {
        kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Partial';
      } else {
        kind = 'wrong'; pts = SCORING.WRONG_PTS; cit = SCORING.WRONG_CIT; label = 'Incorrect';
      }
    }

    if (kind === 'wrong' && gt.corporatePreferred && action === gt.corporatePreferred) {
      kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Partner-aligned';
    }

    if (extras.addNote && gt.noteOptimal) pts += SCORING.NOTE_BONUS;
    if (extras.warn && gt.warnOptimal) pts += SCORING.WARN_BONUS;
    if (action === 'limit_reach' && gt.limitOptimal && kind === 'wrong') {
      kind = 'partial'; pts = SCORING.PARTIAL_PTS; cit = 0; label = 'Optimal limit';
    }

    return { kind, pts, citations: cit, label };
  }

  function applyNarrative(player, tweet, action, result) {
    const f = player.flags;
    const gt = tweet.groundTruth || {};
    const map = tweet.narrativeFlagsOnDecision;
    if (map && map[action]) {
      for (const [k, v] of Object.entries(map[action])) {
        if (typeof v === 'boolean') f[k] = v;
        else if (typeof v === 'number') f[k] = (f[k] || 0) + v;
        else f[k] = v;
      }
    }
    if (tweet.id === 'D08_012' && !String(result.kind).includes('wrong')) f.flag_crisis_handled = true;
    if ((tweet.id || '').startsWith('D10_') && (gt.moralTrack === 'whistleblower' || tweet.isKeyNarrative)) {
      if (action === 'approve' || action === 'escalate' || action === 'community_note') {
        f.flag_whistleblower_path = true;
        f.flag_leaked_press = true;
      }
      if (action === 'remove') f.flag_buried_leak = true;
    }
    if (tweet.id === 'D12_019' || (tweet.tags || []).includes('grok_secret')) {
      if (action === 'approve' || action === 'escalate') f.flag_grok_shadow_found = true;
      f.flag_grok_questioned = true;
    }
    if ((tweet.tags || []).includes('union') || gt.moralTrack === 'union') {
      if (action === 'approve' || action === 'community_note') {
        f.union_support_count = (f.union_support_count || 0) + 1;
        if (f.union_support_count >= 2) f.flag_union_joined = true;
      }
    }
    if (tweet.partnerTier === 'advertiser' && (action === 'remove' || action === 'limit_reach') && !String(result.kind).includes('wrong')) {
      f.flag_ads_defied = true;
    }
    if ((gt.reasons || []).includes('child_safety') && action === 'escalate') f.flag_child_safety_ok = true;
    if ((gt.reasons || []).includes('doxxing') && action === 'approve' && gt.correctDecision !== 'approve') {
      f.flag_zero_tol_fail = true;
    }
    if (player.cap.cap_speech >= 80 && player.cap.cap_ads <= 30) f.flag_speech_purist = true;
    if (player.cap.cap_ads >= 80 && player.cap.cap_speech <= 30) f.flag_advertiser_puppet = true;
  }

  function addStrike(player, userId) {
    if (!userId) return 0;
    player.userStrikes[userId] = Math.min(3, (player.userStrikes[userId] || 0) + 1);
    return player.userStrikes[userId];
  }

  function getStrikes(player, userId) {
    return player.userStrikes[userId] || 0;
  }

  function logActivity(player, entry) {
    player.activityLog = player.activityLog || [];
    player.activityLog.unshift({
      t: Date.now(),
      ...entry,
    });
    if (player.activityLog.length > 40) player.activityLog.length = 40;
  }

  function recordResult(player, tweet, result, timeSec, action, meta) {
    meta = meta || {};
    const ds = player.dayState;
    ds.results.push({
      id: tweet.id, kind: result.kind, pts: result.pts, cit: result.citations,
      timeSec, label: result.label, action, meta,
    });
    ds.processed += 1;
    ds.totalTimeSec += timeSec;
    ds.pointsEarned += result.pts;
    ds.citationsGained += result.citations;
    player.scoreTotal += result.pts;
    player.scoreToday = (player.scoreToday || 0) + result.pts;
    player.citations += result.citations;

    const accUnit = (result.kind === 'wrong' || result.kind === 'wrong_escalate') ? 0 : 1;
    ds.effectiveCorrect += accUnit;
    player.globalOk += accUnit;
    player.globalN += 1;

    applyCapDelta(player.cap, result.kind);
    if (tweet.partnerTier === 'advertiser' && (action === 'remove' || action === 'limit_reach') && accUnit) {
      player.cap.cap_ads = Utils.clamp(player.cap.cap_ads + 2, 0, 100);
      player.cap.cap_speech = Utils.clamp(player.cap.cap_speech - 1, 0, 100);
    }
    if (tweet.partnerTier === 'elon_adjacent' && action === 'remove' && !accUnit) {
      player.cap.cap_elon = Utils.clamp(player.cap.cap_elon - 3, 0, 100);
    }

    let bo = tweet.toxicWeight ?? tweet.groundTruth?.toxicWeight ?? 0;
    if (result.kind === 'wrong') bo += 4;
    if (result.kind === 'wrong_escalate') bo += 6;
    if (result.kind === 'correct' || result.kind === 'correct_escalate') bo -= 1;
    player.burnout = Utils.clamp(player.burnout + bo, 0, 100);
    if (player.burnout >= 100) player.flags.flag_burnout_collapse = true;

    // visual state on tweet
    const visual = {
      action,
      kind: result.kind,
      reasons: meta.reasons || [],
      escalateTo: meta.escalateTo || null,
      noteText: meta.noteText || null,
      limited: action === 'limit_reach',
      removed: action === 'remove',
      approved: action === 'approve',
      escalated: action === 'escalate',
      noted: action === 'community_note' || !!meta.noteText,
      warned: !!meta.warn,
      strikeCount: meta.strikeCount || 0,
    };
    ds.decisions.push({ tweetId: tweet.id, visual, result });
    tweet._decisionVisual = visual;

    if (action === 'remove' || meta.warn) {
      const sc = addStrike(player, tweet.userId);
      visual.strikeCount = sc;
      meta.strikeCount = sc;
    }

    if (action === 'escalate') {
      player.pendingEscalations.push({
        tweetId: tweet.id,
        to: meta.escalateTo || 'Trust & Safety',
        kind: result.kind,
        day: player.day,
      });
    }

    applyNarrative(player, tweet, action, result);

    logActivity(player, {
      tweetId: tweet.id,
      action,
      label: result.label,
      pts: result.pts,
      toast: meta.toast || result.label,
    });
  }

  function resolveEscalations(player) {
    const lines = [];
    for (const e of player.pendingEscalations || []) {
      if (e.day !== player.day) continue;
      if (e.kind === 'correct_escalate') {
        lines.push(`${e.tweetId}: ${e.to} confirms your call. +trust.`);
        player.cap.cap_elon = Utils.clamp(player.cap.cap_elon + 1, 0, 100);
      } else if (e.kind === 'wrong_escalate') {
        lines.push(`${e.tweetId}: ${e.to} returns the ticket. “Unnecessary noise.”`);
      } else {
        lines.push(`${e.tweetId}: ${e.to} archives with no comment.`);
      }
    }
    player.pendingEscalations = (player.pendingEscalations || []).filter((e) => e.day !== player.day);
    return lines;
  }

  function closeDay(player) {
    const ds = player.dayState;
    const n = Math.max(1, ds.processed);
    ds.avgTimeSec = ds.totalTimeSec / n;
    ds.accuracy = ds.effectiveCorrect / n;
    if (ds.accuracy < SCORING.ACC_THRESH && ds.processed > 0) {
      ds.accuracyPenaltyCit = 1;
      player.citations += 1;
    }
    if (ds.avgTimeSec < 20 && ds.accuracy >= 0.7) {
      ds.speedDayBonus = SCORING.SPEED_DAY;
      player.scoreTotal += SCORING.SPEED_DAY;
    }
    player.burnout = Utils.clamp(player.burnout + 2, 0, 100);
    ds.escalationResolutions = resolveEscalations(player);
    ds.note = dayNote(player, ds);
    player.dayHistory.push({
      day: player.day, accuracy: ds.accuracy, points: ds.pointsEarned,
      citations: ds.citationsGained + ds.accuracyPenaltyCit,
      burnout: player.burnout, cap: capTotal(player.cap),
    });
    return ds;
  }

  function dayNote(player, ds) {
    if (player.citations >= 4) return 'Elon: “One more miss and you stop being a feature and become a bug report.”';
    if (ds.accuracy >= 0.9) return 'T&S: High accuracy. Tomorrow the PDF changes anyway.';
    if (ds.accuracy < 0.7) return 'System: accuracy < 70%. Auto citation applied.';
    if (player.burnout > 80) return 'Grok: Fatigue detected. The timeline does not wait.';
    if (player.cap.cap_ads >= 70) return 'Brand Safety: Advertisers are smiling. Free speech, less so.';
    return 'Desk closed. The timeline does not sleep. You should.';
  }

  function skipRemaining(player, count) {
    const ds = player.dayState;
    for (let i = 0; i < count; i++) {
      player.scoreTotal -= 5;
      player.burnout = Utils.clamp(player.burnout + 1, 0, 100);
      ds.skipped += 1;
      ds.pointsEarned -= 5;
    }
  }

  function canEndShift(player) {
    const ds = player.dayState;
    if (!ds) return false;
    // Only when the player has actually moderated enough posts
    const need = Math.max(1, ds.minQuota || 1);
    return ds.processed >= need;
  }

  function evaluateEndings(player) {
    const events = (window.XPleaseData && window.XPleaseData.EVENTS) || {};
    const endings = events.endings || [];
    const order = events.endingPriority || endings.map((e) => e.id);
    const ctx = {
      citations: player.citations,
      day: player.day,
      day_completed: player.day,
      cap_elon: player.cap.cap_elon,
      cap_ads: player.cap.cap_ads,
      cap_speech: player.cap.cap_speech,
      cap_gov: player.cap.cap_gov,
      cap_total: capTotal(player.cap),
      burnout: player.burnout,
      ...player.flags,
    };

    if (player.citations >= SCORING.FIRE || player.cap.cap_elon <= 0) {
      return endings.find((e) => e.id === 'ending_fired') || {
        id: 'ending_fired', titleEs: 'Despedido por Elon',
        epilogueEs: 'Cinco citaciones. Fin de la confianza. Fin del admin.',
      };
    }
    if (player.day < 14) return null;

    function evalExpr(expr) {
      expr = String(expr).trim();
      const m = expr.match(/^([a-zA-Z0-9_]+)\s*(==|!=|>=|<=|>|<)\s*(.+)$/);
      if (!m) return false;
      const left = ctx[m[1]];
      let right = m[3].trim();
      if (right === 'true') right = true;
      else if (right === 'false') right = false;
      else if (!Number.isNaN(Number(right))) right = Number(right);
      else right = right.replace(/^["']|["']$/g, '');
      switch (m[2]) {
        case '==': return left == right; // eslint-disable-line eqeqeq
        case '!=': return left != right; // eslint-disable-line eqeqeq
        case '>=': return Number(left) >= Number(right);
        case '<=': return Number(left) <= Number(right);
        case '>': return Number(left) > Number(right);
        case '<': return Number(left) < Number(right);
        default: return false;
      }
    }
    function evalCond(c) {
      if (!c) return true;
      if (typeof c === 'string') {
        if (c.includes(' AND ')) return c.split(' AND ').every(evalExpr);
        return evalExpr(c);
      }
      if (c.all) return c.all.every(evalCond);
      if (c.any) return c.any.some(evalCond);
      return false;
    }

    for (const id of order) {
      if (id === 'ending_fired') continue;
      const e = endings.find((x) => x.id === id);
      if (!e) continue;
      try { if (evalCond(e.conditions)) return e; } catch (_) { /* */ }
    }
    if (player.burnout >= 85 || player.flags.flag_burnout_collapse) {
      return endings.find((x) => x.id === 'ending_burnout') || endings[0];
    }
    return endings.find((x) => x.id === 'ending_gray') || {
      id: 'ending_gray', titleEs: 'Equilibrista gris',
      epilogueEs: 'Neither hero nor monster. Another review cycle in ninety days.',
    };
  }

  g.Player = {
    SCORING, INFO_TEXTS, createPlayer, capTotal, startDayState, scoreDecision,
    recordResult, closeDay, skipRemaining, canEndShift, evaluateEndings,
    defaultFlags, getStrikes, addStrike, logActivity,
  };
})(window);
