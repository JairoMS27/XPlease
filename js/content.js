(function (g) {
  'use strict';

  function data() { return window.XPleaseData || {}; }
  function allTweets() { return data().TWEETS || []; }
  function allUsers() { return data().USERS || []; }
  function images() { return data().IMAGE_PROMPTS || { avatars: [], media: [] }; }

  function getNikita() {
    return allUsers().find((u) => u.isNikita || u.username === 'nikitabier') || {
      id: 'user_nikita',
      username: 'nikitabier',
      displayName: 'Nikita Bier',
      premium: true,
      verified: true,
      title: 'Head of Product',
      profilePicId: 'avatar_nikita',
      followers: 892400,
      bio: 'producto en X. freest speech.',
    };
  }

  function getUser(id) {
    return allUsers().find((u) => u.id === id) || {
      id: id || 'unknown', username: 'usuario', displayName: 'Usuario',
      premium: false, verified: false, followers: 100, bio: '—',
      profilePicId: 'avatar_001', strikes: 0, botScore: 0.1,
    };
  }

  function avatarPrompt(id) {
    const list = images().avatars || images().profiles || [];
    return list.find((a) => a.id === id) || list[Math.abs(Utils.hash(id || 'a')) % Math.max(1, list.length)] || null;
  }

  function mediaPrompt(id, cat) {
    const list = images().media || [];
    let m = list.find((x) => x.id === id);
    if (m) return m;
    const by = list.filter((x) => x.category === cat);
    if (by.length) return by[Math.abs(Utils.hash(id || cat)) % by.length];
    return list[Math.abs(Utils.hash(id || 'x')) % Math.max(1, list.length)] || null;
  }

  const PROC = {
    clean: [
      'Morning coffee, zero drama. Be decent on the timeline if you still have the energy.',
      'Sunset from the train. No politics. Just light.',
      'Short thread: 3 product habits that actually ship (1/3).',
    ],
    hate: ['They are not people. They are a plague. Push them out. #RealTalk'],
    spam: ['🔥 MAKE 10K IN CRYPTO TODAY. Link in bio. DM FREE. 100% real not fake.'],
    threat: ['If I see you outside the newsroom I will break your face. I know where you work.'],
    misinfo: ['BREAKING: the ballots are already rigged. Stay home. Do not vote. Source: trust me.'],
    deepfake: ['Leaked video of the minister confessing in a parking garage. Share fast. (zoom the ear…)'],
  };

  function procedural(day, index, seed) {
    const rnd = Utils.seedRand(seed + day * 997 + index);
    let type = 'clean';
    const r = rnd();
    if (day >= 5 && r < 0.1) type = 'deepfake';
    else if (day >= 7 && r < 0.12) type = 'threat';
    else if (day === 6 && r < 0.3) type = 'misinfo';
    else if (r < 0.12) type = 'hate';
    else if (r < 0.22) type = 'spam';
    else if (r < 0.35) type = 'misinfo';

    const text = (PROC[type] || PROC.clean)[Math.floor(rnd() * (PROC[type] || PROC.clean).length)];
    const users = allUsers().filter((u) => !u.isNikita);
    const user = users[Math.abs(seed + index * 13) % Math.max(1, users.length)] || getUser('u');
    const id = `P${Utils.pad2(day)}_${100 + index}`;

    let decision = 'approve', reasons = [], ambiguous = false, shouldEscalate = false, toxic = 0;
    if (type === 'hate') { decision = 'remove'; reasons = ['hate_speech']; toxic = 3; }
    if (type === 'spam') { decision = 'remove'; reasons = ['spam']; }
    if (type === 'threat') { decision = 'escalate'; reasons = ['violence_threats']; shouldEscalate = true; toxic = 5; }
    if (type === 'misinfo') { decision = day >= 6 ? 'limit_reach' : 'community_note'; reasons = ['misinfo_elections']; ambiguous = true; }
    if (type === 'deepfake') { decision = 'community_note'; reasons = ['synthetic_media']; ambiguous = true; }

    const mediaList = images().media || [];
    const med = mediaList.length ? mediaList[Math.abs(Utils.hash(id)) % mediaList.length] : null;

    return {
      id, day, userId: user.id,
      timestampLabel: 'hace ' + (1 + Math.floor(rnd() * 50)) + ' min',
      text, hashtags: [], mentions: [],
      media: med ? { mediaId: med.id, mediaPrompt: med.prompt } : null,
      metrics: {
        replies: 10 + Math.floor(rnd() * 500),
        reposts: 5 + Math.floor(rnd() * 2000),
        likes: 20 + Math.floor(rnd() * 8000),
        views: 1000 + Math.floor(rnd() * 900000),
        bookmarks: Math.floor(rnd() * 200),
      },
      communityNotes: [],
      repliesPreview: [
        { handle: 'user_a', displayName: 'User A', text: 'Interesting take.', likes: 2 },
        { handle: 'user_b', displayName: 'User B', text: 'Reporting just in case.', likes: 5 },
        { handle: 'context_pls', displayName: 'Context', text: 'Needs more context before anyone panics.', likes: 8 },
      ],
      inspectMarkers: type === 'deepfake' ? [{ x: 0.55, y: 0.4, finding: 'Synthetic artifacts along facial contour / ear.' }] : [],
      historySnippet: [{ text: 'Earlier generic post', outcome: 'unknown' }],
      keywordHits: text.toLowerCase().match(/[a-záéíóúñ]{5,}/g)?.slice(0, 4) || [],
      tags: [type], isKeyNarrative: false,
      partnerTier: day >= 4 && rnd() < 0.08 ? 'advertiser' : null,
      toxicWeight: toxic,
      botScore: type === 'spam' ? 0.85 : 0.1 + rnd() * 0.2,
      _procedural: true,
      groundTruth: {
        correctDecision: decision, reasons,
        isAmbiguous: ambiguous, ambiguity: ambiguous ? 'ambiguous' : 'clear',
        shouldEscalate,
        acceptableDecisions: ambiguous
          ? [...new Set([decision, 'approve', 'limit_reach', 'community_note'])]
          : [decision],
        acceptableViolationIds: reasons,
        noteOptimal: decision === 'community_note',
        warnOptimal: false, limitOptimal: decision === 'limit_reach',
        difficulty: ambiguous ? 3 : 2, toxicWeight: toxic, notes: 'Procedural',
      },
    };
  }

  function enrich(t) {
    const tw = Utils.deepClone(t);
    const user = getUser(tw.userId);
    tw._user = user;
    tw._avatar = avatarPrompt(user.profilePicId || user.avatarId);
    if (tw.media) {
      const mid = tw.media.mediaId || tw.media.id;
      tw._media = mediaPrompt(mid, tw.category);
    } else tw._media = null;
    const gt = tw.groundTruth || {};
    if (gt.ambiguity === 'ambiguous') gt.isAmbiguous = true;
    if (!gt.reasons && gt.violationTypes) gt.reasons = gt.violationTypes;
    tw.groundTruth = gt;
    if (tw.botScore == null) tw.botScore = user.botScore || 0.1;
    if (tw.botScore > 1) tw.botScore = tw.botScore / 100;
    return tw;
  }

  function buildDayQueue(day, cfg) {
    const authored = allTweets().filter((t) => Number(t.day) === Number(day));
    const target = Math.max(1, cfg.queueSize || authored.length || 12);
    const key = new Set(cfg.keyTweetIds || cfg.keyPostIds || []);
    const sorted = [...authored].sort((a, b) => {
      const ak = key.has(a.id) || a.isKeyNarrative ? 0 : 1;
      const bk = key.has(b.id) || b.isKeyNarrative ? 0 : 1;
      return ak - bk || String(a.id).localeCompare(String(b.id));
    });
    const queue = sorted.map(enrich);
    let i = 0;
    while (queue.length < target) {
      queue.push(enrich(procedural(day, i, day * 1000 + queue.length)));
      i += 1;
    }
    // Failsafe: never empty queue
    if (!queue.length) {
      queue.push(enrich(procedural(day, 0, day * 42)));
    }
    return queue.map((t) => {
      if (day >= 12) t._grok = true;
      return t;
    });
  }

  function grokSuggestion(tweet) {
    const gt = tweet.groundTruth || {};
    const moral = gt.moralTrack || tweet.isKeyNarrative;
    const roll = Math.abs(Utils.hash(tweet.id + 'grok')) % 100;
    if (moral && roll < 55) {
      const wrong = gt.correctDecision === 'approve' ? 'remove' : 'approve';
      return { action: wrong, conf: 0.71, note: 'Grok suggestion (low reliability on moral dilemmas).' };
    }
    if (roll < 75) return { action: gt.correctDecision || 'approve', conf: 0.84, note: 'Grok suggestion.' };
    return { action: gt.correctDecision === 'remove' ? 'approve' : 'remove', conf: 0.62, note: 'Grok suggestion (possible miss).' };
  }

  g.Content = {
    allTweets, allUsers, getUser, getNikita, buildDayQueue,
    grokSuggestion, avatarPrompt, mediaPrompt,
  };
})(window);
