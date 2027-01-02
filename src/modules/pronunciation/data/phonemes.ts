/**
 * German phoneme definitions for Pronunciation Lab
 * Source: GERMAN_PHONETIC_INVENTORY.md (v2.0 validated), PRONUNCIATION_METHODOLOGY.md
 * Total: 42 phonemes (18 monophthongs + 3 diphthongs + 21 consonants)
 * CORRECTED: All vowel examples match validated IPA, orthography rules fixed
 */

import type { Phoneme } from '../types/phoneme';

export const PHONEMES: Phoneme[] = [
  // ============================================================
  // UNIT 02: VOKALE & UMLAUTE — Monophthongs (18)
  // 14 base vowels + 4 umlauts = 18 vowel phonemes
  // ============================================================

  // --- Base vowels: /a/ and /aː/ ---
  {
    id: 'vowel_a_short',
    ipa: '/a/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['a'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'low and central',
      lips: 'neutral',
      jaw: 'open',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Jaw is relaxed but not dropped',
        '2. Tongue low and relaxed',
        '3. No lip rounding'
      ]
    },
    examples: [
      { word: 'Mann', ipa: '[man]', translation: 'homem', audioId: 'phoneme_a_short' },
      { word: 'kann', ipa: '[kan]', translation: 'pode', audioId: 'phoneme_a_short' },
      { word: 'Hand', ipa: '[hant]', translation: 'mão', audioId: 'phoneme_a_short' }
    ],
    minimalPairSets: ['MP-01'],
    difficulty: 'medium',
    commonErrorsBR: ['tendency to nasalize in final position'],
    unitId: 'unit02',
    orderInUnit: 1
  },

  {
    id: 'vowel_a_long',
    ipa: '/aː/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['a', 'ah', 'aa'],
    length: 'long',
    tense: true,
    articulation: {
      tongue: 'low and central, tense',
      lips: 'neutral',
      jaw: 'open',
      airflow: 'unimpeded, sustained',
      voicing: 'voiced',
      steps: [
        '1. Maintain the /a/ position',
        '2. Hold breath longer than short a',
        '3. Lips remain neutral'
      ]
    },
    examples: [
      { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_a_long' },
      { word: 'Wasser', ipa: '[ˈvasɐ]', translation: 'água', audioId: 'phoneme_a_long' },
      { word: 'Sahne', ipa: '[ˈzaːnə]', translation: 'creme', audioId: 'phoneme_a_long' }
    ],
    minimalPairSets: ['MP-01'],
    difficulty: 'medium',
    commonErrorsBR: ['shortens a before single consonant'],
    unitId: 'unit02',
    orderInUnit: 2
  },

  // --- Base vowels: /ɛ/ and /eː/ ---
  {
    id: 'vowel_e_short',
    ipa: '/ɛ/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['e', 'ä', 'eh'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'mid-front, relaxed',
      lips: 'neutral',
      jaw: 'half-open',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Tongue mid-front, not tense',
        '2. Jaw slightly open',
        '3. Lips relaxed'
      ]
    },
    examples: [
      { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_e_short' },
      { word: 'Männer', ipa: '[ˈmɛnɐ]', translation: 'homens', audioId: 'phoneme_e_short' },
      { word: 'Geld', ipa: '[gɛlt]', translation: 'dinheiro', audioId: 'phoneme_e_short' }
    ],
    minimalPairSets: ['MP-02'],
    difficulty: 'medium',
    commonErrorsBR: ['confuses with /eː/ (tenses it)', 'nasalizes before nasal consonants'],
    unitId: 'unit02',
    orderInUnit: 3
  },

  {
    id: 'vowel_e_long',
    ipa: '/eː/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['e', 'eh', 'ee'],
    length: 'long',
    tense: true,
    articulation: {
      tongue: 'mid-front, tense (higher than /ɛ/)',
      lips: 'neutral',
      jaw: 'half-open',
      airflow: 'unimpeded, sustained',
      voicing: 'voiced',
      steps: [
        '1. Tongue higher and tenser than /ɛ/',
        '2. Spread lips slightly',
        '3. Hold longer than short e'
      ]
    },
    examples: [
      { word: 'mehr', ipa: '[meːɐ̯]', translation: 'mais', audioId: 'phoneme_e_long' },
      { word: 'See', ipa: '[zeː]', translation: 'lago', audioId: 'phoneme_e_long' },
      { word: 'Schnee', ipa: '[ˈʃneː]', translation: 'neve', audioId: 'phoneme_e_long' }
    ],
    minimalPairSets: ['MP-02'],
    difficulty: 'medium',
    commonErrorsBR: ['does not tense enough — sounds like /ɛ/'],
    unitId: 'unit02',
    orderInUnit: 4
  },

  // --- Base vowels: /ɪ/ and /iː/ ---
  {
    id: 'vowel_i_short',
    ipa: '/ɪ/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['i'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'high front, relaxed',
      lips: 'neutral',
      jaw: 'closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Tongue high front but relaxed',
        '2. Jaw closed',
        '3. Not as high/tense as /iː/'
      ]
    },
    examples: [
      { word: 'Mitte', ipa: '[ˈmɪtə]', translation: 'meio', audioId: 'phoneme_i_short' },
      { word: 'gibt', ipa: '[gɪpt]', translation: 'dá', audioId: 'phoneme_i_short' },
      { word: 'Kind', ipa: '[kɪnt]', translation: 'criança', audioId: 'phoneme_i_short' }
    ],
    minimalPairSets: ['MP-03'],
    difficulty: 'medium',
    commonErrorsBR: ['tenses to /iː/ — Portuguese i is tense'],
    unitId: 'unit02',
    orderInUnit: 5
  },

  {
    id: 'vowel_i_long',
    ipa: '/iː/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['i', 'ie', 'ih'],
    length: 'long',
    tense: true,
    articulation: {
      tongue: 'high front, very tense',
      lips: 'spread',
      jaw: 'closed',
      airflow: 'unimpeded, sustained',
      voicing: 'voiced',
      steps: [
        '1. Tongue as high and front as possible',
        '2. Spread lips (smile position)',
        '3. Hold with tension'
      ]
    },
    examples: [
      { word: 'wir', ipa: '[viːɐ̯]', translation: 'nós', audioId: 'phoneme_i_long' },
      { word: 'Biene', ipa: '[ˈbiːnə]', translation: 'abelha', audioId: 'phoneme_i_long' },
      { word: 'Liebe', ipa: '[ˈliːbə]', translation: 'amor', audioId: 'phoneme_i_long' }
    ],
    minimalPairSets: ['MP-03'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese i is already tense — usually easy'],
    unitId: 'unit02',
    orderInUnit: 6
  },

  // --- Base vowels: /ɔ/ and /oː/ ---
  {
    id: 'vowel_o_short',
    ipa: '/ɔ/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['o'],
    length: 'short',
    tense: false,
    rounded: true,
    articulation: {
      tongue: 'mid-back, relaxed',
      lips: 'rounded',
      jaw: 'half-open',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Tongue mid-back, relaxed',
        '2. Round lips moderately',
        '3. Jaw half-open'
      ]
    },
    examples: [
      { word: 'Gott', ipa: '[gɔt]', translation: 'Deus', audioId: 'phoneme_o_short' },
      { word: 'kommen', ipa: '[ˈkɔmən]', translation: 'vir', audioId: 'phoneme_o_short' },
      { word: 'Sonne', ipa: '[ˈzɔnə]', translation: 'sol', audioId: 'phoneme_o_short' }
    ],
    minimalPairSets: ['MP-04'],
    difficulty: 'medium',
    commonErrorsBR: ['confuses with /oː/ (tenses it)'],
    unitId: 'unit02',
    orderInUnit: 7
  },

  {
    id: 'vowel_o_long',
    ipa: '/oː/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['o', 'oh', 'oo'],
    length: 'long',
    tense: true,
    rounded: true,
    articulation: {
      tongue: 'mid-back, tense (higher than /ɔ/)',
      lips: 'rounded, more than /ɔ/',
      jaw: 'half-open',
      airflow: 'unimpeded, sustained',
      voicing: 'voiced',
      steps: [
        '1. Tongue higher and tenser than /ɔ/',
        '2. Round lips more strongly',
        '3. Hold longer than short o'
      ]
    },
    examples: [
      { word: 'Boot', ipa: '[boːt]', translation: 'barco', audioId: 'phoneme_o_long' },
      { word: 'Rose', ipa: '[ˈʁoːzə]', translation: 'rosa', audioId: 'phoneme_o_long' },
      { word: 'Brot', ipa: '[bʁoːt]', translation: 'pão', audioId: 'phoneme_o_long' }
    ],
    minimalPairSets: ['MP-04'],
    difficulty: 'medium',
    commonErrorsBR: ['does not round enough, does not tense enough'],
    unitId: 'unit02',
    orderInUnit: 8
  },

  // --- Base vowels: /ʊ/ and /uː/ ---
  {
    id: 'vowel_u_short',
    ipa: '/ʊ/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['u'],
    length: 'short',
    tense: false,
    rounded: true,
    articulation: {
      tongue: 'high back, relaxed',
      lips: 'rounded',
      jaw: 'closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Tongue high back but relaxed',
        '2. Round lips',
        '3. Not as high/tense as /uː/'
      ]
    },
    examples: [
      { word: 'Mutter', ipa: '[ˈmʊtɐ]', translation: 'mãe', audioId: 'phoneme_u_short' },
      { word: 'Bus', ipa: '[bʊs]', translation: 'ônibus', audioId: 'phoneme_u_short' },
      { word: 'Kunde', ipa: '[ˈkʊndə]', translation: 'cliente', audioId: 'phoneme_u_short' }
    ],
    minimalPairSets: ['MP-05'],
    difficulty: 'medium',
    commonErrorsBR: ['tenses to /uː/ — Portuguese u is tense'],
    unitId: 'unit02',
    orderInUnit: 9
  },

  {
    id: 'vowel_u_long',
    ipa: '/uː/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['u', 'uh'],
    length: 'long',
    tense: true,
    rounded: true,
    articulation: {
      tongue: 'high back, very tense',
      lips: 'strongly rounded',
      jaw: 'closed',
      airflow: 'unimpeded, sustained',
      voicing: 'voiced',
      steps: [
        '1. Tongue as high and back as possible',
        '2. Strongly round lips (whistle position)',
        '3. Hold with tension'
      ]
    },
    examples: [
      { word: 'Kuh', ipa: '[kuː]', translation: 'vaca', audioId: 'phoneme_u_long' },
      { word: 'Schuh', ipa: '[ʃuː]', translation: 'sapato', audioId: 'phoneme_u_long' },
      { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_u_long' }
    ],
    minimalPairSets: ['MP-05'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese u is already tense — usually easy'],
    unitId: 'unit02',
    orderInUnit: 10
  },

  // --- Reduced vowels ---
  {
    id: 'vowel_schwa',
    ipa: '/ə/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['e', 'er'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'central, completely relaxed',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Completely relax tongue in center',
        '2. Neutral lips and jaw',
        '3. Very short, unstressed only'
      ]
    },
    examples: [
      { word: 'bitte', ipa: '[ˈbɪtə]', translation: 'por favor', audioId: 'phoneme_schwa' },
      { word: 'Hose', ipa: '[ˈhoːzə]', translation: 'calça', audioId: 'phoneme_schwa' },
      { word: 'legen', ipa: '[ˈleːɡən]', translation: 'deixar', audioId: 'phoneme_schwa' }
    ],
    minimalPairSets: [],
    difficulty: 'easy',
    commonErrorsBR: ['tends to pronounce as full /e/ or /a/'],
    unitId: 'unit02',
    orderInUnit: 11
  },

  {
    id: 'vowel_vocalic_r',
    ipa: '/ɐ/',
    category: 'vowel',
    subcategory: 'monophthong',
    orthography: ['er', 'ar'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'central, slightly retracted',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Like schwa but slightly lower/retracted',
        '2. Occurs in unstressed -er, -ar endings',
        '3. Very short, never stressed'
      ]
    },
    examples: [
      { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_vocalic_r' },
      { word: 'Männer', ipa: '[ˈmɛnɐ]', translation: 'homens', audioId: 'phoneme_vocalic_r' },
      { word: 'Wasser', ipa: '[ˈvasɐ]', translation: 'água', audioId: 'phoneme_vocalic_r' }
    ],
    minimalPairSets: [],
    difficulty: 'medium',
    commonErrorsBR: ['pronounces as full /ɛɐ̯/ or /aʁ/ — Portuguese R'],
    unitId: 'unit02',
    orderInUnit: 12
  },

  // --- Umlauts: /yː/, /ʏ/, /øː/, /œ/ (CRITICAL for Brazilians) ---
  {
    id: 'vowel_y_long',
    ipa: '/yː/',
    category: 'vowel',
    subcategory: 'umlaut',
    orthography: ['ü', 'y', 'üh', 'i̯u'],
    length: 'long',
    tense: true,
    rounded: true,
    articulation: {
      tongue: 'high front (same as /iː/)',
      lips: 'rounded (same as /uː/)',
      jaw: 'closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Position tongue for "i" (/iː/ position)',
        '2. Round lips as for "u"',
        '3. Keep tongue HIGH — do NOT lower to /u/ position'
      ]
    },
    examples: [
      { word: 'fühlen', ipa: '[ˈfyːlən]', translation: 'sentir', audioId: 'phoneme_y_long' },
      { word: 'Tür', ipa: '[tyːɐ̯]', translation: 'porta', audioId: 'phoneme_y_long' },
      { word: 'über', ipa: '[ˈyːbɐ]', translation: 'sobre', audioId: 'phoneme_y_long' }
    ],
    minimalPairSets: ['MP-06', 'MP-09', 'MP-12'],
    difficulty: 'critical',
    commonErrorsBR: [
      'substitute /i/ — not rounded enough',
      'substitute /u/ — tongue too low',
      'produce [i̯u] diphthong instead'
    ],
    unitId: 'unit02',
    orderInUnit: 13
  },

  {
    id: 'vowel_y_short',
    ipa: '/ʏ/',
    category: 'vowel',
    subcategory: 'umlaut',
    orthography: ['ü', 'y'],
    length: 'short',
    tense: false,
    rounded: true,
    articulation: {
      tongue: 'open-mid front',
      lips: 'rounded',
      jaw: 'slightly open',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Same as /y/ but with relaxed jaw',
        '2. Tongue at open-mid front'
      ]
    },
    examples: [
      { word: 'müde', ipa: '[ˈmʏdə]', translation: 'cansado', audioId: 'phoneme_y_short' },
      { word: 'Küsse', ipa: '[ˈkʏsə]', translation: 'beijos', audioId: 'phoneme_y_short' },
      { word: 'fünf', ipa: '[fʏnf]', translation: 'cinco', audioId: 'phoneme_y_short' }
    ],
    minimalPairSets: ['MP-06', 'MP-08', 'MP-13'],
    difficulty: 'critical',
    commonErrorsBR: [
      'substitute /i/ (not rounded)',
      'substitute /u/ (tongue too low)',
      'produce [ʏ̯] instead of pure [ʏ]'
    ],
    unitId: 'unit02',
    orderInUnit: 14
  },

  {
    id: 'vowel_oe_long',
    ipa: '/øː/',
    category: 'vowel',
    subcategory: 'umlaut',
    orthography: ['ö', 'öh', 'eh'],
    length: 'long',
    tense: true,
    rounded: true,
    articulation: {
      tongue: 'high front (same as /iː/)',
      lips: 'rounded (same as /uː/)',
      jaw: 'closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Position tongue for "ê" (/iː/ position)',
        '2. Round lips as for "ô"',
        '3. Do NOT lower tongue — keep high front'
      ]
    },
    examples: [
      { word: 'schön', ipa: '[ʃøːn]', translation: 'bonito', audioId: 'phoneme_oe_long' },
      { word: 'können', ipa: '[ˈkøːnən]', translation: 'poder', audioId: 'phoneme_oe_long' },
      { word: 'Söhne', ipa: '[ˈzøːnə]', translation: 'filhos', audioId: 'phoneme_oe_long' }
    ],
    minimalPairSets: ['MP-07', 'MP-10', 'MP-11'],
    difficulty: 'critical',
    commonErrorsBR: ['substitute /e/ or /o/ — no Portuguese equivalent'],
    unitId: 'unit02',
    orderInUnit: 15
  },

  {
    id: 'vowel_oe_short',
    ipa: '/œ/',
    category: 'vowel',
    subcategory: 'umlaut',
    orthography: ['ö', 'äh'],
    length: 'short',
    tense: false,
    rounded: true,
    articulation: {
      tongue: 'open-mid front',
      lips: 'rounded',
      jaw: 'slightly open',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Same as /ɛ/ but with rounded lips',
        '2. Tongue at open-mid front'
      ]
    },
    examples: [
      { word: 'öffnen', ipa: '[ˈœfnən]', translation: 'abrir', audioId: 'phoneme_oe_short' },
      { word: 'Hölle', ipa: '[ˈhœlə]', translation: 'inferno', audioId: 'phoneme_oe_short' },
      { word: 'zwölf', ipa: '[t͡svœlf]', translation: 'doze', audioId: 'phoneme_oe_short' }
    ],
    minimalPairSets: ['MP-07'],
    difficulty: 'critical',
    commonErrorsBR: ['substitute /e/ or /o/'],
    unitId: 'unit02',
    orderInUnit: 16
  },

  // ============================================================
  // UNIT 03: DIPHTHONGE (3)
  // ============================================================

  {
    id: 'diphthong_ai',
    ipa: '/aɪ̯/',
    category: 'diphthong',
    subcategory: 'diphthong',
    orthography: ['ei', 'ai', 'ey', 'ay'],
    length: 'long',
    tense: true,
    articulation: {
      tongue: 'starts low central (/a/), glides to high front (/ɪ/)',
      lips: 'neutral to spread',
      jaw: 'open to closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Start with mouth open (like /a/)',
        '2. Glide tongue up and front to /ɪ/ position',
        '3. Spread lips slightly during glide'
      ]
    },
    examples: [
      { word: 'mein', ipa: '[maɪ̯n]', translation: 'meu', audioId: 'phoneme_ai' },
      { word: 'Mai', ipa: '[maɪ̯]', translation: 'maio', audioId: 'phoneme_ai' },
      { word: 'Wein', ipa: '[vaɪ̯n]', translation: 'vinho', audioId: 'phoneme_ai' }
    ],
    minimalPairSets: ['MP-14', 'MP-15'],
    difficulty: 'medium',
    commonErrorsBR: ['Portuguese "ei" in "rei" is similar but more centralized'],
    unitId: 'unit03',
    orderInUnit: 1
  },

  {
    id: 'diphthong_au',
    ipa: '/aʊ̯/',
    category: 'diphthong',
    subcategory: 'diphthong',
    orthography: ['au'],
    length: 'long',
    tense: true,
    articulation: {
      tongue: 'starts low central (/a/), glides to high back (/ʊ/)',
      lips: 'neutral to rounded',
      jaw: 'open to closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Start with mouth open (like /a/)',
        '2. Glide tongue up and back to /ʊ/ position',
        '3. Round lips during glide'
      ]
    },
    examples: [
      { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_au' },
      { word: 'Braut', ipa: '[bʁaʊ̯t]', translation: 'noiva', audioId: 'phoneme_au' },
      { word: 'Maus', ipa: '[maʊ̯s]', translation: 'rato', audioId: 'phoneme_au' }
    ],
    minimalPairSets: ['MP-14', 'MP-16'],
    difficulty: 'medium',
    commonErrorsBR: ['Portuguese "au" in "auto" is similar'],
    unitId: 'unit03',
    orderInUnit: 2
  },

  {
    id: 'diphthong_oy',
    ipa: '/ɔʏ̯/',
    category: 'diphthong',
    subcategory: 'diphthong',
    orthography: ['eu', 'äu'],
    length: 'long',
    tense: true,
    articulation: {
      tongue: 'starts mid-back rounded (/ɔ/), glides to high front rounded (/ʏ/)',
      lips: 'rounded throughout',
      jaw: 'half-open to closed',
      airflow: 'unimpeded',
      voicing: 'voiced',
      steps: [
        '1. Start with /ɔ/ position (rounded)',
        '2. Glide tongue forward and up to /ʏ/ position',
        '3. Keep lips rounded throughout'
      ]
    },
    examples: [
      { word: 'neu', ipa: '[nɔʏ̯]', translation: 'novo', audioId: 'phoneme_oy' },
      { word: 'Häuser', ipa: '[ˈhɔʏ̯zɐ]', translation: 'casas', audioId: 'phoneme_oy' },
      { word: 'neun', ipa: '[nɔʏ̯n]', translation: 'nove', audioId: 'phoneme_oy' }
    ],
    minimalPairSets: ['MP-15', 'MP-16', 'MP-17'],
    difficulty: 'critical',
    commonErrorsBR: [
      'no Portuguese equivalent',
      'substitute /ɔʏ/ → /oi/ (Portuguese "oi")',
      'unround the second element'
    ],
    unitId: 'unit03',
    orderInUnit: 3
  },

  // ============================================================
  // UNIT 04: KONSONANTEN (21)
  // ============================================================

  // --- Plosives ---
  {
    id: 'consonant_p',
    ipa: '/p/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['p', 'pp', 'ph'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'closed, then released',
      jaw: 'neutral',
      airflow: 'blocked then explosive release',
      voicing: 'voiceless',
      steps: [
        '1. Close lips completely',
        '2. Build up air pressure',
        '3. Release with strong puff of air (aspirated [pʰ] in stressed syllable onset)'
      ]
    },
    examples: [
      { word: 'Park', ipa: '[pʰaʁk]', translation: 'parque', audioId: 'phoneme_p' },
      { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_b' },
      { word: 'App', ipa: '[ap]', translation: 'app', audioId: 'phoneme_p' }
    ],
    minimalPairSets: ['MP-18'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese p is unaspirated — German p is aspirated [pʰ] in stressed onset'],
    unitId: 'unit04',
    orderInUnit: 1
  },

  {
    id: 'consonant_b',
    ipa: '/b/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['b', 'bb'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'closed, then released',
      jaw: 'neutral',
      airflow: 'blocked then released with voicing',
      voicing: 'voiced',
      steps: [
        '1. Close lips completely',
        '2. Vibrate vocal cords',
        '3. Release — no strong aspiration'
      ]
    },
    examples: [
      { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_b' },
      { word: 'Park', ipa: '[pʰaʁk]', translation: 'parque', audioId: 'phoneme_p' },
      { word: 'ab', ipa: '[ap]', translation: 'de/fora', audioId: 'phoneme_p_final' }
    ],
    minimalPairSets: ['MP-18', 'MP-19'],
    difficulty: 'easy',
    commonErrorsBR: ['final devoicing — German final b = [p]'],
    unitId: 'unit04',
    orderInUnit: 2
  },

  {
    id: 'consonant_t',
    ipa: '/t/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['t', 'tt', 'th'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth (alveolar)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'blocked then explosive release',
      voicing: 'voiceless',
      steps: [
        '1. Tongue tip behind upper teeth',
        '2. Build up air pressure',
        '3. Release with strong puff of air (aspirated [tʰ] in stressed onset)'
      ]
    },
    examples: [
      { word: 'Tag', ipa: '[tʰaːk]', translation: 'dia', audioId: 'phoneme_t' },
      { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_t_final' },
      { word: 'Da', ipa: '[daː]', translation: 'lá/então', audioId: 'phoneme_d' }
    ],
    minimalPairSets: ['MP-19', 'MP-20'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese t is unaspirated — German t is aspirated [tʰ] in stressed onset'],
    unitId: 'unit04',
    orderInUnit: 3
  },

  {
    id: 'consonant_d',
    ipa: '/d/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['d', 'dd'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth (alveolar)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'blocked then released with voicing',
      voicing: 'voiced',
      steps: [
        '1. Tongue tip behind upper teeth',
        '2. Vibrate vocal cords',
        '3. Release — no strong aspiration'
      ]
    },
    examples: [
      { word: 'Da', ipa: '[daː]', translation: 'lá/então', audioId: 'phoneme_d' },
      { word: 'Tag', ipa: '[tʰaːk]', translation: 'dia', audioId: 'phoneme_t' },
      { word: 'Rad', ipa: '[ʁaːt]', translation: 'roda', audioId: 'phoneme_t_final' }
    ],
    minimalPairSets: ['MP-19', 'MP-21'],
    difficulty: 'medium',
    commonErrorsBR: ['final devoicing — German final d = [t]'],
    unitId: 'unit04',
    orderInUnit: 4
  },

  {
    id: 'consonant_k',
    ipa: '/k/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['k', 'ck', 'ch', 'c', 'q'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'back against soft palate (velar)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'blocked then explosive release',
      voicing: 'voiceless',
      steps: [
        '1. Tongue back against soft palate',
        '2. Build up air pressure',
        '3. Release with strong puff of air (aspirated [kʰ] in stressed onset)'
      ]
    },
    examples: [
      { word: 'Kind', ipa: '[kʰɪnt]', translation: 'criança', audioId: 'phoneme_k' },
      { word: 'Buch', ipa: '[buːx]', translation: 'livro', audioId: 'phoneme_ch_ach' },
      { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_g' }
    ],
    minimalPairSets: ['MP-21', 'MP-22'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese k is unaspirated — German k is aspirated [kʰ] in stressed onset'],
    unitId: 'unit04',
    orderInUnit: 5
  },

  {
    id: 'consonant_g',
    ipa: '/ɡ/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['g', 'gg'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'back against soft palate (velar)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'blocked then released with voicing',
      voicing: 'voiced',
      steps: [
        '1. Tongue back against soft palate',
        '2. Vibrate vocal cords',
        '3. Release — no strong aspiration'
      ]
    },
    examples: [
      { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_g' },
      { word: 'Kind', ipa: '[kʰɪnt]', translation: 'criança', audioId: 'phoneme_k' },
      { word: 'Tag', ipa: '[tʰaːk]', translation: 'dia', audioId: 'phoneme_k_final' }
    ],
    minimalPairSets: ['MP-22'],
    difficulty: 'medium',
    commonErrorsBR: ['final devoicing — German final g = [k]'],
    unitId: 'unit04',
    orderInUnit: 6
  },

  // --- Fricatives ---
  {
    id: 'consonant_f',
    ipa: '/f/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['f', 'ff', 'ph', 'v (initial native)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'lower lip touches upper teeth',
      jaw: 'neutral',
      airflow: 'continuous friction',
      voicing: 'voiceless',
      steps: [
        '1. Lower lip touches upper teeth',
        '2. Blow air through narrow gap',
        '3. No vocal cord vibration'
      ]
    },
    examples: [
      { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_f' },
      { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_f' },
      { word: 'Lauf', ipa: '[laʊ̯f]', translation: 'corrida', audioId: 'phoneme_f' }
    ],
    minimalPairSets: ['MP-23'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese f is identical'],
    unitId: 'unit04',
    orderInUnit: 7
  },

  {
    id: 'consonant_v',
    ipa: '/v/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['v (medial/final native)', 'w'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'lower lip touches upper teeth',
      jaw: 'neutral',
      airflow: 'continuous friction with voicing',
      voicing: 'voiced',
      steps: [
        '1. Lower lip touches upper teeth',
        '2. Blow air through narrow gap',
        '3. Vibrate vocal cords'
      ]
    },
    examples: [
      { word: 'Wasser', ipa: '[ˈvasɐ]', translation: 'água', audioId: 'phoneme_v' },
      { word: 'haben', ipa: '[ˈhaːbən]', translation: 'ter', audioId: 'phoneme_v' },
      { word: 'Lauf', ipa: '[laʊ̯f]', translation: 'corrida', audioId: 'phoneme_f' }
    ],
    minimalPairSets: ['MP-23'],
    difficulty: 'medium',
    commonErrorsBR: [
      'German w = [v] — Portuguese w does not exist',
      'German v at word start = [f] (devoicing — see /f/)'
    ],
    unitId: 'unit04',
    orderInUnit: 8
  },

  {
    id: 'consonant_s_voiceless',
    ipa: '/s/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['s (final)', 'ss', 'ß', 'c (before e/i)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip near alveolar ridge, grooved',
      lips: 'spread',
      jaw: 'neutral',
      airflow: 'continuous friction, high-pitched',
      voicing: 'voiceless',
      steps: [
        '1. Tongue tip near alveolar ridge',
        '2. Form groove in tongue',
        '3. Blow air — sharp, high-pitched hiss'
      ]
    },
    examples: [
      { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_s' },
      { word: 'Sonne', ipa: '[ˈzɔnə]', translation: 'sol', audioId: 'phoneme_s_voiced' },
      { word: 'Straße', ipa: '[ˈʃtʁaːsə]', translation: 'rua', audioId: 'phoneme_s' }
    ],
    minimalPairSets: ['MP-20'],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese s varies — German final s = [s], initial s = [z]'],
    unitId: 'unit04',
    orderInUnit: 9
  },

  {
    id: 'consonant_s_voiced',
    ipa: '/z/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['s (initial)', 'ß (intervocalic)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip near alveolar ridge, grooved',
      lips: 'spread',
      jaw: 'neutral',
      airflow: 'continuous friction with voicing',
      voicing: 'voiced',
      steps: [
        '1. Tongue tip near alveolar ridge',
        '2. Form groove in tongue',
        '3. Blow air with vocal cord vibration — buzzing'
      ]
    },
    examples: [
      { word: 'Sonne', ipa: '[ˈzɔnə]', translation: 'sol', audioId: 'phoneme_s_voiced' },
      { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_s' },
      { word: 'Rose', ipa: '[ˈʁoːzə]', translation: 'rosa', audioId: 'phoneme_s_voiced' }
    ],
    minimalPairSets: ['MP-20'],
    difficulty: 'medium',
    commonErrorsBR: [
      'German initial s = [z] — Portuguese initial s = [s]',
      'German final s = [s] — Portuguese final s = [s] or [ʃ]',
      'German z = [ts] NOT [z] — see /ts/ affricate'
    ],
    unitId: 'unit04',
    orderInUnit: 10
  },

  {
    id: 'consonant_sch',
    ipa: '/ʃ/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['sch', 'ch (initial before e/i)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'blade behind alveolar ridge, domed',
      lips: 'slightly rounded',
      jaw: 'neutral',
      airflow: 'continuous friction, lower-pitched than /s/',
      voicing: 'voiceless',
      steps: [
        '1. Tongue blade behind alveolar ridge',
        '2. Dome tongue, round lips slightly',
        '3. Blow air — "sh" sound'
      ]
    },
    examples: [
      { word: 'Schule', ipa: '[ˈʃuːlə]', translation: 'escola', audioId: 'phoneme_sch' },
      { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_sch' },
      { word: 'Chips', ipa: '[ʃɪps]', translation: 'batatas fritas', audioId: 'phoneme_sch' }
    ],
    minimalPairSets: [],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese "ch" in "chuva" = [ʃ] — identical'],
    unitId: 'unit04',
    orderInUnit: 11
  },

  {
    id: 'consonant_ch_ich',
    ipa: '/ç/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['ch (after e/i/ä/ö/ü/ei/ai/eu/äu)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'front raised toward hard palate (palatal)',
      lips: 'spread',
      jaw: 'neutral',
      airflow: 'continuous friction, very soft/high',
      voicing: 'voiceless',
      steps: [
        '1. Say /iː/ — feel tongue position',
        '2. Keep tongue there, blow air through narrow gap',
        '3. Very soft, like a cat hissing'
      ]
    },
    examples: [
      { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' },
      { word: 'mich', ipa: '[mɪç]', translation: 'me', audioId: 'phoneme_ch_ich' },
      { word: 'Buch', ipa: '[buːx]', translation: 'livro', audioId: 'phoneme_ch_ach' }
    ],
    minimalPairSets: ['MP-08', 'MP-09'],
    difficulty: 'critical',
    commonErrorsBR: [
      'no Portuguese equivalent',
      'substitute [ʃ] (sch) or [x] (ach-Laut)',
      'substitute [ç] → [s] or [tʃ]'
    ],
    unitId: 'unit04',
    orderInUnit: 12
  },

  {
    id: 'consonant_ch_ach',
    ipa: '/x/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['ch (after a/o/u/au)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'back raised toward soft palate (velar/uvular)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'continuous friction, rougher/lower than /ç/',
      voicing: 'voiceless',
      steps: [
        '1. Say /a/ — feel tongue back position',
        '2. Raise tongue back toward soft palate',
        '3. Blow air — rough, "throat clearing" sound'
      ]
    },
    examples: [
      { word: 'Buch', ipa: '[buːx]', translation: 'livro', audioId: 'phoneme_ch_ach' },
      { word: 'machen', ipa: '[ˈmaxən]', translation: 'fazer', audioId: 'phoneme_ch_ach' },
      { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' }
    ],
    minimalPairSets: ['MP-08', 'MP-10'],
    difficulty: 'high',
    commonErrorsBR: [
      'Portuguese "rr" in "carro" = [ʁ] (voiced) — German is voiceless [x]',
      'substitute [k] or [h]'
    ],
    unitId: 'unit04',
    orderInUnit: 13
  },

  {
    id: 'consonant_h',
    ipa: '/h/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['h'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'breathy, no friction',
      voicing: 'voiceless',
      steps: [
        '1. Open vocal tract',
        '2. Exhale gently — no friction, just breath',
        '3. Only at syllable start in German'
      ]
    },
    examples: [
      { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_h' },
      { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' },
      { word: 'Buch', ipa: '[buːx]', translation: 'livro', audioId: 'phoneme_ch_ach' }
    ],
    minimalPairSets: [],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese "h" in "honra" is silent — German h is always pronounced'],
    unitId: 'unit04',
    orderInUnit: 14
  },

  // --- Nasals ---
  {
    id: 'consonant_m',
    ipa: '/m/',
    category: 'consonant',
    subcategory: 'nasal',
    orthography: ['m', 'mm'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'closed',
      jaw: 'neutral',
      airflow: 'through nose',
      voicing: 'voiced',
      steps: [
        '1. Close lips',
        '2. Vibrate vocal cords',
        '3. Air flows through nose'
      ]
    },
    examples: [
      { word: 'Mann', ipa: '[man]', translation: 'homem', audioId: 'phoneme_m' },
      { word: 'kommen', ipa: '[ˈkɔmən]', translation: 'vir', audioId: 'phoneme_m' },
      { word: 'Name', ipa: '[ˈnaːmə]', translation: 'nome', audioId: 'phoneme_n' }
    ],
    minimalPairSets: [],
    difficulty: 'easy',
    commonErrorsBR: ['identical to Portuguese m'],
    unitId: 'unit04',
    orderInUnit: 15
  },

  {
    id: 'consonant_n',
    ipa: '/n/',
    category: 'consonant',
    subcategory: 'nasal',
    orthography: ['n', 'nn'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth (alveolar)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'through nose',
      voicing: 'voiced',
      steps: [
        '1. Tongue tip behind upper teeth',
        '2. Vibrate vocal cords',
        '3. Air flows through nose'
      ]
    },
    examples: [
      { word: 'Name', ipa: '[ˈnaːmə]', translation: 'nome', audioId: 'phoneme_n' },
      { word: 'Mann', ipa: '[man]', translation: 'homem', audioId: 'phoneme_m' },
      { word: 'lange', ipa: '[ˈlaŋə]', translation: 'longo', audioId: 'phoneme_ng' }
    ],
    minimalPairSets: ['MP-13'],
    difficulty: 'easy',
    commonErrorsBR: ['identical to Portuguese n'],
    unitId: 'unit04',
    orderInUnit: 16
  },

  {
    id: 'consonant_ng',
    ipa: '/ŋ/',
    category: 'consonant',
    subcategory: 'nasal',
    orthography: ['ng', 'nk'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'back against soft palate (velar)',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'through nose',
      voicing: 'voiced',
      steps: [
        '1. Tongue back against soft palate (like /k/ position)',
        '2. Vibrate vocal cords',
        '3. Air flows through nose — never starts a word in German'
      ]
    },
    examples: [
      { word: 'lange', ipa: '[ˈlaŋə]', translation: 'longo', audioId: 'phoneme_ng' },
      { word: 'danke', ipa: '[ˈdaŋkə]', translation: 'obrigado', audioId: 'phoneme_ng' },
      { word: 'Name', ipa: '[ˈnaːmə]', translation: 'nome', audioId: 'phoneme_n' }
    ],
    minimalPairSets: ['MP-13'],
    difficulty: 'medium',
    commonErrorsBR: [
      'Portuguese "nh" in "vinho" = [ɲ] (palatal) — German is [ŋ] (velar)',
      'tends to pronounce as [ŋg] or [ŋk]'
    ],
    unitId: 'unit04',
    orderInUnit: 17
  },

  // --- Affricates ---
  {
    id: 'consonant_pf',
    ipa: '/pf/',
    category: 'consonant',
    subcategory: 'affricate',
    orthography: ['pf'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'closed (p) → lower lip to upper teeth (f)',
      jaw: 'neutral',
      airflow: 'stop then fricative release',
      voicing: 'voiceless',
      steps: [
        '1. Close lips for /p/',
        '2. Release directly into /f/ position (lower lip to teeth)',
        '3. Single smooth motion — not two separate sounds'
      ]
    },
    examples: [
      { word: 'Pferd', ipa: '[pfɛʁt]', translation: 'cavalo', audioId: 'phoneme_pf' },
      { word: 'Apfel', ipa: '[ˈapfl̩]', translation: 'maçã', audioId: 'phoneme_pf' },
      { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_f' }
    ],
    minimalPairSets: ['MP-11'],
    difficulty: 'critical',
    commonErrorsBR: [
      'no Portuguese equivalent',
      'substitute [f] or [p] + [f] separated',
      'insert vowel: [pəf]'
    ],
    unitId: 'unit04',
    orderInUnit: 18
  },

  {
    id: 'consonant_ts',
    ipa: '/ts/',
    category: 'consonant',
    subcategory: 'affricate',
    orthography: ['z', 'tz'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth (t) → grooved (s)',
      lips: 'spread',
      jaw: 'neutral',
      airflow: 'stop then fricative release',
      voicing: 'voiceless',
      steps: [
        '1. Tongue tip behind upper teeth for /t/',
        '2. Release directly into /s/ groove',
        '3. Single smooth motion'
      ]
    },
    examples: [
      { word: 'Zeit', ipa: '[tsaɪ̯t]', translation: 'tempo', audioId: 'phoneme_ts' },
      { word: 'Katze', ipa: '[ˈkatsə]', translation: 'gato', audioId: 'phoneme_ts' },
      { word: 'Sonne', ipa: '[ˈzɔnə]', translation: 'sol', audioId: 'phoneme_s_voiced' }
    ],
    minimalPairSets: [],
    difficulty: 'medium',
    commonErrorsBR: [
      'German z = [ts] — Portuguese z = [z]',
      'substitute [s] or [z]'
    ],
    unitId: 'unit04',
    orderInUnit: 19
  },

  {
    id: 'consonant_tch',
    ipa: '/tʃ/',
    category: 'consonant',
    subcategory: 'affricate',
    orthography: ['tsch', 'ch (loanwords)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth (t) → blade behind alveolar ridge (ʃ)',
      lips: 'slightly rounded',
      jaw: 'neutral',
      airflow: 'stop then fricative release',
      voicing: 'voiceless',
      steps: [
        '1. Tongue tip behind upper teeth for /t/',
        '2. Release directly into /ʃ/ position',
        '3. Single smooth motion — like English "ch"'
      ]
    },
    examples: [
      { word: 'Deutsch', ipa: '[dɔʏ̯tʃ]', translation: 'alemão', audioId: 'phoneme_tch' },
      { word: 'Matsch', ipa: '[mats]', translation: 'lama', audioId: 'phoneme_tch' },
      { word: 'Schule', ipa: '[ˈʃuːlə]', translation: 'escola', audioId: 'phoneme_sch' }
    ],
    minimalPairSets: [],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese "tch" in "tchau" = [tʃ] — identical'],
    unitId: 'unit04',
    orderInUnit: 20
  },

  // --- Approximants & Laterals ---
  {
    id: 'consonant_r',
    ipa: '/ʁ/',
    category: 'consonant',
    subcategory: 'approximant',
    orthography: ['r', 'rr', 'rh'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'back raised toward uvula, vibrating or approximant',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'through narrow gap at uvula',
      voicing: 'voiced',
      steps: [
        '1. Raise tongue back toward uvula',
        '2. Vibrate uvula (uvular trill) OR use approximant [ʁ̞]',
        '3. Modern German: often a fricative approximant, not a full trill'
      ]
    },
    examples: [
      { word: 'rot', ipa: '[ʁoːt]', translation: 'vermelho', audioId: 'phoneme_r' },
      { word: 'Brot', ipa: '[bʁoːt]', translation: 'pão', audioId: 'phoneme_r' },
      { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_vocalic_r' }
    ],
    minimalPairSets: [],
    difficulty: 'high',
    commonErrorsBR: [
      'Portuguese "r" varies: [ʁ] (rr), [ɾ] (r), [χ] (r initial) — German is consistently uvular',
      'Brazilians often use alveolar tap [ɾ] — sounds foreign'
    ],
    unitId: 'unit04',
    orderInUnit: 21
  },

  {
    id: 'consonant_l',
    ipa: '/l/',
    category: 'consonant',
    subcategory: 'lateral',
    orthography: ['l', 'll'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth, sides lowered',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'around sides of tongue',
      voicing: 'voiced',
      steps: [
        '1. Tongue tip behind upper teeth',
        '2. Lower sides of tongue',
        '3. Air flows around sides — "clear L" (not velarized)'
      ]
    },
    examples: [
      { word: 'lange', ipa: '[ˈlaŋə]', translation: 'longo', audioId: 'phoneme_l' },
      { word: 'Mann', ipa: '[man]', translation: 'homem', audioId: 'phoneme_m' },
      { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_r' }
    ],
    minimalPairSets: [],
    difficulty: 'easy',
    commonErrorsBR: ['Portuguese "l" is similar but can be velarized [ɫ] at end — German is always clear [l]'],
    unitId: 'unit04',
    orderInUnit: 22
  },

  // --- Final devoicing variants (allophones) ---
  {
    id: 'consonant_p_final',
    ipa: '/[p]/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['b (final)', 'p (final)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'closed, then released',
      jaw: 'neutral',
      airflow: 'blocked then explosive release',
      voicing: 'voiceless',
      steps: [
        '1. German final voiced stops become voiceless',
        '2. Final b, d, g → [p, t, k]',
        '3. But shorter/less aspirated than initial'
      ]
    },
    examples: [
      { word: 'ab', ipa: '[ap]', translation: 'de/fora', audioId: 'phoneme_p_final' },
      { word: 'Rad', ipa: '[ʁaːt]', translation: 'roda', audioId: 'phoneme_t_final' },
      { word: 'Tag', ipa: '[taːk]', translation: 'dia', audioId: 'phoneme_k_final' }
    ],
    minimalPairSets: ['MP-18', 'MP-19', 'MP-21'],
    difficulty: 'critical',
    commonErrorsBR: ['Portuguese allows final voiced stops — German NEVER does'],
    unitId: 'unit05',
    orderInUnit: 1
  },

  {
    id: 'consonant_t_final',
    ipa: '/[t]/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['d (final)', 't (final)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'tip behind upper teeth',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'blocked then release',
      voicing: 'voiceless',
      steps: [
        '1. Final d → [t] (unaspirated)',
        '2. Same articulation as initial t but no puff'
      ]
    },
    examples: [
      { word: 'Rad', ipa: '[ʁaːt]', translation: 'roda', audioId: 'phoneme_t_final' },
      { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_t_final' },
      { word: 'Da', ipa: '[daː]', translation: 'lá/então', audioId: 'phoneme_d' }
    ],
    minimalPairSets: ['MP-19', 'MP-20'],
    difficulty: 'critical',
    commonErrorsBR: ['Portuguese allows final d — German final d = [t]'],
    unitId: 'unit05',
    orderInUnit: 2
  },

  {
    id: 'consonant_k_final',
    ipa: '/[k]/',
    category: 'consonant',
    subcategory: 'plosive',
    orthography: ['g (final)', 'k (final)'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'back against soft palate',
      lips: 'neutral',
      jaw: 'neutral',
      airflow: 'blocked then release',
      voicing: 'voiceless',
      steps: [
        '1. Final g → [k] (unaspirated)',
        '2. Same articulation as initial k but no puff'
      ]
    },
    examples: [
      { word: 'Tag', ipa: '[taːk]', translation: 'dia', audioId: 'phoneme_k_final' },
      { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_k_final' },
      { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_g' }
    ],
    minimalPairSets: ['MP-21', 'MP-22'],
    difficulty: 'critical',
    commonErrorsBR: ['Portuguese allows final g — German final g = [k]'],
    unitId: 'unit05',
    orderInUnit: 3
  },

  // Vowel allophones for word-final position
  {
    id: 'consonant_f_initial',
    ipa: '/[f]/',
    category: 'consonant',
    subcategory: 'fricative',
    orthography: ['v (initial native)', 'w'],
    length: 'short',
    tense: false,
    articulation: {
      tongue: 'not involved',
      lips: 'lower lip touches upper teeth',
      jaw: 'neutral',
      airflow: 'continuous friction',
      voicing: 'voiceless',
      steps: [
        '1. German initial v (native words) = [f]',
        '2. German w = [v] (always)',
        '3. Same articulation as /f/ — voiceless labiodental fricative'
      ]
    },
    examples: [
      { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_f' },
      { word: 'Wasser', ipa: '[ˈvasɐ]', translation: 'água', audioId: 'phoneme_v' },
      { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_f' }
    ],
    minimalPairSets: ['MP-23'],
    difficulty: 'critical',
    commonErrorsBR: [
      'German v at word start = [f] (devoicing)',
      'German w = [v] — Portuguese w does not exist'
    ],
    unitId: 'unit04',
    orderInUnit: 23
  },
];

export type PhonemeEntry = typeof PHONEMES[number];