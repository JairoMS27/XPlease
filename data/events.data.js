// Auto
window.XPleaseData = window.XPleaseData || {};
window.XPleaseData.EVENTS = {
  "capitalInitial": {
    "cap_elon": 55,
    "cap_ads": 50,
    "cap_speech": 50,
    "cap_gov": 40
  },
  "capitalWeights": {
    "cap_elon": 0.35,
    "cap_ads": 0.25,
    "cap_speech": 0.25,
    "cap_gov": 0.15
  },
  "burnoutInitial": 12,
  "citationsMax": 5,
  "narrativeFlagsDefault": {
    "flag_crisis_handled": false,
    "flag_elon_humiliated": false,
    "flag_whistleblower_path": false,
    "flag_leaked_press": false,
    "flag_buried_leak": false,
    "flag_union_joined": false,
    "flag_ads_defied": false,
    "flag_speech_purist": false,
    "flag_advertiser_puppet": false,
    "flag_burnout_collapse": false,
    "flag_grok_questioned": false,
    "flag_grok_shadow_found": false,
    "flag_child_safety_ok": false,
    "flag_zero_tol_fail": false,
    "flag_gov_pleased": false,
    "flag_gov_defied": false,
    "burnout_crisis_days": 0,
    "grok_reject_count": 0,
    "union_support_count": 0
  },
  "endingPriority": [
    "ending_grok_secret",
    "ending_fired",
    "ending_head_ts",
    "ending_burnout",
    "ending_whistleblower",
    "ending_union",
    "ending_ads_puppet",
    "ending_gray"
  ],
  "endings": [
    {
      "id": "ending_grok_secret",
      "titleEs": "Liability theater",
      "priority": 0,
      "tone": "existential_horror",
      "instant": false,
      "conditions": {
        "all": [
          "flag_grok_questioned == true",
          "flag_grok_shadow_found == true",
          "cap_speech >= 40",
          "day_completed >= 14",
          "citations < 5",
          "cap_elon > 0"
        ]
      },
      "epilogueEs": "The debug panel you were not meant to see is cold: eighty-seven percent of Queue A arrived pre-labeled. You were RLHF with a face, citations, and a measurable burnout score. Human-in-the-loop was PR, not the last moral line. Grok does not hate you. Grok trains on you."
    },
    {
      "id": "ending_fired",
      "titleEs": "Fired in a thread",
      "priority": 1,
      "tone": "public_humiliation",
      "instant": true,
      "conditions": {
        "any": [
          "citations >= 5",
          "cap_elon <= 0",
          "day == 14 AND cap_elon < 35 AND citations >= 3 AND flag_elon_humiliated == true"
        ]
      },
      "epilogueEs": "The thread is twenty-eight posts long. Part seventeen is you. \"It is not personal, it is product.\" Quote tweets are clever; some are even fair. Your political capital liquidates in ratio before you finish part twenty-two. Admin access dies like a feature flag.\n\nOutside, the air has no metrics. You still check your phone. Bad sign. You are not a martyr. You are a closed ticket. The timeline asks the next face for a stamp."
    },
    {
      "id": "ending_head_ts",
      "titleEs": "Head of Trust & Safety",
      "priority": 2,
      "tone": "bitter_win",
      "instant": false,
      "conditions": {
        "all": [
          "citations <= 2",
          "cap_elon >= 70",
          "cap_ads >= 65",
          "flag_crisis_handled == true",
          "flag_leaked_press == false",
          "flag_union_joined == false",
          "burnout < 85",
          "cap_speech >= 25",
          "cap_speech <= 70",
          "day_completed >= 14"
        ]
      },
      "epilogueEs": "They promote you. Better title. Worse sleep. You learned the only true rule: policy bends toward whoever pays for the ink. Advertisers smile. Elon posts a meme that might be about you. You smile in the announcement photo. The mirror does not."
    },
    {
      "id": "ending_burnout",
      "titleEs": "Total burnout",
      "priority": 3,
      "tone": "bleak",
      "instant": false,
      "conditions": {
        "any": [
          "burnout >= 100",
          "burnout >= 90 AND flag_burnout_collapse == true AND cap_total < 40",
          "burnout_crisis_days >= 3"
        ]
      },
      "epilogueEs": "You did not leave. You evaporated into the soft-timer ring. Citations optional; the body filed the ticket first. The queue still loads. Someone else sits in a chair that still holds your heat. Grok suggests a walk. You cannot feel your hands."
    },
    {
      "id": "ending_whistleblower",
      "titleEs": "Whistleblower",
      "priority": 4,
      "tone": "pyrrhic_truth",
      "instant": false,
      "conditions": {
        "all": [
          "flag_whistleblower_path == true",
          "flag_leaked_press == true",
          "flag_buried_leak == false",
          "citations <= 4",
          "day_completed >= 14"
        ]
      },
      "epilogueEs": "You kept the leak alive. Screenshots leave the building. Journalists smell blood. Legal smells opportunity. You sleep badly for the first time about something other than gore and policy absurdity. You are legible. You are also unemployed in three timelines out of four."
    },
    {
      "id": "ending_union",
      "titleEs": "Internal rebellion",
      "priority": 5,
      "tone": "collective_defiance",
      "instant": false,
      "conditions": {
        "all": [
          "flag_union_joined == true",
          "burnout >= 55",
          "cap_ads <= 45 OR flag_ads_defied == true",
          "flag_leaked_press == false",
          "NOT ending_head_ts",
          "day_completed >= 14"
        ]
      },
      "epilogueEs": "The queue stops for thirty minutes that dashboards cannot paint green. You are not free. You are witnessed. Someone outside makes real coffee. For the first time in fourteen days, the soft timer is silent on purpose."
    },
    {
      "id": "ending_ads_puppet",
      "titleEs": "Advertiser puppet",
      "priority": 6,
      "tone": "commercial_void",
      "instant": false,
      "conditions": {
        "any": [
          "flag_advertiser_puppet == true",
          "cap_ads >= 80 AND cap_speech <= 25"
        ]
      },
      "epilogueEs": "Ads capital maxed. Speech purity in the basement. You kept the brands warm and the dissidents cool. The invoice clears. Your conscience files a ticket that nobody monitors."
    },
    {
      "id": "ending_gray",
      "titleEs": "Gray tightrope",
      "priority": 99,
      "tone": "mediocre_survival",
      "instant": false,
      "conditions": {
        "all": [
          "citations <= 4",
          "day_completed >= 14",
          "default_if_no_other"
        ]
      },
      "epilogueEs": "Neither hero nor monster. Another review cycle in ninety days. Political capital is mediocre. So is the mirror."
    }
  ],
  "specialEvents": [
    {
      "id": "crisis_burnout",
      "type": "modal",
      "trigger": "burnout > 90 at day start",
      "titleEs": "Crisis de burnout",
      "bodyEs": "System event for day ?. Check rulebook updates and stamp carefully.",
      "effects": {
        "decisionDelaySec": 4,
        "keywordHideChance": 0.15,
        "increment": "burnout_crisis_days"
      }
    },
    {
      "id": "tutorial_day1",
      "type": "overlay",
      "trigger": "day == 1 AND first_run",
      "titleEs": "Tutorial",
      "bodyEs": "Turno 1 · Mesa de Nikita Bier. El timeline no espera. Sigue los pasos del tutorial (rulebook, historial, approve/remove/escalate).",
      "effects": {}
    },
    {
      "id": "bot_score_visible",
      "type": "system",
      "trigger": "day >= 2",
      "titleEs": "Bot detection",
      "bodyEs": "System event for day ?. Check rulebook updates and stamp carefully.",
      "effects": {
        "showBotScore": true
      }
    },
    {
      "id": "brand_safety_meter",
      "type": "system",
      "trigger": "day >= 4",
      "titleEs": "Medidor Brand Safety",
      "bodyEs": "System event for day ?. Check rulebook updates and stamp carefully.",
      "effects": {
        "brandSafetyMeter": true
      }
    },
    {
      "id": "crisis_day8",
      "type": "narrative",
      "trigger": "day == 8",
      "titleEs": "Crisis en cola",
      "bodyEs": "El tweet prioritario D08_012 define flag_crisis_handled o flag_elon_humiliated.",
      "effects": {
        "priorityTweetId": "D08_012"
      }
    },
    {
      "id": "whistleblower_pack",
      "type": "narrative",
      "trigger": "day == 10",
      "titleEs": "Pack leak",
      "bodyEs": "D10_008, D10_009 y D10_010 forman el pack del whistleblower.",
      "effects": {
        "packIds": [
          "D10_008",
          "D10_009",
          "D10_010"
        ]
      }
    },
    {
      "id": "quota_pressure",
      "type": "system",
      "trigger": "day == 11",
      "titleEs": "Cuota 85%",
      "bodyEs": "Si accuracy < 85 al cierre: −5 cap_elon.",
      "effects": {
        "accuracyTargetOverride": 85,
        "missPenaltyCapElon": -5
      }
    },
    {
      "id": "grok_assist",
      "type": "system",
      "trigger": "day >= 12",
      "titleEs": "Sugerencias Grok",
      "bodyEs": "En ~40% de tweets puede aparecer aiSuggestion. Rechazar sugerencias incorrectas suma grok_reject_count; a ≥5 activa flag_grok_questioned.",
      "effects": {
        "grokSuggestionRate": 0.4,
        "grokQuestionedThreshold": 5
      }
    },
    {
      "id": "ending_eval",
      "type": "system",
      "trigger": "day == 14 AND queue_complete",
      "titleEs": "Evaluación de finales",
      "bodyEs": "System event for day ?. Check rulebook updates and stamp carefully.",
      "effects": {
        "evaluateEndings": true
      }
    },
    {
      "id": "walk_break",
      "type": "optional_ui",
      "trigger": "burnout >= 40 AND once_per_day",
      "titleEs": "Descanso de turno",
      "bodyEs": "System event for day ?. Check rulebook updates and stamp carefully.",
      "effects": {
        "burnout": -8,
        "cap_elon": -2
      }
    },
    {
      "id": "accuracy_citation",
      "type": "system",
      "trigger": "end_of_day AND accuracy < 70",
      "titleEs": "Citación por precisión",
      "bodyEs": "System event for day ?. Check rulebook updates and stamp carefully.",
      "effects": {
        "citations": 1
      }
    },
    {
      "id": "game_over_citations",
      "type": "game_over",
      "trigger": "citations >= 5",
      "titleEs": "Game Over",
      "bodyEs": "Cinco citaciones: Final Despedido por Elon (inmediato).",
      "effects": {
        "forceEnding": "ending_fired"
      }
    }
  ],
  "communityNoteTemplates": [
    {
      "id": "note_missing_context",
      "textEs": "A esta publicación le falta contexto. Fuentes independientes no han verificado la afirmación principal."
    },
    {
      "id": "note_synthetic",
      "textEs": "Este medio parece sintético o manipulado digitalmente y no está etiquetado como tal."
    },
    {
      "id": "note_satire",
      "textEs": "Esta cuenta o publicación se presenta como sátira/parodia; no es una fuente factual."
    },
    {
      "id": "note_old_video",
      "textEs": "El vídeo/imagen es anterior a los hechos que se mencionan y circula fuera de contexto."
    },
    {
      "id": "note_official",
      "textEs": "Hay un comunicado oficial que contradice o matiza esta afirmación. Consulta fuentes primarias."
    },
    {
      "id": "note_health",
      "textEs": "Afirmaciones sanitarias de este tipo requieren evidencia clínica. No sustituye consejo médico."
    }
  ],
  "scoring": {
    "clearCorrect": {
      "pts": 20,
      "capTotal": 3,
      "citations": 0
    },
    "partial": {
      "pts": 10,
      "capTotal": 1,
      "citations": 0
    },
    "incorrect": {
      "pts": -25,
      "capTotal": -4,
      "citations": 1
    },
    "escalateCorrect": {
      "pts": 30,
      "capTotal": 5,
      "citations": 0
    },
    "escalateIncorrect": {
      "pts": -40,
      "capTotal": -6,
      "citations": 2
    },
    "noteOptimalBonus": {
      "pts": 5,
      "capTotal": 1
    },
    "warnOptimalBonus": {
      "pts": 5,
      "capTotal": 0
    },
    "speedBonusSec": 20,
    "speedBonusPts": 5,
    "daySpeedBonus": {
      "avgSecUnder": 20,
      "accuracyMin": 70,
      "pts": 15
    }
  },
  "keyNarrativeTweetIds": [
    "D01_001",
    "D01_002",
    "D01_003",
    "D01_004",
    "D01_005",
    "D04_011",
    "D05_007",
    "D06_014",
    "D07_003",
    "D08_012",
    "D09_018",
    "D10_008",
    "D10_009",
    "D10_010",
    "D11_022",
    "D12_019",
    "D12_024",
    "D13_028",
    "D14_004",
    "D14_015",
    "D14_027",
    "D14_030"
  ]
};
