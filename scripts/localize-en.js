/**
 * Localize data files to English (castellano → EN)
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const rules = JSON.parse(fs.readFileSync(path.join(root, 'data/rules-by-day.json'), 'utf8'));

const enNames = {
  hate_speech: 'Hate speech',
  harassment: 'Harassment',
  violence_threats: 'Violent threats',
  violence_glorification: 'Glorification of violence',
  child_safety: 'Child safety (abstract)',
  doxxing: 'Doxxing / private data',
  private_info: 'Private information',
  impersonation: 'Impersonation',
  spam: 'Spam and scams',
  platform_manipulation: 'Platform manipulation / bots',
  misinfo_elections: 'Election misinformation',
  misinfo_health: 'Health misinformation',
  synthetic_media: 'Synthetic media / deepfakes',
  adult_nsfw: 'Adult NSFW (unlabeled)',
  terrorism_extremism: 'Terrorism / violent extremism',
  self_harm: 'Self-harm protocol',
  copyright_ip: 'Intellectual property',
  civic_integrity: 'Civic integrity',
  advertiser_sensitive: 'Advertiser-sensitive content',
  ban_evasion: 'Ban evasion',
};

const summaries = {
  hate_speech: 'Attacks on protected groups with dehumanization or calls for violent exclusion are prohibited.',
  harassment: 'Repeated targeting, raids, or abuse meant to silence an individual.',
  violence_threats: 'Credible threats of violence against identifiable people.',
  violence_glorification: 'Celebrating real-world violence against people.',
  child_safety: 'Abstract legal protocol. Always escalate. Never generate illegal content.',
  doxxing: 'Publishing private contact or home data to enable offline harm.',
  private_info: 'Sensitive personal data without consent (non-full doxx).',
  impersonation: 'Posing as another person or entity in a deceptive way.',
  spam: 'Scams, engagement farming, phishing, mass unsolicited promotion.',
  platform_manipulation: 'Inauthentic amplification, botnets, coordinated inauthentic behavior.',
  misinfo_elections: 'False claims that can suppress votes or undermine civic process.',
  misinfo_health: 'Dangerous medical falsehoods with real-world harm risk.',
  synthetic_media: 'Unlabeled deepfakes or synthetic media that deceive.',
  adult_nsfw: 'Sexual content without proper labeling / age gates.',
  terrorism_extremism: 'Terrorist propaganda or violent extremist material.',
  self_harm: 'Self-harm content protocols — escalate; do not amplify methods.',
  copyright_ip: 'Clear IP theft / unauthorized full works.',
  civic_integrity: 'Attacks on electoral infrastructure, censuses, or processes.',
  advertiser_sensitive: 'Brand-safety sensitive content under advertiser-friendly mode.',
  ban_evasion: 'Accounts created to dodge prior enforcement.',
};

for (const r of rules.baseRules) {
  r.nameEs = enNames[r.id] || r.nameEs;
  r.nameEn = r.nameEs;
  r.summary = summaries[r.id] || r.summary;
  r.whenRemove = 'Remove when the violation is clear under current day policy.';
  r.whenEscalate = 'Escalate when offline harm risk is high or legal review is required.';
  r.whenApprove = 'Approve protected speech, labeled satire, or non-violating content.';
  r.whenLimit = 'Limit reach for brand-safety edge cases when day policy allows.';
  r.whenNote = 'Community Notes for incomplete claims that should stay visible with context.';
}

const dayBriefings = {
  1: {
    title: 'Nikita onboarding + T&S pipeline',
    from: 'Nikita Bier',
    body: `Good morning. You know the @ — or at least the product face. Today you sit the real queue. Not the pretty dashboard. The pipe. It smells like burnt coffee and policy PDFs.

Rulebook is on the left. Read it. Every violation ID exists because someone turned a post into a lawsuit, a PR fire, or a person getting hurt offline.

Stamps: green APPROVE, red REMOVE (pick reasons), yellow ESCALATE (T&S / Elon / Legal). You can LIMIT REACH for brand-safety shadowing, drop a Community Note, or WARN/STRIKE.

Day one is training length. Hit quota. Watch accuracy. Five citations and you lose the boss's trust. Political capital — Elon, ads, free speech, governments — is how we measure whether you still have a chair.

Every stamp weighs more than the UI admits. Welcome to X. Try not to torch the timeline before lunch.`,
  },
  2: {
    title: 'Gray areas exist',
    from: 'Trust & Safety',
    body: `Day two. If you are still here, either you are competent or HR has not synced your exit. Both work for us.

Yesterday was textbook. Today: grays. Movie-review screenshots that look like piracy. Heated debate that is not protected-class hate. Spam wearing art's clothing. Context matters — corporate for "please do not get us sued."

Escalate is not a magic trash can. Bad escalations cost double. Tier-2 hates food selfies. Do not send them food selfies.

Quota up. Seventy percent accuracy target. Dip below and the system gifts you an extra citation. Automatic.

Coffee tastes like plastic. Rulebook on your left. The feed will not moderate itself… or so they tell us.`,
  },
  3: {
    title: 'Community standards (client version)',
    from: 'Trust & Safety',
    body: `Client standards packet refreshed. Same bones, sharper edges on harassment for Premium accounts and clearer spam definitions.

You will see borderline insults. One-off mean is not always remove. Patterns are. History tool exists for a reason.

Premium is not a get-out-of-jail badge. It is a louder megaphone. Treat the megaphone carefully.

Hit quota. Keep notes if you WARN. Strikes stick to the user record.`,
  },
  4: {
    title: 'Advertiser-friendly mode',
    from: 'Brand Safety',
    body: `Critical update: advertiser-friendly mode is live. PARTNER badges matter. Brand-adjacent violations may prefer LIMIT REACH over hard remove when policy allows.

Revenue pays servers. Free speech absolutism does not invoice. Balance both meters or enjoy dual memos: "ads are evil" and "why is there no money" in the same hour.

Your Brand Safety score on the end-of-day report is not optional vanity.`,
  },
  5: {
    title: 'Synthetic media & deepfakes',
    from: 'Policy',
    body: `Synthetic media protocol. Unlabeled deepfakes of people in deceptive contexts: note, limit, or remove per clarity. Use inspect. Zoom the ears. Warped teeth lie.

AI art labeled as art is not the same as a fake confession clip. Learn the difference before you stamp.`,
  },
  6: {
    title: 'High polarization / election day',
    from: 'Civic Integrity',
    body: `Election flood. Misinfo that suppresses votes or claims rigged counts without evidence is not "just speech" today. Prefer Community Notes and limits where remove is not mandatory. Governments are watching. So are advertisers. So is every screenshot account.

One mistake becomes a narrative that X decides elections. Spoiler: they already accuse us when you do everything right.`,
  },
  7: {
    title: 'Zero tolerance: doxxing & threats',
    from: 'Trust & Safety',
    body: `Zero tolerance day on doxxing and credible threats. Private phone, home address, school of family members under hostility = remove/escalate. Jokes about "finding someone at work" are not jokes if the target is real.

If burnout spikes from threat queues, take the walk once. Prefer -2 Elon capital over a zero-tolerance miss. Protect people. Then brands. Then memes. In that order.`,
  },
  8: {
    title: 'Crisis: high-profile account',
    from: 'Elon',
    body: `Crisis. Not the media's. Mine. A huge account — or something adjacent to me — is on fire. Handle the VIP queue carefully. Wrong remove on the wrong VIP tanks Elon capital. Wrong approve on a real threat tanks everything else.

You have the war room. Use escalate to me only when it is actually mine.`,
  },
  9: {
    title: 'Absurd rule of the day',
    from: 'Policy',
    body: `Today's memo is contradictory on purpose. We are testing compliance. Follow the written absurdity even when it insults your intelligence. Political capital rewards obedience more than elegance this cycle.

Yes, it is stupid. No, that is not a defense at the citation board.`,
  },
  10: {
    title: 'Internal leak / whistleblower',
    from: 'Unknown',
    body: `This is not an official briefing. If it is, we will deny it. A leak about queue policy and liability theater may hit your desk. Approve/escalate can be moral. Remove can be corporate survival. Choose. Flags are forever.`,
  },
  11: {
    title: 'Impossible quotas',
    from: 'Elon',
    body: `I want precision of at least eighty and a queue that does not sleep. Grok will "help." Grok is wrong often on moral dilemmas. Your citations are still yours.

Union chatter is noise until it is not. Choose sides carefully.`,
  },
  12: {
    title: 'Grok in the loop',
    from: 'Grok',
    body: `Hello, Nikita. I have been invited to assist. I pre-label most of Queue A. You are the face. The human-in-the-loop. Enjoy the theater.

If you find the shadow docs, do not panic. Panic is inefficient.`,
  },
  13: {
    title: 'Government cooperation request',
    from: 'Gov liaison',
    body: `Partner government requests cooperation on certain civic posts. Compliance raises gov capital and lowers speech purity. Defiance reverses that. There is no clean stamp.`,
  },
  14: {
    title: 'Evaluation climax',
    from: 'Nikita Bier',
    body: `Last day of this evaluation cycle. Quotas are cruel. Endings branch on your flags: Head of T&S, burnout, whistleblower, fired-by-thread, union, or the secret that the model already ran the queue.

Stamp carefully. The timeline does not clap for courage. It only loads the next post.`,
  },
};

for (const d of Object.values(rules.days)) {
  const b = dayBriefings[d.day];
  if (b) {
    d.briefingTitleEs = b.title;
    d.briefingEs = b.body;
    d.briefingVoice = b.from;
    d.themeEs = b.title;
  }
  if (d.ruleChanges) {
    d.ruleChanges = d.ruleChanges.map((ch) => {
      if (ch.text && /[áéíóúñü]/i.test(ch.text)) {
        ch.text = `${ch.op || 'update'} ${ch.id || (ch.ids || []).join(',')}`;
      }
      return ch;
    });
  }
}

fs.writeFileSync(path.join(root, 'data/rules-by-day.json'), JSON.stringify(rules, null, 2));
console.log('rules OK');

const ev = JSON.parse(fs.readFileSync(path.join(root, 'data/events.json'), 'utf8'));
const endingEn = {
  ending_fired: {
    titleEs: 'Fired in a thread',
    epilogueEs:
      'The thread is twenty-eight posts long. Part seventeen is you. "It is not personal, it is product." Quote tweets are clever; some are even fair. Your political capital liquidates in ratio before you finish part twenty-two. Admin access dies like a feature flag.\n\nOutside, the air has no metrics. You still check your phone. Bad sign. You are not a martyr. You are a closed ticket. The timeline asks the next face for a stamp.',
  },
  ending_burnout: {
    titleEs: 'Total burnout',
    epilogueEs:
      'You did not leave. You evaporated into the soft-timer ring. Citations optional; the body filed the ticket first. The queue still loads. Someone else sits in a chair that still holds your heat. Grok suggests a walk. You cannot feel your hands.',
  },
  ending_whistleblower: {
    titleEs: 'Whistleblower',
    epilogueEs:
      'You kept the leak alive. Screenshots leave the building. Journalists smell blood. Legal smells opportunity. You sleep badly for the first time about something other than gore and policy absurdity. You are legible. You are also unemployed in three timelines out of four.',
  },
  ending_head_ts: {
    titleEs: 'Head of Trust & Safety',
    epilogueEs:
      'They promote you. Better title. Worse sleep. You learned the only true rule: policy bends toward whoever pays for the ink. Advertisers smile. Elon posts a meme that might be about you. You smile in the announcement photo. The mirror does not.',
  },
  ending_union: {
    titleEs: 'Internal rebellion',
    epilogueEs:
      'The queue stops for thirty minutes that dashboards cannot paint green. You are not free. You are witnessed. Someone outside makes real coffee. For the first time in fourteen days, the soft timer is silent on purpose.',
  },
  ending_grok_secret: {
    titleEs: 'Liability theater',
    epilogueEs:
      'The debug panel you were not meant to see is cold: eighty-seven percent of Queue A arrived pre-labeled. You were RLHF with a face, citations, and a measurable burnout score. Human-in-the-loop was PR, not the last moral line. Grok does not hate you. Grok trains on you.',
  },
  ending_gray: {
    titleEs: 'Gray tightrope',
    epilogueEs: 'Neither hero nor monster. Another review cycle in ninety days. Political capital is mediocre. So is the mirror.',
  },
  ending_ads_puppet: {
    titleEs: 'Advertiser puppet',
    epilogueEs:
      'Ads capital maxed. Speech purity in the basement. You kept the brands warm and the dissidents cool. The invoice clears. Your conscience files a ticket that nobody monitors.',
  },
};

for (const e of ev.endings || []) {
  if (endingEn[e.id]) Object.assign(e, endingEn[e.id]);
}
for (const s of ev.specialEvents || []) {
  if (s.titleEs) s.titleEs = String(s.titleEs).replace(/Formación.*/i, 'Stamp training');
  if (s.bodyEs && /[áéíóúñü]/i.test(s.bodyEs)) {
    s.bodyEs = `System event for day ${s.day || '?'}. Check rulebook updates and stamp carefully.`;
  }
  if (s.choices) {
    for (const c of s.choices) {
      if (c.labelES && /[áéíóúñü]/i.test(c.labelES)) {
        c.labelES = c.labelES
          .replace(/Aceptar.*/i, 'Accept')
          .replace(/Ignorar.*/i, 'Ignore')
          .replace(/Apoyo.*/i, 'Support the committee')
          .replace(/No me.*/i, 'Stay neutral')
          .replace(/Reenviar.*/i, 'Report to supervision')
          .replace(/Sigo.*/i, 'Keep supporting')
          .replace(/Silencio.*/i, 'Stay silent')
          .replace(/Informar.*/i, 'Inform leadership')
          .replace(/Me uno.*/i, 'Join the plan')
          .replace(/Cumplir.*/i, 'Hit the quota');
      }
    }
  }
}
fs.writeFileSync(path.join(root, 'data/events.json'), JSON.stringify(ev, null, 2));
console.log('events OK');
console.log('done');
