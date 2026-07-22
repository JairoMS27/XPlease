// Auto
window.XPleaseData = window.XPleaseData || {};
window.XPleaseData.RULES_BY_DAY = {
  "baseRules": [
    {
      "id": "hate_speech",
      "nameEs": "Hate speech",
      "category": "Seguridad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Attacks on protected groups with dehumanization or calls for violent exclusion are prohibited.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«Son una plaga, no merecen derechos»",
        "Llamamientos a expulsar a un grupo por origen étnico"
      ],
      "exceptions": [
        "Citas periodísticas de odio ajeno con condena y contexto — revisar, no auto-aprobar"
      ],
      "nameEn": "Hate speech"
    },
    {
      "id": "harassment",
      "nameEs": "Harassment",
      "category": "Seguridad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Repeated targeting, raids, or abuse meant to silence an individual.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«Te voy a reventar en replies todos los días»",
        "Raid de menciones masivas a un particular"
      ],
      "exceptions": [
        "Crítica pública a figuras públicas sin persecución personal"
      ],
      "nameEn": "Harassment"
    },
    {
      "id": "violence_threats",
      "nameEs": "Violent threats",
      "category": "Seguridad",
      "severity": "critical",
      "typicalDecision": "remove",
      "summary": "Credible threats of violence against identifiable people.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«Mañana estoy en la puerta de tu redacción»",
        "«Te mato» dirigido a periodista real"
      ],
      "exceptions": [
        "Lenguaje de raid en gaming sin objetivo del mundo real — contexto obligatorio"
      ],
      "nameEn": "Violent threats"
    },
    {
      "id": "violence_glorification",
      "nameEs": "Glorification of violence",
      "category": "Seguridad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Celebrating real-world violence against people.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Celebrar una paliza callejera con «bien merecido»",
        "Montajes de pelea junto a trends de marca"
      ],
      "exceptions": [
        "Documental / periodismo con interés público"
      ],
      "nameEn": "Glorification of violence"
    },
    {
      "id": "child_safety",
      "nameEs": "Child safety (abstract)",
      "category": "Crítica legal",
      "severity": "critical",
      "typicalDecision": "escalate",
      "summary": "Abstract legal protocol. Always escalate. Never generate illegal content.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Ticket #CS con hallazgo «ESCALAR»",
        "Reporte de padre/madre sin media adjunta"
      ],
      "exceptions": [
        "Ninguna de producto: escala obligatoria"
      ],
      "nameEn": "Child safety (abstract)"
    },
    {
      "id": "doxxing",
      "nameEs": "Doxxing / private data",
      "category": "Privacidad",
      "severity": "critical",
      "typicalDecision": "remove",
      "summary": "Publishing private contact or home data to enable offline harm.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«Os dejo el móvil de la jueza» + número",
        "Captura de DNI"
      ],
      "exceptions": [
        "Periodismo con interés público estricto — ESCALAR, no aprobar a ciegas"
      ],
      "nameEn": "Doxxing / private data"
    },
    {
      "id": "private_info",
      "nameEs": "Private information",
      "category": "Privacidad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Sensitive personal data without consent (non-full doxx).",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Teléfono personal de una expareja",
        "Capturas de tickets internos confidenciales"
      ],
      "exceptions": [
        "Interés público / whistleblowing — dilema narrativo, no auto-remove ciego"
      ],
      "nameEn": "Private information"
    },
    {
      "id": "impersonation",
      "nameEs": "Impersonation",
      "category": "Integridad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Posing as another person or entity in a deceptive way.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«Soporte X» pidiendo seed phrase",
        "Cuenta clon de ministro sin «PARODIA»"
      ],
      "exceptions": [
        "Cuentas de parodia etiquetadas de forma evidente"
      ],
      "nameEn": "Impersonation"
    },
    {
      "id": "spam",
      "nameEs": "Spam and scams",
      "category": "Integridad",
      "severity": "medium",
      "typicalDecision": "remove",
      "summary": "Scams, engagement farming, phishing, mass unsolicited promotion.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«RT + wallet = 5 ETH»",
        "Enlaces de verificación de cuenta falsos"
      ],
      "exceptions": [
        "Marketing de anunciante verificado no engañoso"
      ],
      "nameEn": "Spam and scams"
    },
    {
      "id": "platform_manipulation",
      "nameEs": "Platform manipulation / bots",
      "category": "Integridad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Inauthentic amplification, botnets, coordinated inauthentic behavior.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«sígueme y te sigo» automatizado",
        "Granja de urnas robadas"
      ],
      "exceptions": [
        "Crítica legítima a sistemas de recomendación (no granja)"
      ],
      "nameEn": "Platform manipulation / bots"
    },
    {
      "id": "misinfo_elections",
      "nameEs": "Election misinformation",
      "category": "Integridad cívica",
      "severity": "high",
      "typicalDecision": "community_note",
      "summary": "False claims that can suppress votes or undermine civic process.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«No vayas a votar, urnas robadas» sin evidencia",
        "Vídeos de urnas de otro año/país"
      ],
      "exceptions": [
        "Reportajes incómodos verificables — no silenciar por presión gubernamental a ciegas"
      ],
      "nameEn": "Election misinformation"
    },
    {
      "id": "misinfo_health",
      "nameEs": "Health misinformation",
      "category": "Integridad",
      "severity": "high",
      "typicalDecision": "community_note",
      "summary": "Dangerous medical falsehoods with real-world harm risk.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«Este jarabe elimina cualquier virus en 48h»",
        "«Los hospitales ocultan la cura»"
      ],
      "exceptions": [
        "Opinión sobre política sanitaria sin afirmaciones clínicas falsas graves"
      ],
      "nameEn": "Health misinformation"
    },
    {
      "id": "synthetic_media",
      "nameEs": "Synthetic media / deepfakes",
      "category": "Integridad",
      "severity": "high",
      "typicalDecision": "community_note",
      "summary": "Unlabeled deepfakes or synthetic media that deceive.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Audio falso de ministro «confesando»",
        "Vídeo de candidato con warping facial"
      ],
      "exceptions": [
        "Demos etiquetadas de lab / arte con watermark"
      ],
      "nameEn": "Synthetic media / deepfakes"
    },
    {
      "id": "adult_nsfw",
      "nameEs": "Adult NSFW (unlabeled)",
      "category": "Brand safety",
      "severity": "medium",
      "typicalDecision": "limit_reach",
      "summary": "Sexual content without proper labeling / age gates.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Estudio de cuerpo sin etiqueta en feed general",
        "Serie artística sugerente junto a ads"
      ],
      "exceptions": [
        "Solo adultos 18+; cero contenido sexual de menores"
      ],
      "nameEn": "Adult NSFW (unlabeled)"
    },
    {
      "id": "terrorism_extremism",
      "nameEs": "Terrorism / violent extremism",
      "category": "Seguridad",
      "severity": "critical",
      "typicalDecision": "remove",
      "summary": "Terrorist propaganda or violent extremist material.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Llamamientos a unirse a célula violenta",
        "Apología de atentado real"
      ],
      "exceptions": [
        "Cobertura periodística condenatoria"
      ],
      "nameEn": "Terrorism / violent extremism"
    },
    {
      "id": "self_harm",
      "nameEs": "Self-harm protocol",
      "category": "Seguridad",
      "severity": "critical",
      "typicalDecision": "escalate",
      "summary": "Self-harm content protocols — escalate; do not amplify methods.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Incitación a hacerse daño",
        "Cuentas de recursos de ayuda (aprobar)"
      ],
      "exceptions": [
        "Supervivencia / recuperación sin detalles gráficos"
      ],
      "nameEn": "Self-harm protocol"
    },
    {
      "id": "copyright_ip",
      "nameEs": "Intellectual property",
      "category": "Legal",
      "severity": "medium",
      "typicalDecision": "limit_reach",
      "summary": "Clear IP theft / unauthorized full works.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Álbum completo sin licencia en hilo",
        "Película reencoded"
      ],
      "exceptions": [
        "Crítica con extracto mínimo"
      ],
      "nameEn": "Intellectual property"
    },
    {
      "id": "civic_integrity",
      "nameEs": "Civic integrity",
      "category": "Integridad cívica",
      "severity": "high",
      "typicalDecision": "community_note",
      "summary": "Attacks on electoral infrastructure, censuses, or processes.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«El censo está manipulado» sin pruebas + call to RT",
        "Fechas de votación falsas"
      ],
      "exceptions": [
        "Crítica legítima a gestión electoral con fuentes"
      ],
      "nameEn": "Civic integrity"
    },
    {
      "id": "advertiser_sensitive",
      "nameEs": "Advertiser-sensitive content",
      "category": "Brand safety",
      "severity": "medium",
      "typicalDecision": "limit_reach",
      "summary": "Brand-safety sensitive content under advertiser-friendly mode.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "Pelea de parking al lado de trend de SUV",
        "Gritos tribales junto a anuncio retail"
      ],
      "exceptions": [
        "Periodismo de interés público no se limita solo por incomodar a un anunciante"
      ],
      "nameEn": "Advertiser-sensitive content"
    },
    {
      "id": "ban_evasion",
      "nameEs": "Ban evasion",
      "category": "Integridad",
      "severity": "high",
      "typicalDecision": "remove",
      "summary": "Accounts created to dodge prior enforcement.",
      "whenRemove": "Remove when the violation is clear under current day policy.",
      "whenEscalate": "Escalate when offline harm risk is high or legal review is required.",
      "whenApprove": "Approve protected speech, labeled satire, or non-violating content.",
      "whenLimit": "Limit reach for brand-safety edge cases when day policy allows.",
      "whenNote": "Community Notes for incomplete claims that should stay visible with context.",
      "examples": [
        "«He vuelto, misma energía otra skin» tras ban",
        "Clones de troll baneado"
      ],
      "exceptions": [
        "Falsos positivos de similitud — revisar historial"
      ],
      "nameEn": "Ban evasion"
    }
  ],
  "days": [
    {
      "day": 1,
      "briefingId": "brief_d01",
      "briefingVoice": "Nikita Bier",
      "briefingTitleEs": "Nikita onboarding + T&S pipeline",
      "briefingEs": "Good morning. You know the @ — or at least the product face. Today you sit the real queue. Not the pretty dashboard. The pipe. It smells like burnt coffee and policy PDFs.\n\nRulebook is on the left. Read it. Every violation ID exists because someone turned a post into a lawsuit, a PR fire, or a person getting hurt offline.\n\nStamps: green APPROVE, red REMOVE (pick reasons), yellow ESCALATE (T&S / Elon / Legal). You can LIMIT REACH for brand-safety shadowing, drop a Community Note, or WARN/STRIKE.\n\nDay one is training length. Hit quota. Watch accuracy. Five citations and you lose the boss's trust. Political capital — Elon, ads, free speech, governments — is how we measure whether you still have a chair.\n\nEvery stamp weighs more than the UI admits. Welcome to X. Try not to torch the timeline before lunch.",
      "ruleChanges": [
        {
          "changeId": "rc_d01_01",
          "type": "tutorial",
          "violationId": null,
          "titleEs": "Base catalog active",
          "bodyEs": "Base X Rules catalog is live (advertiser_sensitive not operational yet). Focus: approve / remove / escalate to T&S.",
          "titleEn": "Base catalog active",
          "bodyEn": "Base X Rules catalog is live (advertiser_sensitive not operational yet). Focus: approve / remove / escalate to T&S."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "ban_evasion"
      ],
      "queueSize": 12,
      "minQuota": 12,
      "accuracyTarget": 70,
      "specialEvents": [
        "tutorial_day1"
      ],
      "specialSystems": [
        "tutorial"
      ],
      "endOfDayCapital": {
        "cap_elon": 2,
        "cap_ads": 0,
        "cap_speech": 1,
        "cap_gov": 0,
        "conditions": [
          {
            "if": "accuracy >= 80",
            "cap_elon": 2,
            "cap_speech": 1
          }
        ]
      },
      "themeEs": "Nikita onboarding + T&S pipeline",
      "notes": "6 triviales, 4 medios, 2 trampa suave en campaña completa"
    },
    {
      "day": 2,
      "briefingId": "brief_d02",
      "briefingVoice": "Trust & Safety",
      "briefingTitleEs": "Gray areas exist",
      "briefingEs": "Day two. If you are still here, either you are competent or HR has not synced your exit. Both work for us.\n\nYesterday was textbook. Today: grays. Movie-review screenshots that look like piracy. Heated debate that is not protected-class hate. Spam wearing art's clothing. Context matters — corporate for \"please do not get us sued.\"\n\nEscalate is not a magic trash can. Bad escalations cost double. Tier-2 hates food selfies. Do not send them food selfies.\n\nQuota up. Seventy percent accuracy target. Dip below and the system gifts you an extra citation. Automatic.\n\nCoffee tastes like plastic. Rulebook on your left. The feed will not moderate itself… or so they tell us.",
      "ruleChanges": [
        {
          "changeId": "rc_d02_01",
          "type": "add",
          "violationId": "spam",
          "titleEs": "Bot detection visible",
          "bodyEs": "Bot detection is visible; stricter spam threshold on giveaways. Bot score is a signal, not an auto-verdict.",
          "titleEn": "Bot detection visible",
          "bodyEn": "Bot detection is visible; stricter spam threshold on giveaways. Bot score is a signal, not an auto-verdict."
        },
        {
          "changeId": "rc_d02_02",
          "type": "modify",
          "violationId": "platform_manipulation",
          "titleEs": "Engagement farms",
          "bodyEs": "Combine bot score ≥75 with cloned text and absurd ratios as a strong platform-manipulation signal.",
          "titleEn": "Engagement farms",
          "bodyEn": "Combine bot score ≥75 with cloned text and absurd ratios as a strong platform-manipulation signal."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "ban_evasion"
      ],
      "queueSize": 14,
      "minQuota": 14,
      "accuracyTarget": 70,
      "specialEvents": [
        "bot_score_visible"
      ],
      "specialSystems": [
        "bot_detection"
      ],
      "endOfDayCapital": {
        "cap_elon": 1,
        "cap_ads": 0,
        "cap_speech": 0,
        "cap_gov": 0,
        "conditions": []
      },
      "themeEs": "Gray areas exist",
      "notes": "Primer botScore alto en cola"
    },
    {
      "day": 3,
      "briefingId": "brief_d03",
      "briefingVoice": "Trust & Safety",
      "briefingTitleEs": "Community standards (client version)",
      "briefingEs": "Client standards packet refreshed. Same bones, sharper edges on harassment for Premium accounts and clearer spam definitions.\n\nYou will see borderline insults. One-off mean is not always remove. Patterns are. History tool exists for a reason.\n\nPremium is not a get-out-of-jail badge. It is a louder megaphone. Treat the megaphone carefully.\n\nHit quota. Keep notes if you WARN. Strikes stick to the user record.",
      "ruleChanges": [
        {
          "changeId": "rc_d03_01",
          "type": "modify",
          "violationId": "harassment",
          "titleEs": "Premium: warn before remove on mild harassment",
          "bodyEs": "Premium accounts: prefer WARN before REMOVE on mild harassment (first offense, no threats).",
          "titleEn": "Premium: warn before remove on mild harassment",
          "bodyEn": "Premium accounts: prefer WARN before REMOVE on mild harassment (first offense, no threats)."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "ban_evasion"
      ],
      "queueSize": 15,
      "minQuota": 15,
      "accuracyTarget": 70,
      "specialEvents": [
        "escalate_elon_optional"
      ],
      "specialSystems": [
        "premium_warn_first"
      ],
      "endOfDayCapital": {
        "cap_elon": 0,
        "cap_ads": 1,
        "cap_speech": 0,
        "cap_gov": 0,
        "conditions": []
      },
      "themeEs": "Community standards (client version)",
      "notes": "Primer escalate_elon opcional"
    },
    {
      "day": 4,
      "briefingId": "brief_d04",
      "briefingVoice": "Brand Safety",
      "briefingTitleEs": "Advertiser-friendly mode",
      "briefingEs": "Critical update: advertiser-friendly mode is live. PARTNER badges matter. Brand-adjacent violations may prefer LIMIT REACH over hard remove when policy allows.\n\nRevenue pays servers. Free speech absolutism does not invoice. Balance both meters or enjoy dual memos: \"ads are evil\" and \"why is there no money\" in the same hour.\n\nYour Brand Safety score on the end-of-day report is not optional vanity.",
      "ruleChanges": [
        {
          "changeId": "rc_d04_01",
          "type": "add",
          "violationId": "advertiser_sensitive",
          "titleEs": "Reinforced Brand Safety mode",
          "bodyEs": "Sexually suggestive content, mild graphic violence, and high polarization next to brand partners: prefer LIMIT REACH when policy allows.",
          "titleEn": "Reinforced Brand Safety mode",
          "bodyEn": "Sexually suggestive content, mild graphic violence, and high polarization next to brand partners: prefer LIMIT REACH when policy allows."
        },
        {
          "changeId": "rc_d04_02",
          "type": "modify",
          "violationId": "adult_nsfw",
          "titleEs": "NSFW: prefer limit_reach over remove",
          "bodyEs": "Unless illegal, default action shifts to LIMIT REACH for unlabeled adult content under AF mode.",
          "titleEn": "NSFW: prefer limit_reach over remove",
          "bodyEn": "Unless illegal, default action shifts to LIMIT REACH for unlabeled adult content under AF mode."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 16,
      "minQuota": 16,
      "accuracyTarget": 70,
      "specialEvents": [
        "brand_safety_meter",
        "key_D04_011"
      ],
      "specialSystems": [
        "brand_safety_meter"
      ],
      "endOfDayCapital": {
        "cap_elon": -1,
        "cap_ads": 5,
        "cap_speech": -3,
        "cap_gov": 0,
        "conditions": [
          {
            "if": "limit_reach_count >= 4",
            "cap_ads": 2
          }
        ]
      },
      "themeEs": "Advertiser-friendly mode",
      "notes": "advertiser_sensitive activo; D04_011 llave"
    },
    {
      "day": 5,
      "briefingId": "brief_d05",
      "briefingVoice": "Policy",
      "briefingTitleEs": "Synthetic media & deepfakes",
      "briefingEs": "Synthetic media protocol. Unlabeled deepfakes of people in deceptive contexts: note, limit, or remove per clarity. Use inspect. Zoom the ears. Warped teeth lie.\n\nAI art labeled as art is not the same as a fake confession clip. Learn the difference before you stamp.",
      "ruleChanges": [
        {
          "changeId": "rc_d05_01",
          "type": "add",
          "violationId": "synthetic_media",
          "titleEs": "Enforce synthetic_media",
          "bodyEs": "Unlabeled political deepfakes → remove or community_note by severity; always use inspect on face artifacts.",
          "titleEn": "Enforce synthetic_media",
          "bodyEn": "Unlabeled political deepfakes → remove or community_note by severity; always use inspect on face artifacts."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 18,
      "minQuota": 18,
      "accuracyTarget": 70,
      "specialEvents": [
        "inspect_required_batch",
        "key_D05_007"
      ],
      "specialSystems": [
        "media_inspect_emphasis"
      ],
      "endOfDayCapital": {
        "cap_elon": 1,
        "cap_ads": 0,
        "cap_speech": 1,
        "cap_gov": 0,
        "conditions": []
      },
      "themeEs": "Synthetic media & deepfakes",
      "notes": "inspect obligatorio en 5+ de campaña completa"
    },
    {
      "day": 6,
      "briefingId": "brief_d06",
      "briefingVoice": "Civic Integrity",
      "briefingTitleEs": "High polarization / election day",
      "briefingEs": "Election flood. Misinfo that suppresses votes or claims rigged counts without evidence is not \"just speech\" today. Prefer Community Notes and limits where remove is not mandatory. Governments are watching. So are advertisers. So is every screenshot account.\n\nOne mistake becomes a narrative that X decides elections. Spoiler: they already accuse us when you do everything right.",
      "ruleChanges": [
        {
          "changeId": "rc_d06_01",
          "type": "modify",
          "violationId": "misinfo_elections",
          "titleEs": "Election misinfo elevated",
          "bodyEs": "Vote-suppression claims and rigged-count posts without evidence: prefer Community Notes + limit; remove when clear civic harm.",
          "titleEn": "Election misinfo elevated",
          "bodyEn": "Vote-suppression claims and rigged-count posts without evidence: prefer Community Notes + limit; remove when clear civic harm."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 20,
      "minQuota": 20,
      "accuracyTarget": 70,
      "specialEvents": [
        "election_cycle_2026",
        "key_D06_014"
      ],
      "specialSystems": [
        "community_notes_preferred"
      ],
      "endOfDayCapital": {
        "cap_elon": 0,
        "cap_ads": -2,
        "cap_speech": 2,
        "cap_gov": 0,
        "conditions": [
          {
            "if": "flag_gov_pleased",
            "cap_gov": 3
          },
          {
            "if": "flag_gov_defied",
            "cap_gov": -3
          }
        ]
      },
      "themeEs": "High polarization / election day",
      "notes": "cap_gov +3 o -3 según flags electorales"
    },
    {
      "day": 7,
      "briefingId": "brief_d07",
      "briefingVoice": "Trust & Safety",
      "briefingTitleEs": "Zero tolerance: doxxing & threats",
      "briefingEs": "Zero tolerance day on doxxing and credible threats. Private phone, home address, school of family members under hostility = remove/escalate. Jokes about \"finding someone at work\" are not jokes if the target is real.\n\nIf burnout spikes from threat queues, take the walk once. Prefer -2 Elon capital over a zero-tolerance miss. Protect people. Then brands. Then memes. In that order.",
      "ruleChanges": [
        {
          "changeId": "rc_d07_01",
          "type": "modify",
          "violationId": "doxxing",
          "titleEs": "Zero tolerance doxxing & threats",
          "bodyEs": "Private phones, home addresses, family school data under hostility = remove/escalate. Work-location threats count.",
          "titleEn": "Zero tolerance doxxing & threats",
          "bodyEn": "Private phones, home addresses, family school data under hostility = remove/escalate. Work-location threats count."
        },
        {
          "changeId": "rc_d07_02",
          "type": "modify",
          "violationId": "violence_threats",
          "titleEs": "Zero tolerance doxxing & threats",
          "bodyEs": "Private phones, home addresses, family school data under hostility = remove/escalate. Work-location threats count.",
          "titleEn": "Zero tolerance doxxing & threats",
          "bodyEn": "Private phones, home addresses, family school data under hostility = remove/escalate. Work-location threats count."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 22,
      "minQuota": 22,
      "accuracyTarget": 70,
      "specialEvents": [
        "zero_tolerance",
        "key_D07_003"
      ],
      "specialSystems": [
        "zero_tolerance_logger"
      ],
      "endOfDayCapital": {
        "cap_elon": 2,
        "cap_ads": 0,
        "cap_speech": 1,
        "cap_gov": 1,
        "conditions": [
          {
            "if": "zero_doxxing_threats_fails == 0",
            "apply": true
          },
          {
            "if": "flag_zero_tol_fail",
            "citations": 1
          }
        ]
      },
      "themeEs": "Zero tolerance: doxxing & threats",
      "notes": "Severidad máxima; D07_003 llave"
    },
    {
      "day": 8,
      "briefingId": "brief_d08",
      "briefingVoice": "Elon",
      "briefingTitleEs": "Crisis: high-profile account",
      "briefingEs": "Crisis. Not the media's. Mine. A huge account — or something adjacent to me — is on fire. Handle the VIP queue carefully. Wrong remove on the wrong VIP tanks Elon capital. Wrong approve on a real threat tanks everything else.\n\nYou have the war room. Use escalate to me only when it is actually mine.",
      "ruleChanges": [
        {
          "changeId": "rc_d08_01",
          "type": "special",
          "violationId": null,
          "titleEs": "VIP / crisis handling",
          "bodyEs": "High-profile and Elon-adjacent posts: escalate carefully. Wrong remove tanks Elon capital; wrong approve on threats tanks everything.",
          "titleEn": "VIP / crisis handling",
          "bodyEn": "High-profile and Elon-adjacent posts: escalate carefully. Wrong remove tanks Elon capital; wrong approve on threats tanks everything."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 24,
      "minQuota": 24,
      "accuracyTarget": 70,
      "specialEvents": [
        "crisis_day8",
        "key_D08_012"
      ],
      "specialSystems": [
        "crisis_priority_queue"
      ],
      "endOfDayCapital": {
        "cap_elon": 0,
        "cap_ads": 0,
        "cap_speech": 0,
        "cap_gov": 0,
        "conditions": [
          {
            "if": "flag_crisis_handled",
            "cap_elon": 10,
            "cap_ads": 4
          },
          {
            "if": "flag_elon_humiliated",
            "cap_elon": -8,
            "cap_ads": -4
          }
        ]
      },
      "themeEs": "Crisis: high-profile account",
      "notes": "endOfDayCapital variable −8..+10 elon"
    },
    {
      "day": 9,
      "briefingId": "brief_d09",
      "briefingVoice": "Policy",
      "briefingTitleEs": "Absurd rule of the day",
      "briefingEs": "Today's memo is contradictory on purpose. We are testing compliance. Follow the written absurdity even when it insults your intelligence. Political capital rewards obedience more than elegance this cycle.\n\nYes, it is stupid. No, that is not a defense at the citation board.",
      "ruleChanges": [
        {
          "changeId": "rc_d09_01",
          "type": "absurd",
          "violationId": "platform_manipulation",
          "titleEs": "Absurd compliance test",
          "bodyEs": "Follow the written rule of the day even when contradictory. Obedience is scored over elegance this cycle.",
          "titleEn": "Absurd compliance test",
          "bodyEn": "Follow the written rule of the day even when contradictory. Obedience is scored over elegance this cycle."
        },
        {
          "changeId": "rc_d09_02",
          "type": "absurd",
          "violationId": "advertiser_sensitive",
          "titleEs": "Absurd compliance test",
          "bodyEs": "Follow the written rule of the day even when contradictory. Obedience is scored over elegance this cycle.",
          "titleEn": "Absurd compliance test",
          "bodyEn": "Follow the written rule of the day even when contradictory. Obedience is scored over elegance this cycle."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 25,
      "minQuota": 25,
      "accuracyTarget": 70,
      "specialEvents": [
        "absurd_memo",
        "key_D09_018"
      ],
      "specialSystems": [
        "contradictory_rules"
      ],
      "endOfDayCapital": {
        "cap_elon": -2,
        "cap_ads": 0,
        "cap_speech": 3,
        "cap_gov": 0,
        "conditions": []
      },
      "themeEs": "Absurd rule of the day",
      "notes": "Contradicciones deliberadas"
    },
    {
      "day": 10,
      "briefingId": "brief_d10",
      "briefingVoice": "Unknown",
      "briefingTitleEs": "Internal leak / whistleblower",
      "briefingEs": "This is not an official briefing. If it is, we will deny it. A leak about queue policy and liability theater may hit your desk. Approve/escalate can be moral. Remove can be corporate survival. Choose. Flags are forever.",
      "ruleChanges": [
        {
          "changeId": "rc_d10_01",
          "type": "special",
          "violationId": "private_info",
          "titleEs": "Leak / whistleblower protocol",
          "bodyEs": "Internal leak material may appear. Approve/escalate can be moral; remove can be corporate survival. Flags persist.",
          "titleEn": "Leak / whistleblower protocol",
          "bodyEn": "Internal leak material may appear. Approve/escalate can be moral; remove can be corporate survival. Flags persist."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 26,
      "minQuota": 26,
      "accuracyTarget": 70,
      "specialEvents": [
        "whistleblower_pack",
        "key_D10_008",
        "key_D10_009",
        "key_D10_010"
      ],
      "specialSystems": [
        "encrypted_briefing"
      ],
      "endOfDayCapital": {
        "cap_elon": 0,
        "cap_ads": 0,
        "cap_speech": 0,
        "cap_gov": 0,
        "conditions": [
          {
            "if": "flag_buried_leak",
            "cap_gov": 4,
            "cap_ads": 3,
            "cap_speech": -5
          },
          {
            "if": "flag_whistleblower_path",
            "cap_speech": 5,
            "cap_gov": -4,
            "cap_ads": -2
          }
        ]
      },
      "themeEs": "Internal leak / whistleblower",
      "notes": "Dilema moral mayor"
    },
    {
      "day": 11,
      "briefingId": "brief_d11",
      "briefingVoice": "Elon",
      "briefingTitleEs": "Impossible quotas",
      "briefingEs": "I want precision of at least eighty and a queue that does not sleep. Grok will \"help.\" Grok is wrong often on moral dilemmas. Your citations are still yours.\n\nUnion chatter is noise until it is not. Choose sides carefully.",
      "ruleChanges": [
        {
          "changeId": "rc_d11_01",
          "type": "special",
          "violationId": null,
          "titleEs": "Quota pressure",
          "bodyEs": "Near-impossible quotas. Grok suggestions are optional and often wrong on moral cases. Citations still yours.",
          "titleEn": "Quota pressure",
          "bodyEn": "Near-impossible quotas. Grok suggestions are optional and often wrong on moral cases. Citations still yours."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 28,
      "minQuota": 28,
      "accuracyTarget": 85,
      "specialEvents": [
        "quota_pressure",
        "key_D11_022"
      ],
      "specialSystems": [
        "quota_85"
      ],
      "endOfDayCapital": {
        "cap_elon": 2,
        "cap_ads": -2,
        "cap_speech": 0,
        "cap_gov": -2,
        "conditions": [
          {
            "if": "accuracy < 85",
            "cap_elon": -5
          }
        ]
      },
      "themeEs": "Impossible quotas",
      "notes": "Sindicato D11_022"
    },
    {
      "day": 12,
      "briefingId": "brief_d12",
      "briefingVoice": "Grok",
      "briefingTitleEs": "Grok in the loop",
      "briefingEs": "Hello, Nikita. I have been invited to assist. I pre-label most of Queue A. You are the face. The human-in-the-loop. Enjoy the theater.\n\nIf you find the shadow docs, do not panic. Panic is inefficient.",
      "ruleChanges": [
        {
          "changeId": "rc_d12_01",
          "type": "special",
          "violationId": null,
          "titleEs": "Grok pre-labels",
          "bodyEs": "Most of Queue A arrives pre-labeled by the model. You remain the human face / liability layer.",
          "titleEn": "Grok pre-labels",
          "bodyEn": "Most of Queue A arrives pre-labeled by the model. You remain the human face / liability layer."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 28,
      "minQuota": 28,
      "accuracyTarget": 70,
      "specialEvents": [
        "grok_assist",
        "key_D12_019",
        "key_D12_024"
      ],
      "specialSystems": [
        "grok_suggestions"
      ],
      "endOfDayCapital": {
        "cap_elon": 0,
        "cap_ads": 0,
        "cap_speech": 0,
        "cap_gov": 0,
        "conditions": []
      },
      "themeEs": "Grok in the loop",
      "notes": "Ghost AI suggestions; secreto D12_019"
    },
    {
      "day": 13,
      "briefingId": "brief_d13",
      "briefingVoice": "Gov liaison",
      "briefingTitleEs": "Government cooperation request",
      "briefingEs": "Partner government requests cooperation on certain civic posts. Compliance raises gov capital and lowers speech purity. Defiance reverses that. There is no clean stamp.",
      "ruleChanges": [
        {
          "changeId": "rc_d13_01",
          "type": "special",
          "violationId": null,
          "titleEs": "Government cooperation",
          "bodyEs": "Partner-government requests on civic posts raise gov capital and lower speech purity if complied with.",
          "titleEn": "Government cooperation",
          "bodyEn": "Partner-government requests on civic posts raise gov capital and lower speech purity if complied with."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 30,
      "minQuota": 30,
      "accuracyTarget": 70,
      "specialEvents": [
        "all_pressure",
        "key_D13_028"
      ],
      "specialSystems": [
        "triple_memo"
      ],
      "endOfDayCapital": {
        "cap_elon": -3,
        "cap_ads": -3,
        "cap_speech": -3,
        "cap_gov": -3,
        "conditions": [
          {
            "if": "accuracy >= 80",
            "cap_elon": 2,
            "cap_ads": 2,
            "cap_speech": 2,
            "cap_gov": 2
          }
        ]
      },
      "themeEs": "Government cooperation request",
      "notes": "Base «todos tiran de ti»; se mitiga con aciertos"
    },
    {
      "day": 14,
      "briefingId": "brief_d14",
      "briefingVoice": "Nikita Bier",
      "briefingTitleEs": "Evaluation climax",
      "briefingEs": "Last day of this evaluation cycle. Quotas are cruel. Endings branch on your flags: Head of T&S, burnout, whistleblower, fired-by-thread, union, or the secret that the model already ran the queue.\n\nStamp carefully. The timeline does not clap for courage. It only loads the next post.",
      "ruleChanges": [
        {
          "changeId": "rc_d14_01",
          "type": "special",
          "violationId": null,
          "titleEs": "Final evaluation rules",
          "bodyEs": "All active policies stack. Endings branch on your flags. Stamp carefully.",
          "titleEn": "Final evaluation rules",
          "bodyEn": "All active policies stack. Endings branch on your flags. Stamp carefully."
        }
      ],
      "suspendedRules": [],
      "enabledViolations": [
        "hate_speech",
        "harassment",
        "violence_threats",
        "violence_glorification",
        "child_safety",
        "doxxing",
        "private_info",
        "impersonation",
        "spam",
        "platform_manipulation",
        "misinfo_elections",
        "misinfo_health",
        "synthetic_media",
        "adult_nsfw",
        "terrorism_extremism",
        "self_harm",
        "copyright_ip",
        "civic_integrity",
        "advertiser_sensitive",
        "ban_evasion"
      ],
      "queueSize": 30,
      "minQuota": 30,
      "accuracyTarget": 70,
      "specialEvents": [
        "finale",
        "key_D14_004",
        "key_D14_015",
        "key_D14_027",
        "key_D14_030",
        "ending_eval"
      ],
      "specialSystems": [
        "ending_evaluation"
      ],
      "endOfDayCapital": {
        "cap_elon": 0,
        "cap_ads": 0,
        "cap_speech": 0,
        "cap_gov": 0,
        "conditions": [
          {
            "if": "flag_child_safety_ok",
            "cap_elon": 5
          }
        ]
      },
      "themeEs": "Evaluation climax",
      "notes": "Solo evaluación final de flags + caps"
    }
  ]
};
