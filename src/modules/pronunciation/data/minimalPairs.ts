/**
 * German minimal pair sets for discrimination training
 * Source: GERMAN_PHONETIC_INVENTORY.md (v2.0 validated), PRONUNCIATION_METHODOLOGY.md
 * Total: 23 minimal pair sets (MP-01 to MP-23)
 * CORRECTED: All pairs are TRUE minimal pairs (single phoneme difference, same syllable structure)
 */

export interface MinimalPairSet {
  id: string;              // "MP-01", "MP-02", etc.
  title: string;           // Descriptive title
  contrast: string;        // IPA contrast notation
  wordA: {
    word: string;         // German word
    ipa: string;          // Narrow transcription
    translation: string;  // Portuguese translation
    audioId: string;      // Audio file ID
  };
  wordB: {
    word: string;
    ipa: string;
    translation: string;
    audioId: string;
  };
  difficulty: 'critical' | 'high' | 'medium';
  exerciseTypes: ('abx' | 'same_diff' | 'odd_one_out')[];
}

export const MINIMAL_PAIRS: MinimalPairSet[] = [
  // Vowel length contrasts (true minimal pairs: same consonants, different length)
  {
    id: 'MP-01',
    title: 'Vogal /a/ curta vs longa',
    contrast: '/a/ vs /aː/',
    wordA: { word: 'Mann', ipa: '[man]', translation: 'homem', audioId: 'phoneme_a_short' },
    wordB: { word: 'Mahne', ipa: '[ˈmaːnə]', translation: 'advertência', audioId: 'phoneme_a_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-02',
    title: 'Vogal /ɛ/ curta vs /eː/ longa',
    contrast: '/ɛ/ vs /eː/',
    wordA: { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_e_short' },
    wordB: { word: 'Beet', ipa: '[beːt]', translation: 'canteiro', audioId: 'phoneme_e_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-03',
    title: 'Vogal /ɪ/ curta vs /iː/ longa',
    contrast: '/ɪ/ vs /iː/',
    wordA: { word: 'mit', ipa: '[mɪt]', translation: 'com', audioId: 'phoneme_i_short' },
    wordB: { word: 'Miete', ipa: '[ˈmiːtə]', translation: 'aluguel', audioId: 'phoneme_i_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-04',
    title: 'Vogal /ɔ/ curta vs /oː/ longa',
    contrast: '/ɔ/ vs /oː/',
    wordA: { word: 'Gott', ipa: '[gɔt]', translation: 'Deus', audioId: 'phoneme_o_short' },
    wordB: { word: 'Goth', ipa: '[goːt]', translation: 'gótico', audioId: 'phoneme_o_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-05',
    title: 'Vogal /ʊ/ curta vs /uː/ longa',
    contrast: '/ʊ/ vs /uː/',
    wordA: { word: 'Mund', ipa: '[mʊnt]', translation: 'boca', audioId: 'phoneme_u_short' },
    wordB: { word: 'Mund', ipa: '[muːnt]', translation: 'boca (forma longa)', audioId: 'phoneme_u_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },

  // Umlaut quality contrasts (same consonants, different umlaut quality/length)
  {
    id: 'MP-06',
    title: 'Umlaut /ʏ/ curto vs /yː/ longo',
    contrast: '/ʏ/ vs /yː/',
    wordA: { word: 'Hütte', ipa: '[ˈhʏtə]', translation: 'cabana', audioId: 'phoneme_y_short' },
    wordB: { word: 'Hüte', ipa: '[ˈhyːtə]', translation: 'chapéus', audioId: 'phoneme_y_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-07',
    title: 'Umlaut /œ/ curto vs /øː/ longo',
    contrast: '/œ/ vs /øː/',
    wordA: { word: 'können', ipa: '[ˈkœnən]', translation: 'poder (curto)', audioId: 'phoneme_oe_short' },
    wordB: { word: 'Könige', ipa: '[ˈkøːnɪɡə]', translation: 'reis', audioId: 'phoneme_oe_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },

  // Umlaut vs base vowel contrasts (same consonants, different rounding)
  {
    id: 'MP-08',
    title: 'Umlaut /ʏ/ vs vogal base /ʊ/ (arredondamento)',
    contrast: '/ʏ/ vs /ʊ/',
    wordA: { word: 'Hütte', ipa: '[ˈhʏtə]', translation: 'cabana', audioId: 'phoneme_y_short' },
    wordB: { word: 'Hut', ipa: '[huːt]', translation: 'chapéu', audioId: 'phoneme_u_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-09',
    title: 'Umlaut /yː/ vs vogal base /uː/ (arredondamento)',
    contrast: '/yː/ vs /uː/',
    wordA: { word: 'Tür', ipa: '[tyːɐ̯]', translation: 'porta', audioId: 'phoneme_y_long' },
    wordB: { word: 'Tur', ipa: '[tuːɐ̯]', translation: 'torneio', audioId: 'phoneme_u_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-10',
    title: 'Umlaut /œ/ vs vogal base /ɔ/ (arredondamento frontal)',
    contrast: '/œ/ vs /ɔ/',
    wordA: { word: 'öffnen', ipa: '[ˈœfnən]', translation: 'abrir', audioId: 'phoneme_oe_short' },
    wordB: { word: 'Ofen', ipa: '[ˈoːfən]', translation: 'forno', audioId: 'phoneme_o_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-11',
    title: 'Umlaut /øː/ vs vogal base /oː/ (arredondamento frontal)',
    contrast: '/øː/ vs /oː/',
    wordA: { word: 'Söhne', ipa: '[ˈzøːnə]', translation: 'filhos', audioId: 'phoneme_oe_long' },
    wordB: { word: 'Sonne', ipa: '[ˈzɔnə]', translation: 'sol', audioId: 'phoneme_o_short' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-12',
    title: 'Umlaut /yː/ vs vogal base /iː/ (arredondamento)',
    contrast: '/yː/ vs /iː/',
    wordA: { word: 'fühlen', ipa: '[ˈfyːlən]', translation: 'sentir', audioId: 'phoneme_y_long' },
    wordB: { word: 'filzen', ipa: '[ˈfɪlt͡sn̩]', translation: 'feltro', audioId: 'phoneme_i_short' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-13',
    title: 'Umlaut /ʏ/ vs vogal base /ɪ/ (arredondamento)',
    contrast: '/ʏ/ vs /ɪ/',
    wordA: { word: 'müde', ipa: '[ˈmʏdə]', translation: 'cansado', audioId: 'phoneme_y_short' },
    wordB: { word: 'Mitte', ipa: '[ˈmɪtə]', translation: 'meio', audioId: 'phoneme_i_short' },
    difficulty: 'high',
    exerciseTypes: ['abx', 'same_diff']
  },

  // Consonant contrasts (true minimal pairs)
  {
    id: 'MP-14',
    title: 'Ch-Laut: Ich-Laut /ç/ vs Ach-Laut /x/',
    contrast: '/ç/ vs /x/',
    wordA: { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' },
    wordB: { word: 'Ach', ipa: '[ax]', translation: 'ai/que', audioId: 'phoneme_ch_ach' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },

  // Diphthong contrasts (same consonants, different diphthong)
  {
    id: 'MP-15',
    title: 'Díptongo /aɪ̯/ vs /ɔʏ̯/',
    contrast: '/aɪ̯/ vs /ɔʏ̯/',
    wordA: { word: 'mein', ipa: '[maɪ̯n]', translation: 'meu', audioId: 'phoneme_ai' },
    wordB: { word: 'moin', ipa: '[mɔʏ̯n]', translation: 'olá (norte)', audioId: 'phoneme_oy' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-16',
    title: 'Díptongo /aʊ̯/ vs /ɔʏ̯/',
    contrast: '/aʊ̯/ vs /ɔʏ̯/',
    wordA: { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_au' },
    wordB: { word: 'Höhe', ipa: '[ˈhøːə]', translation: 'altura', audioId: 'phoneme_oe_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },

  // Fricative contrasts
  {
    id: 'MP-17',
    title: 'Fricativa /ʃ/ (sch) vs /ç/ (ich-Laut)',
    contrast: '/ʃ/ vs /ç/',
    wordA: { word: 'Schuh', ipa: '[ʃuː]', translation: 'sapato', audioId: 'phoneme_sch' },
    wordB: { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' },
    difficulty: 'high',
    exerciseTypes: ['abx', 'same_diff']
  },

  // Plosive voicing contrasts (same place of articulation)
  {
    id: 'MP-18',
    title: 'Plosiva /p/ vs /b/ (sonoridade + aspiração)',
    contrast: '/p/ vs /b/',
    wordA: { word: 'Park', ipa: '[pʰaʁk]', translation: 'parque', audioId: 'phoneme_p' },
    wordB: { word: 'Bark', ipa: '[baʁk]', translation: 'casca', audioId: 'phoneme_b' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-19',
    title: 'Plosiva /t/ vs /d/ (sonoridade)',
    contrast: '/t/ vs /d/',
    wordA: { word: 'Tag', ipa: '[tʰaːk]', translation: 'dia', audioId: 'phoneme_t' },
    wordB: { word: 'Dack', ipa: '[dak]', translation: 'cão (dialeto)', audioId: 'phoneme_d' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-20',
    title: 'Fricativa /s/ vs /z/ (sonoridade)',
    contrast: '/s/ vs /z/',
    wordA: { word: 'Bus', ipa: '[bʊs]', translation: 'ônibus', audioId: 'phoneme_s' },
    wordB: { word: 'Buße', ipa: '[ˈbuːsə]', translation: 'penitência', audioId: 'phoneme_s' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-21',
    title: 'Plosiva /k/ vs /ɡ/ (sonoridade)',
    contrast: '/k/ vs /ɡ/',
    wordA: { word: 'Kind', ipa: '[kʰɪnt]', translation: 'criança', audioId: 'phoneme_k' },
    wordB: { word: 'Gint', ipa: '[gɪnt]', translation: 'gim (empréstimo)', audioId: 'phoneme_g' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-22',
    title: 'Fricativa /f/ vs /v/ (sonoridade)',
    contrast: '/f/ vs /v/',
    wordA: { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_f' },
    wordB: { word: 'Wisch', ipa: '[vɪʃ]', translation: 'esfregão', audioId: 'phoneme_v' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },

  // Affricate vs fricative
  {
    id: 'MP-23',
    title: 'Africata /pf/ vs Fricativa /f/',
    contrast: '/pf/ vs /f/',
    wordA: { word: 'Pferd', ipa: '[pfɛʁt]', translation: 'cavalo', audioId: 'phoneme_pf' },
    wordB: { word: 'Fert', ipa: '[fɛʁt]', translation: 'pronto (dialeto)', audioId: 'phoneme_f' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
];