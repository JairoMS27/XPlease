(function (g) {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  const UI = {
    timer: null,

    init() {
      this.bind();
      Game.on((e, p) => this.on(e, p));
      this.refreshContinue();
      this.renderSessionPills();
      if (window.Icons && Icons.hydrate) Icons.hydrate(document);
      // Hide any leftover debug chrome
      const dbgBar = $('#debug-bar');
      if (dbgBar) dbgBar.hidden = true;
      const dbgHint = $('#debug-hint');
      if (dbgHint) dbgHint.hidden = true;
    },

    bind() {
      $('#btn-new').onclick = () => Game.newGame();
      $('#btn-continue').onclick = () => Game.continueGame();
      $('#btn-open-queue').onclick = () => Game.startShift();
      $('#btn-end-shift').onclick = () => this.confirmEnd();
      $('#btn-next-day').onclick = () => Game.nextDay();
      $('#btn-restart').onclick = () => Game.newGame();
      $('#btn-to-title').onclick = () => {
        Game.init();
        this.show('title');
        this.refreshContinue();
      };

      $('#btn-approve').onclick = () => Game.decide('approve', []);
      const removeBtn = $('#btn-remove');
      if (removeBtn) {
        removeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          try {
            this.openRemove();
          } catch (err) {
            console.error('openRemove failed', err);
            // Last-resort fallback so REMOVE never soft-locks
            Game.decide('remove', ['spam']);
          }
        });
      }
      $('#btn-escalate').onclick = () => this.openEscalate();
      $('#btn-limit').onclick = () => Game.decide('limit_reach', []);
      $('#btn-note').onclick = () => this.openNote();
      $('#btn-warn').onclick = () => {
        Game.decide('warn', [], { warn: true });
      };

      $('#tool-rules').onclick = () => this.openRulebook();
      $('#tool-inspect').onclick = () => {
        Game.zoomOn = !Game.zoomOn;
        this.renderTweet(Game.current);
        this.toast(Game.zoomOn ? 'Inspect mode on' : 'Inspect mode off', 'partial');
      };
      $('#tool-history').onclick = () => this.openHistory();
      $('#tool-premium').onclick = () => this.openPremium();
      $('#tool-keywords').onclick = () => {
        Game.keywordsOn = !Game.keywordsOn;
        $('#tool-keywords').classList.toggle('is-active', Game.keywordsOn);
        this.renderTweet(Game.current);
      };
      $('#tool-bot').onclick = () => this.openBot();
      $('#btn-media-zoom').onclick = () => {
        Game.zoomOn = !Game.zoomOn;
        this.renderTweet(Game.current);
      };
      $('#btn-rest').onclick = () => Game.rest();
      $('#btn-grok').onclick = () => Game.followGrok();

      $$('.info-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const key = btn.dataset.info;
          this.showInfo(key);
        });
      });

      $$('[data-close]').forEach((el) => el.addEventListener('click', () => this.closeModal()));
      document.addEventListener('keydown', (e) => this.keys(e));
    },

    keys(e) {
      if (e.key === 'Escape') {
        this.closeModal();
        return;
      }
      if (Game.state !== GameStates.PLAYING) return;
      if (e.target.matches('input, textarea, button')) return;
      // Modal open: don't re-fire stamps
      if ($('#modal-root') && !$('#modal-root').hidden) return;
      const k = e.key.toLowerCase();
      if (k === 'a') { e.preventDefault(); Game.decide('approve', []); }
      if (k === 'x') { e.preventDefault(); this.openRemove(); }
      if (k === 'e') { e.preventDefault(); this.openEscalate(); }
      if (k === 'l') { e.preventDefault(); Game.decide('limit_reach', []); }
      if (k === 'n') { e.preventDefault(); this.openNote(); }
      if (k === 'w') { e.preventDefault(); Game.decide('warn', [], { warn: true }); }
      if (k === 'r') { e.preventDefault(); this.openRulebook(); }
      if (k === 'i') {
        e.preventDefault();
        Game.zoomOn = !Game.zoomOn;
        this.renderTweet(Game.current);
      }
      if (k === 'h') { e.preventDefault(); this.openHistory(); }
      if (k === 'p') { e.preventDefault(); this.openPremium(); }
      if (k === 'k') {
        e.preventDefault();
        Game.keywordsOn = !Game.keywordsOn;
        $('#tool-keywords').classList.toggle('is-active', Game.keywordsOn);
        this.renderTweet(Game.current);
      }
      if (k === 'b') { e.preventDefault(); this.openBot(); }
    },

    showInfo(key) {
      const text = Player.INFO_TEXTS[key] || 'No description.';
      const titles = {
        rules: 'Rulebook', inspect: 'Inspect de media', history: 'History',
        premium: 'Premium check', keywords: 'Keywords', bot: 'Bot score',
        rest: 'Walk break', approve: 'Approve', remove: 'Remove',
        escalate: 'Escalate', limit: 'Limit reach', note: 'Community Note', warn: 'Warn / Strike',
      };
      this.simpleModal(titles[key] || 'Info', text);
    },

    refreshContinue() {
      $('#btn-continue').disabled = !Game.hasSave();
    },

    on(event, payload) {
      switch (event) {
        case 'state': this.show(payload); break;
        case 'session': this.renderSessionBar(); break;
        case 'briefing': this.renderBriefing(payload); this.renderSessionBar(); break;
        case 'tweet': this.renderTweet(payload); this.updateHud(); this.startTimer(); break;
        case 'stats': this.updateHud(); this.renderSessionBar(); break;
        case 'decision': this.onDecision(payload); break;
        case 'stamp': this.stamp(payload.action); break;
        case 'toast': this.toast(payload.message || payload, payload.kind); break;
        case 'activity': this.renderActivity(); break;
        case 'report': this.renderReport(payload); break;
        case 'ending': this.renderEnding(payload); break;
        case 'tutorial': this.tutorial(payload); break;
        case 'queue_empty': this.emptyQueue(); break;
        case 'need_reasons': this.openRemove(payload); break;
        case 'need_escalate_target': this.openEscalate(); break;
        case 'need_note': this.openNote(); break;
        case 'modal': this.simpleModal(payload.title, payload.body); break;
        default: break;
      }
    },

    show(state) {
      const map = {
        title: 'screen-title', briefing: 'screen-briefing',
        playing: 'screen-desk', report: 'screen-report', ending: 'screen-ending',
      };
      $$('.screen').forEach((s) => { s.classList.remove('is-active'); s.hidden = true; });
      const el = document.getElementById(map[state] || map.title);
      if (el) { el.hidden = false; el.classList.add('is-active'); }
      if (state === 'title') this.refreshContinue();
      if (state !== 'playing') this.stopTimer();
      if (state === 'playing' || state === 'briefing' || state === 'report') this.renderSessionBar();
    },

    renderSessionPills() {
      // filled when player exists
    },

    renderSessionBar() {
      const p = Game.player;
      if (!p) return;
      const nikita = Content.getNikita();
      const av = Content.avatarPrompt(nikita.profilePicId || 'avatar_nikita');
      const avEl = $('#nikita-avatar');
      if (avEl) {
        this.fillPh(avEl, '#1d9bf0', '',
          '',
          `assets/profiles/${nikita.profilePicId || 'avatar_nikita'}.jpg`);
      }
      const trust = Player.capTotal(p.cap);
      const tEl = $('#session-trust');
      if (tEl) tEl.textContent = String(trust);

      // Inline pills on other screens
      ['session-briefing', 'session-report'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.innerHTML = `
          <div class="session-pill__av placeholder" style="width:36px;height:36px;border-radius:50%;background:#1d9bf0;font-size:9px"></div>
          <div>
            <strong>Nikita Bier</strong> <span class="session-bar__check" style="display:inline-flex;width:14px;height:14px;font-size:9px">✓</span><br/>
            <span style="color:var(--x-muted);font-size:12px">@nikitabier · Head of Product · Trust ${trust}</span>
          </div>`;
      });
    },

    renderBriefing({ day, config, player }) {
      $('#briefing-day').textContent = `DAY ${Utils.pad2(day)}`;
      $('#briefing-title').textContent = config.title || config.briefingTitleEs || `Day ${day}`;
      $('#briefing-from').textContent = 'From: ' + (config.briefingFrom || config.briefingVoice || 'Mesa');
      $('#briefing-body').textContent = config.briefing || config.briefingEs || '';
      const cap = Player.capTotal(player.cap);
      $('#briefing-meta').innerHTML = `
        <span class="chip">Queue: ${config.queueSize}</span>
        <span class="chip">Min quota: ${config.minQuota}</span>
        <span class="chip">Acc. target: ${Math.round((config.accuracyTarget || 0.7) * 100)}%</span>
        <span class="chip">Trust: ${cap}</span>
        <span class="chip">Cit: ${player.citations}/5</span>
        <span class="chip">Burnout: ${Math.round(player.burnout)}%</span>
      `;
      const ch = config.ruleChanges || [];
      const box = $('#briefing-changes');
      if (!ch.length) box.innerHTML = '<p><strong>Updates:</strong> no major changes.</p>';
      else {
        box.innerHTML = '<p><strong>Rulebook updates today:</strong></p><ul class="rule-updates">' +
          ch.map((c) => this.formatRuleChange(c)).join('') + '</ul>';
      }
    },

    /** Supports both schema styles: {type,titleEs,bodyEs,violationId} and {op,id,ids,text} */
    formatRuleChange(c) {
      if (!c || typeof c !== 'object') return '<li>Policy update</li>';
      const type = (c.type || c.op || 'update').toLowerCase();
      const title = c.titleEn || c.titleEs || c.title || '';
      const body = c.bodyEn || c.bodyEs || c.body || c.text || '';
      const rawIds = [];
      if (c.violationId) rawIds.push(c.violationId);
      if (c.id && c.id !== c.violationId) rawIds.push(c.id);
      if (Array.isArray(c.ids)) rawIds.push(...c.ids);
      const label = rawIds.length
        ? Rules.humanizeList(rawIds)
        : '';
      const typeLabel = ({
        add: 'NEW', enable: 'NEW', modify: 'CHANGED', tutorial: 'GUIDE',
        note: 'NOTE', disable: 'OFF', suspend: 'SUSPENDED', update: 'UPDATE',
      })[type] || 'UPDATE';

      if (title || body) {
        return `<li class="rule-updates__item">
          <span class="rule-updates__badge">${Utils.escapeHtml(typeLabel)}</span>
          ${label ? `<span class="rule-updates__policy">${Utils.escapeHtml(label)}</span> ` : ''}
          <strong>${Utils.escapeHtml(title || typeLabel)}</strong>
          ${body ? `<div class="rule-updates__body">${Utils.escapeHtml(body)}</div>` : ''}
        </li>`;
      }
      if (type === 'enable' || type === 'add') {
        return `<li><span class="rule-updates__badge">NEW</span> Enabled: <strong>${Utils.escapeHtml(label || 'policy')}</strong></li>`;
      }
      if (type === 'disable') {
        return `<li><span class="rule-updates__badge">OFF</span> Disabled: <strong>${Utils.escapeHtml(label || 'policy')}</strong></li>`;
      }
      if (type === 'modify') {
        return `<li><span class="rule-updates__badge">CHANGED</span> <strong>${Utils.escapeHtml(label || 'policy')}</strong> ${Utils.escapeHtml(body)}</li>`;
      }
      return `<li><span class="rule-updates__badge">${Utils.escapeHtml(typeLabel)}</span> ${Utils.escapeHtml(title || label || body || 'Policy update')}</li>`;
    },

    fillPh(el, color, title, desc, asset) {
      if (!el) return;
      el.style.backgroundColor = color || '#1e2732';
      el.style.backgroundImage = '';
      // No initials / category labels on top of photos
      el.innerHTML = '';
      if (desc && !asset) {
        el.innerHTML = `<span class="placeholder__label">${Utils.escapeHtml(desc)}</span>`;
      }
      if (asset) {
        const img = new Image();
        img.onload = () => {
          el.style.backgroundImage = `url("${asset}")`;
          el.style.backgroundSize = 'cover';
          el.style.backgroundPosition = 'center';
          el.innerHTML = '';
        };
        img.onerror = () => {
          if (desc) el.innerHTML = `<span class="placeholder__label">${Utils.escapeHtml(desc)}</span>`;
        };
        // cache-bust Nikita pfp when updated
        img.src = asset + (asset.includes('avatar_nikita') ? ('?v=' + Date.now()) : '');
      }
    },

    renderTweet(tw) {
      if (!tw) return;
      const empty = $('#desk-empty');
      if (empty) empty.hidden = true;
      const card = $('#tweet-card');
      if (card) card.hidden = false;
      const card = $('#tweet-card');
      card.classList.remove('is-removed', 'is-limited', 'is-approved', 'is-escalated');

      const u = tw._user || Content.getUser(tw.userId);
      const avId = u.profilePicId || 'avatar_001';
      this.fillPh($('#tw-avatar'), '#333', '',
        u.displayName || '',
        `assets/profiles/${avId}.jpg`);

      $('#tw-name').textContent = u.displayName || '—';
      $('#tw-handle').textContent = '@' + (u.username || 'user');
      $('#tw-time').textContent = tw.timestampLabel || 'ahora';
      $('#tw-badge').hidden = !(u.premium || u.verified);
      const partner = $('#tw-partner');
      partner.hidden = !tw.partnerTier;
      if (tw.partnerTier) partner.textContent = String(tw.partnerTier).toUpperCase();

      const hideKw = Game.player.confusionMode && Math.abs(Utils.hash(tw.id)) % 100 < 15;
      const kw = Game.keywordsOn && !hideKw ? (tw.keywordHits || []) : [];
      $('#tw-text').innerHTML = Utils.linkifyEntities(tw.text, kw, Game.keywordsOn);

      const wrap = $('#tw-media-wrap');
      if (tw.media || tw._media) {
        wrap.hidden = false;
        const mid = tw._media?.id || tw.media?.mediaId || 'media_001';
        this.fillPh($('#tw-media'), tw._media?.colorHint || '#1e2732',
          '',
          tw._media?.shortDescriptionEs || 'Tweet media',
          `assets/media/${mid}.jpg`);
        $('#tw-media').classList.toggle('is-zoom', Game.zoomOn);
        $$('.inspect-dot', wrap).forEach((d) => d.remove());
        if (Game.zoomOn && tw.inspectMarkers?.length) {
          tw.inspectMarkers.forEach((m, idx) => {
            const d = document.createElement('button');
            d.type = 'button';
            d.className = 'inspect-dot' + (Game.foundMarkers.has(idx) ? ' is-found' : '');
            d.style.left = (m.x * 100) + '%';
            d.style.top = (m.y * 100) + '%';
            d.onclick = (ev) => {
              ev.stopPropagation();
              Game.foundMarkers.add(idx);
              this.simpleModal('Inspect', m.finding || m.note || 'The endding.');
              d.classList.add('is-found');
            };
            wrap.appendChild(d);
          });
        }
      } else wrap.hidden = true;

      const m = tw.metrics || {};
      const I = window.Icons || {};
      $('#tw-metrics').innerHTML = `
        <span class="metric">${I.reply || ''} <strong>${Utils.formatCompact(m.replies)}</strong></span>
        <span class="metric">${I.repost || ''} <strong>${Utils.formatCompact(m.reposts)}</strong></span>
        <span class="metric">${I.like || ''} <strong>${Utils.formatCompact(m.likes)}</strong></span>
        <span class="metric">${I.views || ''} <strong>${Utils.formatCompact(m.views)}</strong></span>
        <span class="metric">${I.bookmark || ''} <strong>${Utils.formatCompact(m.bookmarks)}</strong></span>
      `;

      // Existing community notes on tweet
      this.renderNotes(tw);

      const replies = tw.repliesPreview || [];
      $('#tw-replies').innerHTML = replies.map((r) => `
        <div class="reply-row">
          <div class="reply-row__line" aria-hidden="true"></div>
          <div class="reply-row__body">
            <span class="reply-row__name">${Utils.escapeHtml(r.displayName || r.handle)}</span>
            <span class="reply-row__handle">@${Utils.escapeHtml(r.handle || '')}</span>
            <div class="reply-row__text">${Utils.escapeHtml(r.text || '')}</div>
            <span class="reply-row__likes">${r.likes || 0} likes</span>
          </div>
        </div>
      `).join('');

      // Status badges from decision visual (when re-showing)
      this.applyVisual(tw._decisionVisual);

      const dbg = $('#tw-debug');
      if (dbg) dbg.hidden = true;

      $('#st-id').textContent = tw.id + (tw._procedural ? ' · PROC' : '');
      $('#st-msg').textContent = 'Awaiting decision…';
      $('#action-fb').hidden = true;

      const grok = $('#grok-chip');
      if (tw._grok || Game.player.day >= 12) {
        grok.hidden = false;
        const s = Content.grokSuggestion(tw);
        const labels = {
          approve: 'APROBAR', remove: 'ELIMINAR', escalate: 'ESCALAR',
          limit_reach: 'LIMITAR', community_note: 'NOTE',
        };
        $('#grok-text').textContent = `${labels[s.action] || s.action} · ${Math.round(s.conf * 100)}% — ${s.note}`;
      } else grok.hidden = true;

      $('#tool-inspect').classList.toggle('is-active', Game.zoomOn);
      $('#tool-keywords').classList.toggle('is-active', Game.keywordsOn);
    },

    renderNotes(tw) {
      const nEl = $('#tw-notes');
      const existing = tw.communityNotes || [];
      const added = tw._decisionVisual?.noteText;
      const all = [...existing];
      if (added) all.push({ text: added, by: '@nikitabier' });
      if (!all.length) {
        nEl.hidden = true;
        nEl.innerHTML = '';
        return;
      }
      nEl.hidden = false;
      nEl.innerHTML = all.map((n) => `
        <div class="cnote">
          <div class="cnote__head">
            <span class="cnote__icon" data-icon="info"></span>
            <strong>Community Notes</strong>
          </div>
          <p class="cnote__body">${Utils.escapeHtml(n.text || n.body || n)}</p>
          ${n.by ? `<span class="cnote__by">${Utils.escapeHtml(n.by)}</span>` : ''}
        </div>
      `).join('');
      if (window.Icons && Icons.hydrate) Icons.hydrate(nEl);
    },

    applyVisual(visual) {
      const card = $('#tweet-card');
      const badges = $('#tw-status-badges');
      const dec = $('#tw-decision');
      if (!visual) {
        badges.innerHTML = '';
        dec.hidden = true;
        card.classList.remove('is-removed', 'is-limited', 'is-approved', 'is-escalated');
        return;
      }
      const bits = [];
      if (visual.approved) {
        bits.push('<span class="status-badge status-badge--ok">Visible</span>');
        card.classList.add('is-approved');
      }
      if (visual.removed) {
        bits.push('<span class="status-badge status-badge--bad">Removed</span>');
        card.classList.add('is-removed');
      }
      if (visual.limited) {
        bits.push('<span class="status-badge status-badge--limit">Limited visibility</span>');
        card.classList.add('is-limited');
      }
      if (visual.escalated) {
        bits.push(`<span class="status-badge status-badge--esc">Escalated → ${Utils.escapeHtml(visual.escalateTo || 'T&S')}</span>`);
        card.classList.add('is-escalated');
      }
      if (visual.noted) bits.push('<span class="status-badge status-badge--note">Community Note</span>');
      if (visual.warned) bits.push(`<span class="status-badge status-badge--warn">Strike ${visual.strikeCount || 1}/3</span>`);
      badges.innerHTML = bits.join('');
      dec.hidden = false;
      dec.innerHTML = `<strong>Decision:</strong> ${Utils.escapeHtml(visual.action)} · ${Utils.escapeHtml(visual.kind || '')}`;
    },

    onDecision(payload) {
      const { result, tweet, meta, toast } = payload;
      this.applyVisual(tweet._decisionVisual);
      this.renderNotes(tweet);
      const el = $('#action-fb');
      el.hidden = false;
      el.className = 'actions__fb';
      if (result.kind === 'correct' || result.kind === 'correct_escalate') el.classList.add('is-ok');
      else if (result.kind === 'partial') el.classList.add('is-partial');
      else el.classList.add('is-wrong');
      el.textContent = `${result.label} · ${result.pts >= 0 ? '+' : ''}${result.pts} pts${result.citations ? ' · +' + result.citations + ' cit.' : ''}`;
      $('#st-msg').textContent = toast || result.label;
      if (String(result.kind).includes('wrong')) {
        $('#tweet-card').classList.add('shake');
        setTimeout(() => $('#tweet-card').classList.remove('shake'), 400);
      }
      this.renderActivity();
    },

    emptyQueue() {
      const ds = Game.player && Game.player.dayState;
      const empty = $('#desk-empty');
      const card = $('#tweet-card');

      // Never show "quota met" unless the player truly finished enough posts
      if (!ds) {
        if (empty) empty.hidden = true;
        return;
      }

      const finishedQueue = Game.queueIndex >= Game.queue.length;
      const metQuota = ds.processed >= ds.minQuota;
      const can = Game.canEnd();

      // Still have posts to moderate — keep the tweet card, hide empty state
      if (!finishedQueue && Game.current) {
        if (empty) empty.hidden = true;
        if (card) card.hidden = false;
        this.updateHud();
        return;
      }

      if (card) card.hidden = true;
      if (empty) empty.hidden = false;

      if (metQuota && can) {
        $('#empty-title').textContent = finishedQueue
          ? 'Queue complete — quota met'
          : 'Quota met';
        $('#empty-body').innerHTML =
          `Processed <strong>${ds.processed}</strong> / quota <strong>${ds.minQuota}</strong>. ` +
          'Press <strong>End shift</strong> for the day report.';
      } else if (finishedQueue && !metQuota) {
        // Queue ran out short of quota — top up instead of lying
        $('#empty-title').textContent = 'Queue ran short';
        $('#empty-body').innerHTML =
          `Processed <strong>${ds.processed}</strong> / quota <strong>${ds.minQuota}</strong>. Loading more posts…`;
        // Refill so the player can finish the day honestly
        try {
          const extra = Content.buildDayQueue(Game.player.day, {
            ...Game.dayConfig,
            queueSize: Math.max(ds.minQuota - ds.processed, 4),
          });
          if (extra && extra.length) {
            Game.queue = Game.queue.concat(extra);
            Game.player.dayState.queueSize = Game.queue.length;
            empty.hidden = true;
            card.hidden = false;
            Game.showNext();
            this.updateHud();
            return;
          }
        } catch (err) {
          console.error(err);
        }
        $('#empty-body').innerHTML =
          `Processed <strong>${ds.processed}</strong> / quota <strong>${ds.minQuota}</strong>. ` +
          'Keep going when more posts arrive, or contact support.';
      } else {
        $('#empty-title').textContent = 'Keep moderating';
        $('#empty-body').innerHTML =
          `Processed <strong>${ds.processed}</strong> / quota <strong>${ds.minQuota}</strong>. ` +
          'End shift unlocks when the quota is met.';
        empty.hidden = true;
        if (card && Game.current) card.hidden = false;
      }
      this.updateHud();
      this.stopTimer();
    },

    updateHud() {
      const p = Game.player;
      if (!p) return;
      const ds = p.dayState;
      $('#hud-day').textContent = `DAY ${Utils.pad2(p.day)}`;
      if (ds) {
        $('#hud-queue-label').textContent = `Queue ${ds.processed}/${ds.queueSize}`;
        $('#hud-queue-fill').style.width = (ds.queueSize ? (ds.processed / ds.queueSize) * 100 : 0) + '%';
        $('#hud-quota').textContent = `Processed: ${ds.processed} / Quota ${ds.minQuota}`;
        const acc = ds.processed ? ds.effectiveCorrect / ds.processed : null;
        const a = $('#hud-acc');
        if (acc == null) a.textContent = 'ACC. —';
        else {
          a.textContent = `ACC. ${Math.round(acc * 100)}%`;
          a.style.color = acc >= 0.7 ? 'var(--approve)' : 'var(--remove)';
        }
        const can = Game.canEnd();
        $('#btn-end-shift').disabled = !can;
        $('#btn-end-shift').textContent = can ? 'End shift' : 'End shift (quota)';
      }
      const total = Player.capTotal(p.cap);
      $('#hud-cap-total').textContent = `CAP ${total}`;
      $('#hud-e').textContent = Math.round(p.cap.cap_elon);
      $('#hud-a').textContent = Math.round(p.cap.cap_ads);
      $('#hud-s').textContent = Math.round(p.cap.cap_speech);
      $('#hud-g').textContent = Math.round(p.cap.cap_gov);
      $('#hud-cit').textContent = `CIT ${p.citations}/5`;
      $('#hud-cit').style.color = p.citations >= 3 ? 'var(--remove)' : '';
      const bo = Math.round(p.burnout);
      $('#hud-bo').textContent = bo + '%';
      const fill = $('#hud-bo-fill');
      fill.style.width = bo + '%';
      fill.style.background = bo > 90 ? 'var(--remove)' : bo > 50 ? 'var(--note)' : 'var(--x-blue)';
    },

    renderActivity() {
      const list = $('#activity-log');
      if (!list || !Game.player) return;
      const log = Game.player.activityLog || [];
      list.innerHTML = log.slice(0, 12).map((e) => `
        <li>
          <span class="activity-log__id">${Utils.escapeHtml(e.tweetId || '')}</span>
          <span class="activity-log__act">${Utils.escapeHtml(e.action || '')}</span>
          <span class="activity-log__pts">${e.pts >= 0 ? '+' : ''}${e.pts ?? ''}</span>
        </li>
      `).join('') || '<li class="activity-log__empty">No actions yet</li>';
    },

    startTimer() {
      this.stopTimer();
      this.timer = setInterval(() => {
        if (Game.state !== GameStates.PLAYING || !Game.current) return;
        $('#timer-sec').textContent = Math.floor(Game.elapsed()) + 's';
      }, 200);
    },
    stopTimer() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
    },

    toast(message, kind) {
      const stack = $('#toast-stack');
      if (!stack || !message) return;
      const t = document.createElement('div');
      t.className = 'toast toast--' + (kind || 'info');
      if (kind === 'correct' || kind === 'correct_escalate') t.className = 'toast toast--ok';
      else if (kind === 'wrong' || kind === 'wrong_escalate') t.className = 'toast toast--bad';
      else if (kind === 'partial') t.className = 'toast toast--warn';
      t.textContent = message;
      stack.appendChild(t);
      setTimeout(() => {
        t.classList.add('is-out');
        setTimeout(() => t.remove(), 300);
      }, 3200);
    },

    stamp(action) {
      const map = {
        approve: ['APPROVED', 'approve'],
        remove: ['REMOVED', 'remove'],
        escalate: ['ESCALATED', 'escalate'],
        limit_reach: ['REACH↓', 'limit'],
        community_note: ['NOTE', 'note'],
        warn: ['STRIKE', 'warn'],
      };
      const [label, cls] = map[action] || [String(action).toUpperCase(), 'approve'];
      const fx = $('#stamp-fx');
      const mark = $('#stamp-mark');
      mark.textContent = label;
      mark.className = 'stamp-fx__mark is-' + cls;
      fx.hidden = false;
      setTimeout(() => { fx.hidden = true; }, 550);
    },

    openRemove(opts) {
      if (!Game.current || Game.state !== GameStates.PLAYING) {
        this.toast('No tweet in queue', 'wrong');
        return;
      }
      // Clear busy so confirm can always decide
      Game.busy = false;

      let options = [];
      try {
        options = Rules.getViolationOptions(Game.player.day) || [];
      } catch (err) {
        console.error(err);
      }
      if (!options.length) {
        const base = (Rules.getBaseRules && Rules.getBaseRules()) || [];
        options = base.map((r) => ({
          id: r.id,
          label: Rules.humanizeId ? Rules.humanizeId(r.id) : r.nameEs || r.id,
        }));
      }
      if (!options.length) {
        options = Object.keys(Rules.LABELS || { spam: 1, harassment: 1, hate_speech: 1 }).map((id) => ({
          id,
          label: Rules.humanizeId(id),
        }));
      }

      const pre = (opts && opts.preselect) || [];
      const body = document.createElement('div');
      body.className = 'remove-modal';
      const list = document.createElement('div');
      list.className = 'reasons-list';
      list.id = 'reasons-list';

      const lead = document.createElement('p');
      lead.className = 'modal-lead';
      lead.textContent = 'Select at least one reason. The tweet will be removed and the user gets a strike.';
      body.appendChild(lead);
      body.appendChild(list);

      options.forEach((o) => {
        const labelText = o.label || (Rules.humanizeId && Rules.humanizeId(o.id)) || o.nameES || o.id;
        const lab = document.createElement('label');
        const inp = document.createElement('input');
        inp.type = 'checkbox';
        inp.value = o.id;
        if (pre.includes(o.id)) inp.checked = true;
        const span = document.createElement('span');
        const strong = document.createElement('strong');
        strong.textContent = labelText;
        span.appendChild(strong);
        lab.appendChild(inp);
        lab.appendChild(span);
        list.appendChild(lab);
      });

      const foot = document.createElement('div');
      foot.className = 'remove-modal__foot';
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.className = 'btn btn--ghost';
      cancel.textContent = 'Cancel';
      cancel.addEventListener('click', () => this.closeModal());

      const ok = document.createElement('button');
      ok.type = 'button';
      ok.className = 'btn btn--danger';
      ok.textContent = 'Confirm removal';
      ok.addEventListener('click', () => {
        const sel = [...list.querySelectorAll('input[type="checkbox"]:checked')].map((i) => i.value);
        if (!sel.length) {
          this.toast('Pick at least one reason', 'wrong');
          return;
        }
        this.closeModal();
        Game.busy = false;
        Game.decide('remove', sel);
      });

      foot.appendChild(cancel);
      foot.appendChild(ok);
      this.openModal('Remove tweet — reasons', body, foot);
    },

    openEscalate() {
      const body = document.createElement('div');
      body.innerHTML = `<p class="modal-lead">Who do you escalate to? Resolution arrives in the end-of-day report.</p>
        <div class="escalate-choices" id="esc-choices"></div>`;
      const foot = document.createElement('div');
      const cancel = document.createElement('button');
      cancel.className = 'btn btn--ghost'; cancel.textContent = 'Cancel';
      cancel.onclick = () => this.closeModal();
      foot.append(cancel);
      this.openModal('Escalate case', body, foot);
      setTimeout(() => {
        const targets = [
          { to: 'Trust & Safety', primary: true },
          { to: 'Elon', primary: false },
          { to: 'Legal', primary: false },
        ];
        const box = $('#esc-choices', body);
        targets.forEach((t) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = t.primary ? 'btn btn--primary' : 'btn btn--ghost';
          b.textContent = t.to;
          b.onclick = () => {
            this.closeModal();
            Game.decide('escalate', [], { escalateTo: t.to });
          };
          box.appendChild(b);
        });
      }, 0);
    },

    openNote() {
      const body = document.createElement('div');
      body.innerHTML = `
        <p class="modal-lead">Write the Community Note (min 25 characters). Previewed in X style.</p>
        <textarea id="note-text" class="note-textarea" rows="4" maxlength="280" placeholder="Add context with open sources…"></textarea>
        <div class="note-count"><span id="note-len">0</span>/280 · min 25</div>
        <div class="cnote cnote--preview" id="note-preview" hidden>
          <div class="cnote__head"><span class="cnote__icon">ℹ</span><strong>Community Notes</strong></div>
          <p class="cnote__body" id="note-preview-body"></p>
          <span class="cnote__by">@nikitabier</span>
        </div>`;
      const foot = document.createElement('div');
      const cancel = document.createElement('button');
      cancel.className = 'btn btn--ghost'; cancel.textContent = 'Cancel';
      cancel.onclick = () => this.closeModal();
      const ok = document.createElement('button');
      ok.className = 'btn btn--primary'; ok.textContent = 'Publish note & decide';
      ok.onclick = () => {
        const text = ($('#note-text')?.value || '').trim();
        if (text.length < 25) {
          this.toast('Note needs at least 25 characters', 'wrong');
          return;
        }
        this.closeModal();
        Game.decide('community_note', [], { noteText: text });
      };
      foot.append(cancel, ok);
      this.openModal('Add Community Note', body, foot);
      setTimeout(() => {
        const ta = $('#note-text');
        const prev = $('#note-preview');
        const prevBody = $('#note-preview-body');
        const len = $('#note-len');
        ta?.addEventListener('input', () => {
          const v = ta.value;
          len.textContent = String(v.length);
          if (v.trim().length >= 10) {
            prev.hidden = false;
            prevBody.textContent = v;
          } else prev.hidden = true;
        });
        ta?.focus();
      }, 0);
    },

    openRulebook() {
      const book = Rules.getActiveRulebook(Game.player.day);
      const body = document.createElement('div');
      body.className = 'rulebook';
      body.innerHTML = `
        <input type="search" class="rulebook__search" id="rb-search" placeholder="Search rules…" />
        <div class="rulebook__tabs">
          <button type="button" class="rulebook__tab is-active" data-tab="v">Violations</button>
          <button type="button" class="rulebook__tab" data-tab="u">Updates</button>
          <button type="button" class="rulebook__tab" data-tab="f">FAQ</button>
        </div>
        <div class="rulebook__list" id="rb-list"></div>`;
      const render = (q) => {
        const rules = q ? Rules.searchRules(Game.player.day, q) : book.rules;
        const list = $('#rb-list', body);
        list.innerHTML = rules.map((r) => `
          <article class="rule-card ${r.isNew ? 'is-new' : ''} ${r.isModified ? 'is-mod' : ''}">
            <div class="rule-card__name">${Utils.escapeHtml(Rules.humanizeId(r.id) || r.nameEs || r.nameES || r.id)}</div>
            <div class="rule-card__row"><strong>Summary</strong> ${Utils.escapeHtml(r.summary || '—')}</div>
            <div class="rule-card__row"><strong>Remove</strong> ${Utils.escapeHtml(r.whenRemove || '—')}</div>
            <div class="rule-card__row"><strong>Escalate</strong> ${Utils.escapeHtml(r.whenEscalate || '—')}</div>
            <div class="rule-card__row"><strong>Approve</strong> ${Utils.escapeHtml(r.whenApprove || '—')}</div>
            ${r.extraText ? `<div class="rule-card__row"><strong>Today</strong> ${Utils.escapeHtml(r.extraText)}</div>` : ''}
          </article>`).join('') || '<p style="color:var(--x-muted)">No results.</p>';
      };
      this.openModal('X Rules — rulebook', body, null, true);
      setTimeout(() => {
        render('');
        $('#rb-search', body)?.addEventListener('input', (e) => render(e.target.value));
        $$('.rulebook__tab', body).forEach((tab) => {
          tab.onclick = () => {
            $$('.rulebook__tab', body).forEach((t) => t.classList.remove('is-active'));
            tab.classList.add('is-active');
            const list = $('#rb-list', body);
            if (tab.dataset.tab === 'v') render($('#rb-search', body)?.value || '');
            else if (tab.dataset.tab === 'u') {
              list.innerHTML = '<ul class="rule-updates" style="color:var(--x-muted);font-size:13px;list-style:none;padding:0">' +
                ((book.changes || []).length
                  ? book.changes.map((c) => this.formatRuleChange(c)).join('')
                  : '<li>No documented changes today.</li>') + '</ul>';
            } else {
              list.innerHTML = `<div style="color:var(--x-muted);font-size:13px;line-height:1.5">
                <p><strong>Is limit reach censorship?</strong> In-game it is brand safety. In reality… eternal debate.</p>
                <p><strong>Escalate to Elon?</strong> Sometimes correct. Sometimes career-limiting.</p>
                <p>Current session: <strong>@nikitabier</strong> · Head of Product.</p>
              </div>`;
            }
          };
        });
      }, 0);
    },

    openHistory() {
      const tw = Game.current;
      if (!tw) return;
      const hist = tw.historySnippet || [];
      const strikes = Player.getStrikes(Game.player, tw.userId);
      const body = document.createElement('div');
      body.innerHTML = `<p style="color:var(--x-muted)">@${Utils.escapeHtml(tw._user?.username || '')} · session strikes: <strong>${strikes}/3</strong> · base strikes: ${tw._user?.strikes ?? 0}</p>
        <ul class="history-list">${hist.length ? hist.map((h) =>
          `<li>${Utils.escapeHtml(h.text || h.captionShort || '—')}<br/><small style="color:var(--x-muted)">${Utils.escapeHtml(h.outcome || h.state || '')}</small></li>`
        ).join('') : '<li>No history.</li>'}</ul>`;
      this.openModal('User history', body);
    },

    openPremium() {
      const u = Game.current?._user;
      if (!u) return;
      this.simpleModal('Premium check',
        `Cuenta: @${u.username}\nPremium / check: ${u.premium || u.verified ? 'YES' : 'NO'}\nFollowers: ${Utils.formatCompact(u.followers)}\nBio: ${u.bio || '—'}\nSession strikes: ${Player.getStrikes(Game.player, u.id)}/3\n\nPremium is not above the rulebook… unless political capital says otherwise.`);
    },

    openBot() {
      const tw = Game.current;
      if (!tw) return;
      const score = Math.round((tw.botScore > 1 ? tw.botScore / 100 : tw.botScore) * 100);
      this.simpleModal('Bot score',
        `Heuristic score: ${score}%\n${score > 70 ? 'Strong automation / farm signals.' : score > 40 ? 'Mixed signals.' : 'Apparently human behavior.'}\n\nNot an automatic verdict.`);
    },

    confirmEnd() {
      if (!Game.canEnd()) {
        this.toast('Process at least the minimum quota before ending the shift', 'wrong');
        return;
      }
      const rem = Game.queue.length - Game.queueIndex;
      if (rem > 0) {
        const body = document.createElement('div');
        body.innerHTML = `<p>Remaining <strong>${rem}</strong> tweets. Skipping: −5 pts and +1 burnout each.</p>`;
        const foot = document.createElement('div');
        const c = document.createElement('button');
        c.className = 'btn btn--ghost'; c.textContent = 'Stay in queue';
        c.onclick = () => this.closeModal();
        const ok = document.createElement('button');
        ok.className = 'btn btn--primary'; ok.textContent = 'Skip & end shift';
        ok.onclick = () => { this.closeModal(); Game.endShift(true); };
        foot.append(c, ok);
        this.openModal('End shift', body, foot);
      } else Game.endShift(false);
    },

    renderReport(ds) {
      const p = Game.player;
      $('#report-day').textContent = `Day ${ds.day} · ${Rules.getDayConfig(ds.day).title || ''}`;
      const acc = Math.round((ds.accuracy || 0) * 100);
      const total = Player.capTotal(p.cap);
      $('#report-grid').innerHTML = `
        <div class="report-stat"><span class="report-stat__label">Accuracy</span><span class="report-stat__value ${acc >= 70 ? 'is-good' : 'is-bad'}">${acc}%</span></div>
        <div class="report-stat"><span class="report-stat__label">Points</span><span class="report-stat__value">${ds.pointsEarned + (ds.speedDayBonus || 0)}</span></div>
        <div class="report-stat"><span class="report-stat__label">Trust / Cap. total</span><span class="report-stat__value">${total}</span></div>
        <div class="report-stat"><span class="report-stat__label">Elon / Ads / Speech / Gov</span><span class="report-stat__value" style="font-size:14px">${Math.round(p.cap.cap_elon)} / ${Math.round(p.cap.cap_ads)} / ${Math.round(p.cap.cap_speech)} / ${Math.round(p.cap.cap_gov)}</span></div>
        <div class="report-stat"><span class="report-stat__label">Citations (day / total)</span><span class="report-stat__value ${p.citations >= 3 ? 'is-warn' : ''}">+${ds.citationsGained + ds.accuracyPenaltyCit} / ${p.citations}</span></div>
        <div class="report-stat"><span class="report-stat__label">Burnout</span><span class="report-stat__value ${p.burnout > 70 ? 'is-bad' : ''}">${Math.round(p.burnout)}%</span></div>
        <div class="report-stat"><span class="report-stat__label">Processed / quota / skipped</span><span class="report-stat__value">${ds.processed} / ${ds.minQuota} / ${ds.skipped}</span></div>
        <div class="report-stat"><span class="report-stat__label">Avg time</span><span class="report-stat__value">${(ds.avgTimeSec || 0).toFixed(1)}s</span></div>
      `;
      const escBox = $('#report-escalations');
      if (ds.escalationResolutions?.length) {
        escBox.hidden = false;
        escBox.innerHTML = '<h4>Escalation resolutions</h4><ul>' +
          ds.escalationResolutions.map((l) => `<li>${Utils.escapeHtml(l)}</li>`).join('') + '</ul>';
      } else escBox.hidden = true;

      $('#report-note').textContent = ds.note || '';

      const mail = $('#report-mail');
      mail.hidden = true;
      mail.innerHTML = '';
      const events = (window.XPleaseData.EVENTS && window.XPleaseData.EVENTS.specialEvents) || [];
      const mails = events.filter((e) => Number(e.day) === p.day && (e.type === 'choice_mail' || e.type === 'mail'));
      if (mails.length) {
        mail.hidden = false;
        mails.forEach((m) => {
          const wrap = document.createElement('div');
          wrap.innerHTML = `<h4>${Utils.escapeHtml(m.titleEs || m.title || 'Message')}</h4><p>${Utils.escapeHtml(m.bodyES || m.bodyEs || m.body || '')}</p>`;
          if (m.choices) {
            const ch = document.createElement('div');
            ch.className = 'report-mail__choices';
            m.choices.forEach((c) => {
              const b = document.createElement('button');
              b.className = 'btn btn--small';
              b.textContent = c.labelES || c.label;
              b.onclick = () => {
                Game.applyMailChoice(c);
                ch.querySelectorAll('button').forEach((x) => { x.disabled = true; });
                this.toast('Response logged', 'partial');
              };
              ch.appendChild(b);
            });
            wrap.appendChild(ch);
          }
          mail.appendChild(wrap);
        });
      }
      $('#btn-next-day').textContent = p.day >= 14 ? 'See contract outcome' : 'Continue to next day';
      this.renderSessionBar();
    },

    renderEnding(ending) {
      if (!ending) ending = { titleEs: 'The end', epilogueEs: 'Session ended.' };
      $('#ending-title').textContent = ending.titleEs || ending.nameES || ending.id;
      $('#ending-body').textContent = ending.epilogueEs || ending.epilogue || '';
      const p = Game.player;
      const stats = [
        `Day ${p.day}`,
        `Trust ${Player.capTotal(p.cap)}`,
        `Cit ${p.citations}`,
        `BO ${Math.round(p.burnout)}%`,
        `Pts ${p.scoreTotal}`,
      ];
      $('#ending-stats').innerHTML = stats.map((s) => `<span class="chip">${Utils.escapeHtml(s)}</span>`).join('');
    },

    tutorial(text) {
      const el = $('#tutorial-hint');
      if (!text) { el.hidden = true; return; }
      el.hidden = false;
      el.textContent = text;
    },

    simpleModal(title, text) {
      const body = document.createElement('div');
      body.innerHTML = `<p style="white-space:pre-wrap;margin:0;color:var(--x-muted);line-height:1.55">${Utils.escapeHtml(text)}</p>`;
      const foot = document.createElement('div');
      const ok = document.createElement('button');
      ok.className = 'btn btn--primary'; ok.textContent = 'Got it';
      ok.onclick = () => this.closeModal();
      foot.append(ok);
      this.openModal(title, body, foot);
    },

    openModal(title, bodyNode, footNode, wide) {
      $('#modal-title').textContent = title;
      const body = $('#modal-body');
      body.innerHTML = '';
      if (typeof bodyNode === 'string') body.innerHTML = bodyNode;
      else if (bodyNode) body.appendChild(bodyNode);
      const foot = $('#modal-foot');
      foot.innerHTML = '';
      if (footNode) {
        if (typeof footNode === 'string') foot.innerHTML = footNode;
        else foot.appendChild(footNode);
      }
      $('.modal').classList.toggle('modal--wide', !!wide);
      $('#modal-root').hidden = false;
    },
    closeModal() { $('#modal-root').hidden = true; },
  };

  g.UI = UI;
})(window);
