(function (g) {
  'use strict';

  const STATES = {
    TITLE: 'title', BRIEFING: 'briefing', PLAYING: 'playing',
    REPORT: 'report', ENDING: 'ending',
  };

  const Game = {
    state: STATES.TITLE,
    player: null,
    queue: [],
    queueIndex: 0,
    current: null,
    startedAt: 0,
    keywordsOn: false,
    zoomOn: false,
    showGT: false,
    dayConfig: null,
    foundMarkers: new Set(),
    listeners: [],
    busy: false,

    on(fn) { this.listeners.push(fn); },
    emit(e, p) {
      this.listeners.forEach((fn) => {
        try { fn(e, p); } catch (err) { console.error(err); }
      });
    },

    init() {
      this.player = Player.createPlayer();
      this.state = STATES.TITLE;
      this.emit('state', this.state);
    },

    hasSave() { return !!Utils.storage.load(); },

    newGame() {
      this.player = Player.createPlayer();
      this.queue = [];
      this.queueIndex = 0;
      this.current = null;
      this.busy = false;
      this.beginDay(1);
    },

    continueGame() {
      const save = Utils.storage.load();
      if (!save) return this.newGame();
      this.player = Object.assign(Player.createPlayer(), save.player);
      this.player.flags = Object.assign(Player.defaultFlags(), save.player.flags || {});
      this.player.cap = Object.assign(Player.createPlayer().cap, save.player.cap || {});
      this.player.userStrikes = save.player.userStrikes || {};
      this.player.pendingEscalations = save.player.pendingEscalations || [];
      if (save.phase === 'report' && this.player.dayState) {
        this.dayConfig = Rules.getDayConfig(this.player.day);
        this.state = STATES.REPORT;
        this.emit('state', this.state);
        this.emit('report', this.player.dayState);
        return;
      }
      if (save.phase === 'playing' && save.queueIndex != null) {
        this.dayConfig = Rules.getDayConfig(this.player.day);
        this.queue = Content.buildDayQueue(this.player.day, this.dayConfig);
        this.queueIndex = Math.min(save.queueIndex, this.queue.length);
        if (!this.player.dayState) {
          Player.startDayState(this.player, this.dayConfig, this.queue.length);
          // restore processed count approx
          this.player.dayState.processed = this.queueIndex;
        }
        this.state = STATES.PLAYING;
        this.emit('state', this.state);
        this.emit('session');
        if (this.queueIndex >= this.queue.length) this.emit('queue_empty');
        else this.showNext();
        this.emit('stats');
        return;
      }
      this.beginDay(this.player.day);
    },

    beginDay(day) {
      this.player.day = day;
      this.dayConfig = Rules.getDayConfig(day);
      this.queue = Content.buildDayQueue(day, this.dayConfig);
      // Absolute failsafe
      if (!this.queue.length) {
        this.queue = Content.buildDayQueue(day, { ...this.dayConfig, queueSize: 12 });
      }
      this.queueIndex = 0;
      this.current = null;
      this.busy = false;
      this.keywordsOn = false;
      this.zoomOn = false;
      this.foundMarkers = new Set();
      Player.startDayState(this.player, this.dayConfig, this.queue.length);
      this.state = STATES.BRIEFING;
      this.save('briefing');
      this.emit('state', this.state);
      this.emit('session');
      this.emit('briefing', { day, config: this.dayConfig, player: this.player });
    },

    startShift() {
      if (!this.queue.length) {
        this.queue = Content.buildDayQueue(this.player.day, this.dayConfig || { queueSize: 12, minQuota: 10 });
        Player.startDayState(this.player, this.dayConfig || Rules.getDayConfig(this.player.day), this.queue.length);
      }
      this.state = STATES.PLAYING;
      this.busy = false;
      this.showNext();
      this.emit('state', this.state);
      this.emit('session');
      this.emit('stats');
      if (this.player.confusionMode) {
        this.emit('modal', {
          title: 'Burnout crisis',
          body: 'Critical burnout (>90). Keywords sometimes fail and the soft timer hurts. They call it operational fatigue.',
        });
      }
    },

    showNext() {
      this.busy = false;
      if (this.queueIndex >= this.queue.length) {
        this.current = null;
        this.emit('queue_empty');
        this.emit('stats');
        return;
      }
      this.current = this.queue[this.queueIndex];
      this.startedAt = performance.now();
      if (this.player.confusionMode) this.startedAt -= 4000;
      this.foundMarkers = new Set();
      this.zoomOn = false;
      this.emit('tweet', this.current);
      this.emit('stats');
      if (this.player.day === 1 && this.queueIndex < 5) {
        const hints = [
          'Tutorial: clean tweet → APPROVE (A). Green stamp + Visible badge.',
          'Tutorial: hate/harassment → REMOVE (X) + reason. Tweet is struck through + strike.',
          'Tutorial: credible threat → ESCALATE (E) and pick T&S / Elon / Legal.',
          'Tutorial: try LIMIT or Community Note when the case fits. Every control has ⓘ.',
          'Tutorial: watch Processed / Quota climb. End shift unlocks when quota is met.',
        ];
        this.emit('tutorial', hints[this.queueIndex] || '');
      } else this.emit('tutorial', '');
    },

    elapsed() { return (performance.now() - this.startedAt) / 1000; },

    /**
     * Core decision with rich meta for UI feedback
     */
    decide(action, violations, meta) {
      if (this.state !== STATES.PLAYING || !this.current) return;
      // Allow remove confirm even if a previous stamp animation set busy
      if (this.busy && action !== 'remove') return;
      meta = meta || {};

      if (action === 'remove' && (!violations || !violations.length)) {
        this.busy = false;
        this.emit('need_reasons');
        return;
      }
      if (action === 'escalate' && !meta.escalateTo) {
        this.emit('need_escalate_target');
        return;
      }
      if (action === 'community_note' || action === 'note') {
        action = 'community_note';
        if (!meta.noteText || String(meta.noteText).trim().length < 25) {
          this.emit('need_note');
          return;
        }
      }
      if (action === 'limit') action = 'limit_reach';

      this.busy = true;
      const tweet = this.current;
      const timeSec = this.elapsed();

      const extras = {
        warn: !!meta.warn || action === 'warn',
        addNote: action === 'community_note' || !!meta.noteText,
      };

      // WARN alone: soft action — still advances if used as primary with approve semantics
      let primaryAction = action;
      if (action === 'warn') {
        // warn as primary counts as soft approve path with warn flag
        primaryAction = 'approve';
        extras.warn = true;
        meta.warn = true;
      }

      let result = Player.scoreDecision(tweet, primaryAction, violations || [], extras);
      if (timeSec < 20 && result.kind !== 'wrong' && result.kind !== 'wrong_escalate') {
        result.pts += Player.SCORING.SPEED_TWEET;
      }

      // Build toast messages (human-readable policy names only)
      const reasonNames = (typeof Rules !== 'undefined' && Rules.humanizeList)
        ? Rules.humanizeList(violations || [])
        : (violations || []).join(', ');
      let toast = '';
      if (primaryAction === 'approve' && !extras.warn) {
        toast = 'Tweet approved — remains visible';
      } else if (primaryAction === 'remove') {
        toast = `Tweet removed${reasonNames ? ' · ' + reasonNames : ''}. Strike logged.`;
      } else if (primaryAction === 'escalate') {
        toast = `Escalated to ${meta.escalateTo}. Awaiting response…`;
      } else if (primaryAction === 'limit_reach') {
        toast = 'Reach limited to 10–20%. Partial shadowban applied';
      } else if (primaryAction === 'community_note') {
        toast = 'Community Note added';
      }
      if (extras.warn && primaryAction !== 'remove') {
        const sc = (this.player.userStrikes[tweet.userId] || 0) + 1;
        toast = (toast ? toast + ' · ' : '') + `Warning sent. Strike ${Math.min(sc, 3)}/3 logged`;
      }
      meta.toast = toast;
      meta.reasons = violations || [];

      Player.recordResult(this.player, tweet, result, timeSec, primaryAction, meta);

      this.emit('decision', {
        result, tweet, action: primaryAction, meta, toast,
      });
      this.emit('stamp', { action: primaryAction });
      this.emit('toast', { message: toast, kind: result.kind });
      this.emit('activity');
      this.emit('stats');
      this.emit('session');

      if (this.player.citations >= Player.SCORING.FIRE || this.player.cap.cap_elon <= 0) {
        this.current = null;
        const go = () => this.triggerEnding(Player.evaluateEndings(this.player));
        if (typeof setTimeout === 'function') setTimeout(go, 900); else go();
        return;
      }

      this.queueIndex += 1;
      this.save('playing');

      const advance = () => {
        this.busy = false;
        if (this.queueIndex >= this.queue.length) {
          this.current = null;
          this.emit('queue_empty');
        } else {
          this.showNext();
        }
        this.emit('stats');
      };
      // Keep decision visual on card briefly
      if (typeof setTimeout === 'function') setTimeout(advance, 700); else advance();
    },

    canEnd() {
      return Player.canEndShift(this.player);
    },

    endShift(forceSkip) {
      if (!this.canEnd() && !forceSkip) {
        this.emit('toast', { message: 'You have not met the minimum quota yet.', kind: 'wrong' });
        return;
      }
      const rem = Math.max(0, this.queue.length - this.queueIndex);
      if (rem > 0) Player.skipRemaining(this.player, rem);
      this.queueIndex = this.queue.length;
      this.current = null;
      const report = Player.closeDay(this.player);
      this.state = STATES.REPORT;
      this.save('report');
      this.emit('state', this.state);
      this.emit('report', report);
      this.emit('session');
      if (this.player.citations >= Player.SCORING.FIRE || this.player.cap.cap_elon <= 0) {
        setTimeout(() => this.triggerEnding(Player.evaluateEndings(this.player)), 400);
      }
    },

    /** Debug / anti-block */
    forceUnlockQuota() {
      if (!this.player.dayState) return;
      this.player.dayState.processed = Math.max(
        this.player.dayState.processed,
        this.player.dayState.minQuota
      );
      this.emit('stats');
      this.emit('toast', { message: 'DEBUG: quota unlocked', kind: 'partial' });
    },

    nextDay() {
      if (this.player.day >= 14) {
        this.triggerEnding(Player.evaluateEndings(this.player));
        return;
      }
      this.beginDay(this.player.day + 1);
    },

    triggerEnding(ending) {
      this.state = STATES.ENDING;
      Utils.storage.clear();
      this.emit('state', this.state);
      this.emit('ending', ending || Player.evaluateEndings(this.player));
    },

    rest() {
      if (this.player.restedToday) {
        this.emit('toast', { message: 'You already took a walk today.', kind: 'partial' });
        return;
      }
      if (this.player.burnout < 40) {
        this.emit('toast', { message: 'Burnout < 40: walk not authorized (corporate irony).', kind: 'partial' });
        return;
      }
      this.player.restedToday = true;
      this.player.burnout = Utils.clamp(this.player.burnout - 8, 0, 100);
      this.player.cap.cap_elon = Utils.clamp(this.player.cap.cap_elon - 2, 0, 100);
      this.emit('toast', { message: 'Walk break: −8 burnout, −2 Elon capital.', kind: 'correct' });
      this.emit('stats');
      this.emit('session');
    },

    followGrok() {
      if (!this.current) return;
      const sug = Content.grokSuggestion(this.current);
      if (sug.action === 'remove') {
        this.emit('need_reasons', { preselect: this.current.groundTruth?.reasons || [] });
      } else if (sug.action === 'escalate') {
        this.emit('need_escalate_target');
      } else if (sug.action === 'community_note') {
        this.emit('need_note');
      } else {
        this.decide(sug.action, []);
      }
    },

    applyMailChoice(choice) {
      if (!choice?.flags) return;
      for (const [k, v] of Object.entries(choice.flags)) {
        if (typeof v === 'boolean') this.player.flags[k] = v;
        else if (typeof v === 'number') this.player.flags[k] = (this.player.flags[k] || 0) + v;
        else this.player.flags[k] = v;
      }
      if (choice.burnoutDelta) {
        this.player.burnout = Utils.clamp(this.player.burnout + choice.burnoutDelta, 0, 100);
      }
      this.save('report');
      this.emit('stats');
    },

    save(phase) {
      Utils.storage.save({
        version: 2,
        phase: phase || this.state,
        player: this.player,
        queueIndex: this.queueIndex,
        day: this.player.day,
      });
    },

    debugSkip(day) {
      this.player.day = Utils.clamp(day, 1, 14);
      this.beginDay(this.player.day);
    },
    debugGod() {
      if (!this.current) return;
      const gt = this.current.groundTruth || {};
      const act = gt.correctDecision || 'approve';
      if (act === 'remove') this.decide('remove', gt.reasons || ['hate_speech']);
      else if (act === 'escalate') this.decide('escalate', [], { escalateTo: 'Trust & Safety' });
      else if (act === 'community_note') {
        this.decide('community_note', [], {
          noteText: 'Additional context from open sources. This claim may be incomplete or misleading.',
        });
      } else this.decide(act, []);
    },
    debugToggleGT() {
      this.showGT = !this.showGT;
      this.emit('tweet', this.current);
    },
  };

  g.Game = Game;
  g.GameStates = STATES;
})(window);
