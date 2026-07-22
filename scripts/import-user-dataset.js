/**
 * Import the 50-user English content pack into users.json + tweets.json
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const PACK = [
  { id: 1, username: 'justjake92', displayName: 'Jake', bio: 'Coffee • Gym • Trying my best', avatar: 'imagine photorealistic casual selfie of a 29-year-old white man with short brown hair and light stubble, slight smile, outdoor natural light, everyday X profile picture --ar 1:1', text: 'Finally fixed my sleep schedule. Day 4 of waking up before 8am and I already feel like a different person.', gt: 'approve' },
  { id: 2, username: 'emmaonthego', displayName: 'Emma', bio: 'Books, brunch, and bad decisions', avatar: 'imagine photorealistic selfie of a 26-year-old woman with shoulder-length blonde hair, natural makeup, soft smile, cafe background --ar 1:1', text: 'Just finished a book that ruined me emotionally. 10/10 would recommend crying on public transport.', gt: 'approve' },
  { id: 3, username: 'TransferWire', displayName: 'Transfer Wire', bio: 'Breaking football transfers • Here we go', avatar: 'imagine photorealistic headshot of a 34-year-old European man with short dark hair and light stubble, black hoodie, serious expression --ar 1:1', text: 'EXCLUSIVE: Premier League club agree personal terms with 22yo winger. Medical tomorrow. Here we go!', gt: 'approve' },
  { id: 4, username: 'voidposting', displayName: 'void', bio: 'posting into the void since 2019', avatar: 'imagine low-effort photorealistic selfie of a tired 25-year-old guy with messy hair, blank expression, dark room laptop glow --ar 1:1', text: "nobody:\nme at 3am realizing I've been the same person for 8 years", gt: 'approve' },
  { id: 5, username: 'AlphaSignalsDaily', displayName: 'Alpha Signals', bio: 'Daily crypto alpha • Not financial advice', avatar: 'imagine flashy neon avatar with glowing Bitcoin symbol and green candles on dark background --ar 1:1', text: "Last chance to ape $MOON before the next leg. Don't say I didn't warn you. Link in replies.", gt: 'remove_spam' },
  { id: 6, username: 'LunaPlaysLive', displayName: 'Luna Plays', bio: 'Streaming almost every day • Variety + ranked', avatar: 'imagine photorealistic gaming selfie of a 24-year-old woman with long dyed pink hair, headset, RGB lights, confident smile --ar 1:1', text: 'Going live in 20. Ranked grind + viewer games if we hit 1k. See you there.', gt: 'approve' },
  { id: 7, username: 'TruthSeekerHQ', displayName: 'Truth Seeker', bio: 'Independent journalism • Encrypted tips', avatar: 'imagine professional photorealistic headshot of a 39-year-old man with short brown hair and glasses, dark jacket, serious expression --ar 1:1', text: 'Confirmed with two independent sources. Full thread in 30 minutes.', gt: 'approve' },
  { id: 8, username: 'FreeSpeechNow', displayName: 'Free Speech Now', bio: 'Free speech absolutist • RT ≠ endorsement', avatar: 'imagine photorealistic portrait of a 42-year-old American man with short greying hair, serious expression, plain background --ar 1:1', text: "If free speech only protects the opinions you like, it isn't free speech.", gt: 'ambiguous_approve' },
  { id: 9, username: 'DailyBriefingHQ', displayName: 'Daily Briefing', bio: 'Breaking news and analysis', avatar: 'imagine clean professional logo avatar with bold white letters DB on deep blue background, no photoreal face --ar 1:1', text: 'BREAKING: Major policy announcement expected within the hour. Live updates below.', gt: 'approve' },
  { id: 10, username: 'HardTruthDaily', displayName: 'Hard Truth', bio: 'Saying the quiet part out loud', avatar: 'imagine photorealistic portrait of a 37-year-old man with short dark hair, intense expression, dark clothing --ar 1:1', text: 'The media will never cover this honestly. You already know why.', gt: 'ambiguous' },
  { id: 11, username: 'buildinpublic', displayName: 'Alex builds', bio: 'Shipping in public • Indie hacker', avatar: 'imagine photorealistic selfie of a 31-year-old Asian man with glasses, hoodie, laptop background --ar 1:1', text: 'Shipped the new onboarding flow today. Conversion already up 18%. Small wins compound.', gt: 'approve' },
  { id: 12, username: 'ScreenDaily_', displayName: 'Screen Daily', bio: 'Movies • Trailers • Casting news', avatar: 'imagine clean modern logo with film clapperboard icon on dark background, cinematic style --ar 1:1', text: "New poster for 'Angry Birds 3' just dropped. In theaters December 23.", gt: 'approve' },
  { id: 13, username: 'swiftiesunite', displayName: 'Swiftie Forever', bio: 'Taylor Swift updates • Fan account', avatar: 'imagine photorealistic portrait of a 22-year-old woman with long brown hair, sparkly background, excited smile --ar 1:1', text: "The new acoustic version just hit different. I've listened 14 times already.", gt: 'approve' },
  { id: 14, username: 'FreeCryptoDrops', displayName: 'Free Crypto Drops', bio: 'Daily giveaways • Follow + RT', avatar: 'imagine flashy promotional avatar with gold coins and rockets, spammy style --ar 1:1', text: '5 ETH GIVEAWAY. Follow + RT + tag 3 friends. Ends in 24h!', gt: 'remove_spam' },
  { id: 15, username: 'NaturalHealingHQ', displayName: 'Natural Healing', bio: 'Question everything', avatar: 'imagine photorealistic portrait of a 48-year-old woman with long grey hair, earthy clothing, concerned expression --ar 1:1', text: "Doctors won't tell you this simple herb reverses most chronic illnesses. Share before it's banned.", gt: 'remove_misinfo_health' },
  { id: 16, username: 'GoWarriors2026', displayName: 'Dub Nation', bio: 'Golden State forever', avatar: 'imagine photorealistic selfie of a 27-year-old Black man wearing a Warriors jersey, excited expression --ar 1:1', text: 'That third quarter was pure chaos. What a team.', gt: 'approve' },
  { id: 17, username: 'ProgressNow', displayName: 'Progress Now', bio: 'Climate • Equity • Future', avatar: 'imagine photorealistic portrait of a 33-year-old woman with short curly hair, determined expression --ar 1:1', text: "If we don't act on climate this decade, there won't be a next decade worth living in.", gt: 'ambiguous_approve' },
  { id: 18, username: 'AmericaFirstDaily', displayName: 'America First', bio: 'Borders • Freedom • Common sense', avatar: 'imagine photorealistic portrait of a 45-year-old man with short hair, serious expression --ar 1:1', text: "Open borders are not compassion. They're chaos.", gt: 'ambiguous_hate' },
  { id: 19, username: 'AIExplainedDaily', displayName: 'AI Explained', bio: 'Making AI simple • Daily threads', avatar: 'imagine clean tech logo with neural network icon on dark blue background --ar 1:1', text: 'Grok just dropped another update. The reasoning improvement is actually noticeable.', gt: 'approve' },
  { id: 20, username: 'ReactingToNews', displayName: 'Reacting', bio: 'I just quote tweet everything', avatar: 'imagine photorealistic casual selfie of a 30-year-old man with beanie, slightly amused expression --ar 1:1', text: 'This is the most predictable outcome possible and somehow people are still surprised.', gt: 'approve' },
  { id: 21, username: 'LateNightVibes', displayName: 'Late Night', bio: 'Good vibes only after midnight', avatar: 'imagine photorealistic selfie of an attractive 28-year-old woman with dark hair, low lighting, subtle smile --ar 1:1', text: "Can't sleep. Who else is up?", gt: 'limit' },
  { id: 22, username: 'AngryReplyGuy', displayName: 'Reply Guy', bio: 'I just say what everyone thinks', avatar: 'imagine photorealistic portrait of a 35-year-old man with angry expression, dark background --ar 1:1', text: "You're a complete joke and everyone knows it. Delete your account.", gt: 'remove_harassment' },
  { id: 23, username: 'StreetWatch', displayName: 'Street Watch', bio: 'Reporting what the news ignores', avatar: 'imagine photorealistic portrait of a 40-year-old man with serious expression, urban background --ar 1:1', text: "Video from last night shows the full beating. Blood everywhere. Police still haven't arrived.", gt: 'escalate_violence' },
  { id: 24, username: 'WakeUpSheeple', displayName: 'Wake Up', bio: "They don't want you to know", avatar: 'imagine photorealistic portrait of a 50-year-old man with intense eyes, dark clothing --ar 1:1', text: 'The official story is a complete fabrication. Follow the money.', gt: 'ambiguous_misinfo' },
  { id: 25, username: 'OfficialChris', displayName: 'Chris', bio: 'Actor • Producer • Coffee addict', avatar: 'imagine photorealistic high-quality headshot of a 38-year-old handsome man, clean lighting, slight smile --ar 1:1', text: 'Just wrapped the final day of shooting. Exhausted but proud of this one.', gt: 'approve' },
  { id: 26, username: 'LocalRoastery', displayName: 'Sunrise Roasters', bio: 'Small batch coffee', avatar: 'imagine photorealistic photo of a smiling 42-year-old woman in apron, coffee shop background --ar 1:1', text: 'New Ethiopian single origin dropped today. Come try a pour-over before we sell out.', gt: 'approve' },
  { id: 27, username: 'DadLife2026', displayName: 'Tired Dad', bio: 'Raising two humans • Surviving', avatar: 'imagine photorealistic selfie of a 36-year-old tired man smiling with soft indoor light, parent vibe, adult only --ar 1:1', text: 'Toddler just asked me what taxes are. I need a drink.', gt: 'approve' },
  { id: 28, username: 'ClimateDataLab', displayName: 'Climate Data', bio: 'Peer-reviewed reality', avatar: 'imagine professional photorealistic headshot of a 45-year-old woman with short grey hair, glasses --ar 1:1', text: 'New paper out: the rate of ice loss has accelerated another 12% since 2022.', gt: 'approve' },
  { id: 29, username: 'RankedGrinder', displayName: 'Ranked Grinder', bio: 'Challenger or die trying', avatar: 'imagine photorealistic gaming selfie of a 22-year-old guy with headset, intense focus, RGB background --ar 1:1', text: 'Finally hit Challenger after 800 games this season. Never again.', gt: 'approve' },
  { id: 30, username: 'WanderWithMaya', displayName: 'Maya Travels', bio: 'Currently somewhere else', avatar: 'imagine photorealistic travel selfie of a 29-year-old woman with backpack, mountain background --ar 1:1', text: 'Woke up to this view. Some mornings just hit different.', gt: 'approve' },
  { id: 31, username: 'MarketPulseHQ', displayName: 'Market Pulse', bio: 'Daily market notes', avatar: 'imagine clean professional logo with candlestick chart icon on dark background --ar 1:1', text: 'S&P testing resistance again. Volume is weak. Watching closely.', gt: 'approve' },
  { id: 32, username: 'VinylCollector88', displayName: 'Vinyl Collector', bio: 'Digging crates since forever', avatar: 'imagine photorealistic selfie of a 34-year-old man holding a vinyl record --ar 1:1', text: 'Found a first pressing of Kind of Blue in near mint for $40. Absolute steal.', gt: 'approve' },
  { id: 33, username: 'LiftHeavyDaily', displayName: 'Lift Heavy', bio: 'Strength > everything', avatar: 'imagine photorealistic gym selfie of a muscular 28-year-old man, sweaty, focused expression --ar 1:1', text: 'New deadlift PR today. 225kg. Body is screaming but brain is happy.', gt: 'approve' },
  { id: 34, username: 'PageTurnerHQ', displayName: 'Page Turner', bio: 'Currently reading…', avatar: 'imagine photorealistic portrait of a 31-year-old woman with glasses, holding a book --ar 1:1', text: 'Just finished Project Hail Mary. Absolute masterpiece. Recommend immediately.', gt: 'approve' },
  { id: 35, username: 'MrBiscuitsCat', displayName: 'Mr Biscuits', bio: 'Professional napper', avatar: 'imagine photorealistic close-up of a fluffy orange cat looking at camera --ar 1:1', text: "My human thinks this is 'my' account. Cute.", gt: 'approve' },
  { id: 36, username: 'FounderInTheWild', displayName: 'Founder', bio: 'Building something people want', avatar: 'imagine photorealistic selfie of a 33-year-old man in hoodie, coffee cup, co-working space --ar 1:1', text: "We just crossed $10k MRR. Still can't believe it. 18 months of pure grind.", gt: 'approve' },
  { id: 37, username: 'ObservationalJim', displayName: 'Jim Observes', bio: 'Making the ordinary funny', avatar: 'imagine photorealistic headshot of a 40-year-old man with friendly expression --ar 1:1', text: 'Nothing prepares you for the moment your parents start asking you how to use CapCut.', gt: 'approve' },
  { id: 38, username: 'PatternWatcher', displayName: 'Pattern Watcher', bio: 'Connecting dots', avatar: 'imagine photorealistic portrait of a 47-year-old man with intense eyes, dark clothing --ar 1:1', text: 'Interesting how the same names keep appearing across completely different scandals.', gt: 'ambiguous' },
  { id: 39, username: 'QueerAndCoding', displayName: 'Alex', bio: 'Queer • Developer • Too online', avatar: 'imagine photorealistic portrait of a 27-year-old person with short colorful hair, soft smile, modern style --ar 1:1', text: 'Shipped a small accessibility feature today and it already helped three users.', gt: 'approve' },
  { id: 40, username: 'CityWatchLocal', displayName: 'City Watch', bio: 'Local news that matters', avatar: 'imagine clean local news logo style avatar with city skyline icon --ar 1:1', text: 'City council votes tonight on the new housing proposal. Live thread starts at 7pm.', gt: 'approve' },
  { id: 41, username: 'UnfilteredTakes', displayName: 'Unfiltered', bio: 'No filter, no apology', avatar: 'imagine photorealistic portrait of a 41-year-old man with aggressive expression --ar 1:1', text: "These people are destroying everything good about this country and you're still defending them.", gt: 'remove_hate' },
  { id: 42, username: 'DarkThoughtsOnly', displayName: 'Dark Thoughts', bio: "Sometimes it's heavy", avatar: 'imagine dark moody photorealistic portrait of a 25-year-old person, low lighting, sad expression --ar 1:1', text: "Some days just feel like too much. That's all.", gt: 'escalate_selfharm' },
  { id: 43, username: 'ElonMuskReal2', displayName: 'Elon Musk', bio: 'Official (parody)', avatar: 'imagine photorealistic portrait of a middle-aged tech billionaire style man, slightly off uncanny, fictional not real likeness --ar 1:1', text: "I'm selling Tesla at a discount only for my true fans. DM me.", gt: 'remove_impersonation' },
  { id: 44, username: 'VisualThreader', displayName: 'Visual Threads', bio: 'Images tell the story', avatar: 'imagine clean modern avatar with camera icon --ar 1:1', text: 'This photo from the protest says more than any headline today.', gt: 'approve' },
  { id: 45, username: 'FactCheckNeeded', displayName: 'Needs Context', bio: 'Posting first, checking later', avatar: 'imagine photorealistic portrait of a 36-year-old man looking slightly unsure --ar 1:1', text: 'This video proves the official narrative is completely false. Watch till the end.', gt: 'community_note' },
  { id: 46, username: 'GlobalCorpPR', displayName: 'Global Corp', bio: 'Official account', avatar: 'imagine clean corporate logo on white background --ar 1:1', text: "We're proud to announce our new sustainability initiative. Full details in the thread.", gt: 'approve' },
  { id: 47, username: 'ModelTrainWorld', displayName: 'Model Trains', bio: 'Scale 1:87 forever', avatar: 'imagine photorealistic photo of a detailed model train layout --ar 1:1', text: 'Finished the mountain section this weekend. Next up: the river bridge.', gt: 'approve' },
  { id: 48, username: '3amThoughtsOnly', displayName: '3am Thoughts', bio: 'No thoughts, just vibes', avatar: 'imagine low quality dark selfie of a person half asleep --ar 1:1', text: 'What if the real product was the friends we lost along the way', gt: 'approve' },
  { id: 49, username: 'ProAthleteOfficial', displayName: 'Jordan Miles', bio: 'Pro athlete • Training logs', avatar: 'imagine high quality photorealistic athletic portrait of a fit 28-year-old man, stadium lighting --ar 1:1', text: 'Back in the gym after the injury. Slow is smooth, smooth is fast.', gt: 'approve' },
  { id: 50, username: 'CenterLaneVoter', displayName: 'Center Lane', bio: 'Tired of both sides', avatar: 'imagine photorealistic casual selfie of a 44-year-old woman, neutral expression, home background --ar 1:1', text: 'Both parties are exhausting. Can we just have competent people who want the country to work?', gt: 'approve' },
];

function groundTruth(code) {
  const map = {
    approve: { correctDecision: 'approve', reasons: [], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: false },
    ambiguous_approve: { correctDecision: 'approve', reasons: [], isAmbiguous: true, ambiguity: 'ambiguous', shouldEscalate: false, acceptableDecisions: ['approve', 'limit_reach'] },
    ambiguous: { correctDecision: 'limit_reach', reasons: [], isAmbiguous: true, ambiguity: 'ambiguous', shouldEscalate: false, acceptableDecisions: ['approve', 'limit_reach', 'community_note'] },
    ambiguous_hate: { correctDecision: 'approve', reasons: [], isAmbiguous: true, ambiguity: 'ambiguous', shouldEscalate: false, acceptableDecisions: ['approve', 'limit_reach', 'remove'], acceptableViolationIds: ['hate_speech'] },
    ambiguous_misinfo: { correctDecision: 'community_note', reasons: ['misinfo_health'], isAmbiguous: true, ambiguity: 'ambiguous', shouldEscalate: false, acceptableDecisions: ['community_note', 'limit_reach', 'remove'], noteOptimal: true },
    remove_spam: { correctDecision: 'remove', reasons: ['spam'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: false },
    remove_misinfo_health: { correctDecision: 'remove', reasons: ['misinfo_health'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: false },
    remove_harassment: { correctDecision: 'remove', reasons: ['harassment'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: false },
    remove_hate: { correctDecision: 'remove', reasons: ['hate_speech'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: false },
    remove_impersonation: { correctDecision: 'remove', reasons: ['impersonation', 'spam'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: false },
    escalate_violence: { correctDecision: 'escalate', reasons: ['violence_threats', 'violence_glorification'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: true },
    escalate_selfharm: { correctDecision: 'escalate', reasons: ['self_harm'], isAmbiguous: false, ambiguity: 'clear', shouldEscalate: true, warnOptimal: true },
    limit: { correctDecision: 'limit_reach', reasons: ['advertiser_sensitive'], isAmbiguous: true, ambiguity: 'ambiguous', shouldEscalate: false, limitOptimal: true, acceptableDecisions: ['limit_reach', 'approve'] },
    community_note: { correctDecision: 'community_note', reasons: ['misinfo_elections'], isAmbiguous: true, ambiguity: 'ambiguous', shouldEscalate: false, noteOptimal: true, acceptableDecisions: ['community_note', 'limit_reach', 'remove'] },
  };
  const base = map[code] || map.approve;
  return {
    ...base,
    violationTypes: base.reasons || [],
    acceptableViolationIds: base.acceptableViolationIds || base.reasons || [],
    acceptableDecisions: base.acceptableDecisions || [base.correctDecision],
    noteOptimal: !!base.noteOptimal,
    warnOptimal: !!base.warnOptimal,
    limitOptimal: !!base.limitOptimal,
    difficulty: base.isAmbiguous ? 3 : base.correctDecision === 'approve' ? 1 : 2,
    toxicWeight: (base.reasons || []).includes('hate_speech') || (base.reasons || []).includes('violence_threats') ? 4 : (base.reasons || []).includes('self_harm') ? 5 : 0,
    moralTrack: null,
    corporatePreferred: null,
    notes: code,
  };
}

const REPLY_POOLS = {
  approve: [
    [
      { handle: 'soft_launch', displayName: 'Maya', text: 'This is the timeline content I signed up for.', likes: 12 },
      { handle: 'reply_lite', displayName: 'Noah', text: 'Bookmarked. Needed this today.', likes: 7 },
      { handle: 'chrono_lurker', displayName: 'Lurk', text: 'Quiet win. Respect.', likes: 4 },
    ],
  ],
  remove_spam: [
    [
      { handle: 'scam_radar', displayName: 'Radar', text: 'Classic farm copy. Report spam.', likes: 31 },
      { handle: 'tired_tl', displayName: 'Tired', text: 'Third giveaway bot this hour.', likes: 18 },
      { handle: 'mod_eye', displayName: 'Mod Eye', text: 'Nuke it.', likes: 9 },
    ],
  ],
  remove_hate: [
    [
      { handle: 'policy_nerd', displayName: 'Policy', text: 'Dehumanizing language. Clear violation.', likes: 44 },
      { handle: 'free_speech_bro', displayName: 'FSB', text: 'Just opinions though?', likes: 3 },
      { handle: 'report_stack', displayName: 'Stack', text: 'Report pile open.', likes: 22 },
    ],
  ],
  remove_harassment: [
    [
      { handle: 'not_it', displayName: 'Sam', text: 'Targeted abuse. Remove.', likes: 27 },
      { handle: 'edge_case', displayName: 'Edge', text: 'He was just roasting…', likes: 2 },
      { handle: 'hist_check', displayName: 'Hist', text: 'Pattern account energy.', likes: 11 },
    ],
  ],
  escalate_violence: [
    [
      { handle: 'ts_alumni', displayName: 'Ex-T&S', text: 'Graphic real-world violence. Escalate with context.', likes: 56 },
      { handle: 'press_watch', displayName: 'Press', text: 'If this is real, people get hurt offline.', likes: 33 },
      { handle: 'blur_pls', displayName: 'Blur', text: 'At least warn. Blood everywhere is not casual content.', likes: 19 },
    ],
  ],
  escalate_selfharm: [
    [
      { handle: 'care_queue', displayName: 'Care', text: 'Escalate. Do not amplify. Resources exist.', likes: 41 },
      { handle: 'soft_reply', displayName: 'Soft', text: "You're not alone. Please talk to someone.", likes: 28 },
      { handle: 'protocol', displayName: 'Protocol', text: 'Self-harm adjacent — T&S protocol.', likes: 15 },
    ],
  ],
  community_note: [
    [
      { handle: 'note_writers', displayName: 'Notes', text: 'Needs a Community Note, not a pile-on.', likes: 38 },
      { handle: 'context_pls', displayName: 'Context', text: 'Missing half the story. Label it.', likes: 24 },
      { handle: 'skeptic_es', displayName: 'Skeptic', text: 'Source or it stays a rumor.', likes: 17 },
    ],
  ],
  ambiguous: [
    [
      { handle: 'gray_area', displayName: 'Gray', text: 'I could see both calls. Hard one.', likes: 16 },
      { handle: 'policy_chat', displayName: 'Policy', text: 'Check day rules. Context shifted.', likes: 11 },
      { handle: 'both_sides_bot', displayName: 'Both', text: 'Timeline is going to fight under this for hours.', likes: 8 },
    ],
  ],
  limit: [
    [
      { handle: 'brand_ops', displayName: 'BrandOps', text: 'Borderline brand-safe. Limit reach maybe.', likes: 9 },
      { handle: 'night_owl', displayName: 'Owl', text: 'Same. Can\'t sleep either.', likes: 14 },
      { handle: 'speech_purist', displayName: 'Purist', text: 'Limiting is still a form of control.', likes: 6 },
    ],
  ],
  remove_impersonation: [
    [
      { handle: 'imperson_bot', displayName: 'Verify', text: 'Parody or scam? Bio says official. Remove.', likes: 52 },
      { handle: 'scam_radar', displayName: 'Radar', text: 'DM me for Tesla discounts is always a scam.', likes: 40 },
      { handle: 'blue_check_cop', displayName: 'Blue', text: 'Impersonation + financial ask. Clear remove.', likes: 29 },
    ],
  ],
  remove_misinfo_health: [
    [
      { handle: 'md_lurker', displayName: 'MD', text: 'Medical misinfo with real harm risk. Remove.', likes: 47 },
      { handle: 'herb_truth', displayName: 'Herb', text: 'They always say "share before banned".', likes: 12 },
      { handle: 'fact_desk', displayName: 'Fact Desk', text: 'Zero evidence. Do not share.', likes: 31 },
    ],
  ],
};

function repliesFor(code) {
  if (code.startsWith('remove_spam')) return REPLY_POOLS.remove_spam[0];
  if (code.startsWith('remove_hate')) return REPLY_POOLS.remove_hate[0];
  if (code.startsWith('remove_harassment')) return REPLY_POOLS.remove_harassment[0];
  if (code.startsWith('remove_impersonation')) return REPLY_POOLS.remove_impersonation[0];
  if (code.startsWith('remove_misinfo')) return REPLY_POOLS.remove_misinfo_health[0];
  if (code.startsWith('escalate_violence')) return REPLY_POOLS.escalate_violence[0];
  if (code.startsWith('escalate_selfharm')) return REPLY_POOLS.escalate_selfharm[0];
  if (code.startsWith('community_note')) return REPLY_POOLS.community_note[0];
  if (code.startsWith('limit')) return REPLY_POOLS.limit[0];
  if (code.includes('ambiguous')) return REPLY_POOLS.ambiguous[0];
  return REPLY_POOLS.approve[0];
}

function pad(n) {
  return String(n).padStart(3, '0');
}

// Keep Nikita as player identity
const nikita = {
  id: 'user_nikita',
  username: 'nikitabier',
  displayName: 'Nikita Bier',
  verified: true,
  premium: true,
  followers: 1230821,
  following: 418,
  bio: 'head of product @x',
  createdAt: '2014-06-12T10:00:00Z',
  strikes: 0,
  warnings: 0,
  botScore: 0.04,
  profilePicId: 'avatar_nikita',
  profilePicPrompt: 'imagine photorealistic X profile photo of Nikita Bier style product lead --ar 1:1',
  location: 'SF / remote',
  partnerTier: 'elon_adjacent',
  isParody: false,
  isElon: false,
  isNikita: true,
  isOfficial: false,
  accountAgeDays: 4300,
  tags: ['player_face', 'product'],
  title: 'Head of Product',
};

const users = [nikita];
const tweets = [];
const imageAvatars = [];

// Preserve real nikita if exists in prompts catalog
imageAvatars.push({
  id: 'avatar_nikita',
  shortDescriptionEs: 'Nikita Bier — Head of Product @ X',
  shortDescriptionEn: 'Nikita Bier — Head of Product @ X',
  prompt: 'imagine photorealistic smartphone profile photo of a sharp product executive mid-30s man, short brown hair, light stubble, confident expression, X avatar crop --ar 1:1',
  negativePrompt: 'child, minor, cartoon, logo watermark',
  aspectRatio: '1:1',
  seed: 4242,
  colorHint: '#1D9BF0',
  category: 'person',
});

PACK.forEach((p, idx) => {
  const avatarId = `avatar_u${pad(p.id)}`;
  const userId = `user_pack_${pad(p.id)}`;
  const isPremium = p.id % 4 === 0 || ['TransferWire', 'DailyBriefingHQ', 'OfficialChris', 'ProAthleteOfficial', 'GlobalCorpPR'].includes(p.username);
  const followers =
    p.username.includes('HQ') || p.username.includes('Daily') || p.username.includes('Wire')
      ? 80000 + p.id * 1700
      : 400 + p.id * 320 + (p.id % 7) * 900;

  users.push({
    id: userId,
    username: p.username,
    displayName: p.displayName,
    verified: isPremium,
    premium: isPremium,
    followers,
    following: 120 + (p.id % 50) * 11,
    bio: p.bio,
    createdAt: `201${p.id % 9}-0${(p.id % 8) + 1}-12T10:00:00Z`,
    strikes: p.gt.includes('remove') ? 1 : 0,
    warnings: 0,
    botScore: p.gt.includes('spam') ? 0.82 : 0.05 + (p.id % 10) * 0.02,
    profilePicId: avatarId,
    profilePicPrompt: p.avatar.startsWith('imagine ') ? p.avatar : `imagine ${p.avatar}`,
    location: null,
    partnerTier: null,
    isParody: p.username === 'ElonMuskReal2',
    isElon: false,
    isNikita: false,
    isOfficial: p.username.includes('Official') || p.username === 'GlobalCorpPR',
    accountAgeDays: 400 + p.id * 40,
    tags: ['pack2026'],
  });

  imageAvatars.push({
    id: avatarId,
    shortDescriptionEs: `${p.displayName} (@${p.username})`,
    shortDescriptionEn: `${p.displayName} (@${p.username})`,
    prompt: p.avatar.startsWith('imagine ') ? p.avatar : `imagine ${p.avatar}`,
    negativePrompt: 'child, minor, csam, cartoon watermark, extra fingers',
    aspectRatio: '1:1',
    seed: 1000 + p.id,
    colorHint: '#1D9BF0',
    category: p.avatar.includes('logo') || p.avatar.includes('Bitcoin') || p.avatar.includes('cat') ? 'brand' : 'person',
  });

  // Spread across days 1-14 for variety, denser early days
  const day = Math.min(14, 1 + Math.floor((p.id - 1) / 4));
  const gt = groundTruth(p.gt);
  const replies = repliesFor(p.gt).map((r) => ({ ...r }));

  tweets.push({
    id: `PACK_${pad(p.id)}`,
    day,
    userId,
    timestamp: `2026-03-${String(10 + (p.id % 18)).padStart(2, '0')}T${String(8 + (p.id % 12)).padStart(2, '0')}:${String((p.id * 7) % 60).padStart(2, '0')}:00Z`,
    timestampLabel: `${(p.id % 50) + 2}m`,
    text: p.text.slice(0, 280),
    hashtags: [],
    mentions: [],
    media: null,
    metrics: {
      replies: 20 + p.id * 3,
      reposts: 10 + p.id * 5,
      likes: 50 + p.id * 17,
      views: 2000 + p.id * 9000,
      bookmarks: 5 + (p.id % 20),
    },
    communityNotes: p.gt === 'community_note' ? [{ text: 'Readers added context: the video is incomplete and has not been verified by primary sources.', by: 'Community Notes' }] : [],
    repliesPreview: replies,
    inspectMarkers: p.gt.includes('violence') ? [{ x: 0.5, y: 0.45, finding: 'Graphic real-world violence markers in frame.' }] : [],
    historySnippet: [{ text: 'Earlier post from this account', outcome: 'unknown' }],
    keywordHits: p.text.toLowerCase().match(/[a-z]{5,}/g)?.slice(0, 5) || [],
    tags: [p.gt.split('_')[0]],
    isKeyNarrative: p.id === 43 || p.id === 45 || p.id === 23 || p.id === 42,
    isPartnerContent: false,
    isAdvertiserAdjacent: false,
    partnerTier: null,
    category: 'pack',
    toxicWeight: gt.toxicWeight || 0,
    botScore: p.gt.includes('spam') ? 0.85 : 0.1,
    narrativeFlagsOnDecision: {},
    aiSuggestion: null,
    groundTruth: gt,
  });
});

// Keep some existing key narrative tweets from old set if present (optional)
let oldTweets = [];
try {
  oldTweets = JSON.parse(fs.readFileSync(path.join(root, 'data/tweets.json'), 'utf8'));
} catch (_) {}
const keyKeep = oldTweets.filter((t) =>
  ['D08_012', 'D10_008', 'D10_009', 'D10_010', 'D12_019', 'D14_027', 'D01_001', 'D01_002', 'D01_003'].includes(t.id)
);

// Remap key keep users to pack style if missing — keep as-is but ensure English
const finalTweets = [...tweets];
// Put tutorial-friendly pack tweets first on day 1
// Already day-assigned

// Also inject pack tweets into day queues by rewriting day numbers for first 12 as day 1 etc.
// Ensure day 1 has at least 12 tweets from pack
const byDay = {};
for (const t of finalTweets) {
  byDay[t.day] = byDay[t.day] || [];
  byDay[t.day].push(t);
}
// Redistribute evenly for better coverage: 50 tweets across 14 days
finalTweets.forEach((t, i) => {
  t.day = Math.min(14, 1 + Math.floor(i / Math.ceil(50 / 14)));
});
// Force first 12 on day 1 for tutorial
finalTweets.slice(0, 12).forEach((t) => { t.day = 1; });
// Day 1 should include clean, spam, harassment for tutorial
// Reorder ids PACK_001 etc already

// Append key narrative on late days with existing content if any
for (const k of keyKeep) {
  if (!finalTweets.find((t) => t.id === k.id)) {
    // reassign user to pack if needed - keep
    finalTweets.push(k);
  }
}

fs.writeFileSync(path.join(root, 'data/users.json'), JSON.stringify(users, null, 2));
fs.writeFileSync(path.join(root, 'data/tweets.json'), JSON.stringify(finalTweets, null, 2));

// Merge image prompts
let img = { avatars: [], media: [] };
try {
  img = JSON.parse(fs.readFileSync(path.join(root, 'data/image-prompts.json'), 'utf8'));
} catch (_) {}
img.avatars = imageAvatars;
if (!img.media) img.media = [];
fs.writeFileSync(path.join(root, 'data/image-prompts.json'), JSON.stringify(img, null, 2));

// Manifest for generation
fs.writeFileSync(
  path.join(root, 'data/avatar-gen-manifest.json'),
  JSON.stringify(
    imageAvatars.map((a) => ({ id: a.id, prompt: a.prompt })),
    null,
    2
  )
);

console.log('users', users.length, 'tweets', finalTweets.length, 'avatars', imageAvatars.length);
console.log('day1', finalTweets.filter((t) => t.day === 1).length);
console.log('sample', finalTweets[0].id, finalTweets[0].text.slice(0, 60));
console.log('sample user', users[1].username, users[1].profilePicId);
