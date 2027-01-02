/**
 * German minimal pair sets for discrimination training
 * Source: PHONETIC_REFERENCE.md, PRONUNCIATION_METHODOLOGY.md
 * Total: 23 minimal pair sets (MP-01 to MP-23)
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
  {
    id: 'MP-01',
    title: 'Vogelpaar: Kurz vs Lang',
    contrast: '/a/ vs /aː/',
    wordA: { word: 'Mann', ipa: '[man]', translation: 'homem', audioId: 'phoneme_a_short' },
    wordB: { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'pai', audioId: 'phoneme_a_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-02',
    title: 'Vogelpaar: Gesch Loss vs Eingeschlossen',
    contrast: '/ɛ/ vs /eː/',
    wordA: { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_e_short' },
    wordB: { word: 'See', ipa: '[zeː]', translation: 'lago', audioId: 'phoneme_e_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-03',
    title: 'Vogelpaar: Hoch vs Niedrig',
    contrast: '/ɪ/ vs /iː/',
    wordA: { word: 'Mitte', ipa: '[ˈmɪtə]', translation: 'meio', audioId: 'phoneme_i_short' },
    wordB: { word: 'wir', ipa: '[viːɐ̯]', translation: 'nós', audioId: 'phoneme_i_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-04',
    title: 'Vogelpaar: Aufgerundet vs Nicht aufgerundet',
    contrast: '/ɔ/ vs /oː/',
    wordA: { word: 'Gott', ipa: '[gɔt]', translation: 'Deus', audioId: 'phoneme_o_short' },
    wordB: { word: 'Boot', ipa: '[boːt]', translation: 'barco', audioId: 'phoneme_o_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-05',
    title: 'Vogelpaar: Kurz vs Lang (U)',
    contrast: '/ʊ/ vs /uː/',
    wordA: { word: 'Mutter', ipa: '[ˈmʊtɐ]', translation: 'mãe', audioId: 'phoneme_u_short' },
    wordB: { word: 'Tuch', ipa: '[tuːχ]', translation: 'tecido', audioId: 'phoneme_u_long' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-06',
    title: 'Umlaut /y/ vs /ʏ/ (kurzes vs langes)',
    contrast: '/ʏ/ vs /yː/',
    wordA: { word: 'müde', ipa: '[ˈmʏdə]', translation: 'cansado', audioId: 'phoneme_y_short' },
    wordB: { word: 'fühlen', ipa: '[ˈfyːlən]', translation: 'sentir', audioId: 'phoneme_y_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-07',
    title: 'Umlaut /œ/ vs /øː/',
    contrast: '/œ/ vs /øː/',
    wordA: { word: 'öffnen', ipa: '[ˈœfnən]', translation: 'abrir', audioId: 'phoneme_oe_short' },
    wordB: { word: 'schön', ipa: '[ʃøːn]', translation: 'bonito', audioId: 'phoneme_oe_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-08',
    title: 'Umlaut /ʏ/ vs /ʊ/',
    contrast: '/ʏ/ vs /ʊ/',
    wordA: { word: 'müde', ipa: '[ˈmʏdə]', translation: 'cansado', audioId: 'phoneme_y_short' },
    wordB: { word: 'Mutter', ipa: '[ˈmʊtɐ]', translation: 'mãe', audioId: 'phoneme_u_short' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-09',
    title: 'Umlaut /yː/ vs /uː/',
    contrast: '/yː/ vs /uː/',
    wordA: { word: 'Tür', ipa: '[tyːɐ̯]', translation: 'porta', audioId: 'phoneme_y_long' },
    wordB: { word: 'Tuch', ipa: '[tuːχ]', translation: 'tecido', audioId: 'phoneme_u_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-10',
    title: 'Umlaut /œ/ vs /ɔ/',
    contrast: '/œ/ vs /ɔ/',
    wordA: { word: 'öffnen', ipa: '[ˈœfnən]', translation: 'abrir', audioId: 'phoneme_oe_short' },
    wordB: { word: 'Gott', ipa: '[gɔt]', translation: 'Deus', audioId: 'phoneme_o_short' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-11',
    title: 'Umlaut /øː/ vs /oː/',
    contrast: '/øː/ vs /oː/',
    wordA: { word: 'schön', ipa: '[ʃøːn]', translation: 'bonito', audioId: 'phoneme_oe_long' },
    wordB: { word: 'Rose', ipa: '[ˈʁoːzə]', translation: 'rosa', audioId: 'phoneme_o_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-12',
    title: 'Umlaut /yː/ vs /iː/',
    contrast: '/yː/ vs /iː/',
    wordA: { word: 'fühlen', ipa: '[ˈfyːlən]', translation: 'sentir', audioId: 'phoneme_y_long' },
    wordB: { word: 'wir', ipa: '[viːɐ̯]', translation: 'nós', audioId: 'phoneme_i_long' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-13',
    title: 'Umlaut /ʏ/ vs /ɪ/',
    contrast: '/ʏ/ vs /ɪ/',
    wordA: { word: 'müde', ipa: '[ˈmʏdə]', translation: 'cansado', audioId: 'phoneme_y_short' },
    wordB: { word: 'Mitte', ipa: '[ˈmɪtə]', translation: 'meio', audioId: 'phoneme_i_short' },
    difficulty: 'high',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-14',
    title: 'Ch-Laut: Ich vs Ach',
    contrast: '/ç/ vs /x/',
    wordA: { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' },
    wordB: { word: 'Buch', ipa: '[buːx]', translation: 'livro', audioId: 'phoneme_ch_ach' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-15',
    title: 'Diphthong /ai/ vs /ɔʏ̯/',
    contrast: '/aɪ̯/ vs /ɔʏ̯/',
    wordA: { word: 'mein', ipa: '[maɪ̯n]', translation: 'meu', audioId: 'phoneme_ai' },
    wordB: { word: 'neu', ipa: '[nɔʏ̯]', translation: 'novo', audioId: 'phoneme_oy' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-16',
    title: 'Diphthong /au/ vs /ɔʏ̯/',
    contrast: '/aʊ̯/ vs /ɔʏ̯/',
    wordA: { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_au' },
    wordB: { word: 'neu', ipa: '[nɔʏ̯]', translation: 'novo', audioId: 'phoneme_oy' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-17',
    title: 'Fricative /ʃ/ vs /ç/',
    contrast: '/ʃ/ vs /ç/',
    wordA: { word: 'Schule', ipa: '[ˈʃuːlə]', translation: 'escola', audioId: 'phoneme_sch' },
    wordB: { word: 'ich', ipa: '[ɪç]', translation: 'eu', audioId: 'phoneme_ch_ich' },
    difficulty: 'high',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-18',
    title: 'Plosiv /p/ vs /b/ (Aspirationsunterschied)',
    contrast: '/p/ vs /b/',
    wordA: { word: 'Park', ipa: '[pʰaʁk]', translation: 'parque', audioId: 'phoneme_p' },
    wordB: { word: 'Bett', ipa: '[bɛt]', translation: 'cama', audioId: 'phoneme_b' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-19',
    title: 'Plosiv /t/ vs /d/',
    contrast: '/t/ vs /d/',
    wordA: { word: 'Tag', ipa: '[tʰaːk]', translation: 'dia', audioId: 'phoneme_t' },
    wordB: { word: 'Da', ipa: '[daː]', translation: 'lá/então', audioId: 'phoneme_d' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-20',
    title: 'Frikativ /s/ vs /z/',
    contrast: '/s/ vs /z/',
    wordA: { word: 'Haus', ipa: '[haʊ̯s]', translation: 'casa', audioId: 'phoneme_s' },
    wordB: { word: 'Sonne', ipa: '[ˈzɔnə]', translation: 'sol', audioId: 'phoneme_s_voiced' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
  {
    id: 'MP-21',
    title: 'Plosiv /k/ vs /ɡ/',
    contrast: '/k/ vs /ɡ/',
    wordA: { word: 'Kind', ipa: '[kʰɪnt]', translation: 'criança', audioId: 'phoneme_k' },
    wordB: { word: 'gut', ipa: '[ɡuːt]', translation: 'bom', audioId: 'phoneme_g' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-22',
    title: 'Frikativ /f/ vs /v/',
    contrast: '/f/ vs /v/',
    wordA: { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_f' },
    wordB: { word: 'Wasser', ipa: '[ˈvasɐ]', translation: 'água', audioId: 'phoneme_v' },
    difficulty: 'medium',
    exerciseTypes: ['abx', 'same_diff']
  },
  {
    id: 'MP-23',
    title: 'Affrikat /pf/ vs Frikativ /f/',
    contrast: '/pf/ vs /f/',
    wordA: { word: 'Pferd', ipa: '[pfɛʁt]', translation: 'cavalo', audioId: 'phoneme_pf' },
    wordB: { word: 'Fisch', ipa: '[fɪʃ]', translation: 'peixe', audioId: 'phoneme_f' },
    difficulty: 'critical',
    exerciseTypes: ['abx', 'same_diff', 'odd_one_out']
  },
];
