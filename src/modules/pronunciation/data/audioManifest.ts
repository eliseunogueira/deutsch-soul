/**
 * Audio Manifest for Pronunciation Lab
 * Maps phoneme IDs to audio file URLs
 * Audio files should be generated via Web Speech API or pre-recorded
 */

export interface AudioManifestEntry {
  id: string;
  url?: string;
  description: string;
  phonemeId?: string;
  type: 'phoneme' | 'minimal-pair' | 'example-word';
}

// Audio ID to URL mapping - URLs will be generated via TTS or loaded from storage
export const AUDIO_MANIFEST: Record<string, AudioManifestEntry> = {
  // Vowels - Kurz (short)
  'phoneme_a_short': {
    id: 'phoneme_a_short',
    description: 'Kurza (short a) - as in Mann',
    phonemeId: 'vowel_a_short',
    type: 'phoneme'
  },
  'phoneme_a_long': {
    id: 'phoneme_a_long',
    description: 'Langa (long a) - as in Vater',
    phonemeId: 'vowel_a_long',
    type: 'phoneme'
  },
  'phoneme_e_short': {
    id: 'phoneme_e_short',
    description: 'Kurze (open) - as in Bett',
    phonemeId: 'phoneme_e_short',
    type: 'phoneme'
  },
  'phoneme_e_long': {
    id: 'phoneme_e_long',
    description: 'Langes e (closed) - as in See',
    phonemeId: 'phoneme_e_long',
    type: 'phoneme'
  },
  'phoneme_i_short': {
    id: 'phoneme_i_short',
    description: 'Kurzi (short i) - as in Mitte',
    phonemeId: 'vowel_i_short',
    type: 'phoneme'
  },
  'phoneme_i_long': {
    id: 'phoneme_i_long',
    description: 'Langi (long i) - as in wir',
    phonemeId: 'vowel_i_long',
    type: 'phoneme'
  },
  'phoneme_o_short': {
    id: 'phoneme_o_short',
    description: 'Kurzo (open) - as in Gott',
    phonemeId: 'phoneme_o_short',
    type: 'phoneme'
  },
  'phoneme_o_long': {
    id: 'phoneme_o_long',
    description: 'Langes o - as in Boot',
    phonemeId: 'phoneme_o_long',
    type: 'phoneme'
  },
  'phoneme_u_short': {
    id: 'phoneme_u_short',
    description: 'Kurzu (short u) - as in Mutter',
    phonemeId: 'phoneme_u_short',
    type: 'phoneme'
  },
  'phoneme_u_long': {
    id: 'phoneme_u_long',
    description: 'Langes u - as in Tuch',
    phonemeId: 'phoneme_u_long',
    type: 'phoneme'
  },

  // Umlauts
  'phoneme_oe_short': {
    id: 'phoneme_oe_short',
    description: 'Kurzes ö - as in öffnen',
    phonemeId: 'phoneme_oe_short',
    type: 'phoneme'
  },
  'phoneme_oe_long': {
    id: 'phoneme_oe_long',
    description: 'Langes ö - as in schön',
    phonemeId: 'phoneme_oe_long',
    type: 'phoneme'
  },
  'phoneme_y_short': {
    id: 'phoneme_y_short',
    description: 'Kurzes y (front rounded) - as in müde',
    phonemeId: 'phoneme_y_short',
    type: 'phoneme'
  },
  'phoneme_y_long': {
    id: 'phoneme_y_long',
    description: 'Langes y - as in Tür',
    phonemeId: 'phoneme_y_long',
    type: 'phoneme'
  },
  'phoneme_ue_short': {
    id: 'phoneme_ue_short',
    description: 'Kurzes ü - as in müde (alternative spelling)',
    phonemeId: 'phoneme_y_short',
    type: 'phoneme'
  },
  'phoneme_ue_long': {
    id: 'phoneme_ue_long',
    description: 'Langes ü - as in fühlen',
    phonemeId: 'phoneme_y_long',
    type: 'phoneme'
  },

  // Diphthongs
  'phoneme_ai': {
    id: 'phoneme_ai',
    description: 'Diphthong /aɪ̯/ - as in mein',
    phonemeId: 'diphthong_ai',
    type: 'phoneme'
  },
  'phoneme_au': {
    id: 'phoneme_au',
    description: 'Diphthong /aʊ̯/ - as in Haus',
    phonemeId: 'diphthong_au',
    type: 'phoneme'
  },
  'phoneme_oy': {
    id: 'phoneme_oy',
    description: 'Diphthong /ɔʏ̯/ - as in neu',
    phonemeId: 'diphthong_oy',
    type: 'phoneme'
  },
  'phoneme_ei': {
    id: 'phoneme_ei',
    description: 'Diphthong /aɪ̯/ (in einigen Regionen) - as in nein',
    phonemeId: 'diphthong_ei',
    type: 'phoneme'
  },

  // Consonants
  'phoneme_p': {
    id: 'phoneme_p',
    description: 'Plosiv /p/ (aspiriert) - as in Park',
    phonemeId: 'consonant_p',
    type: 'phoneme'
  },
  'phoneme_b': {
    id: 'phoneme_b',
    description: 'Verschließender Plosiv /b/ - as in Bett',
    phonemeId: 'consonant_b',
    type: 'phoneme'
  },
  'phoneme_t': {
    id: 'phoneme_t',
    description: 'Plosiv /t/ (aspiriert) - as in Tag',
    phonemeId: 'consonant_t',
    type: 'phoneme'
  },
  'phoneme_d': {
    id: 'phoneme_d',
    description: 'Verschließender Plosiv /d/ - as in Da',
    phonemeId: 'consonant_d',
    type: 'phoneme'
  },
  'phoneme_k': {
    id: 'phoneme_k',
    description: 'Plosiv /k/ (aspiriert) - as in Kind',
    phonemeId: 'consonant_k',
    type: 'phoneme'
  },
  'phoneme_g': {
    id: 'phoneme_g',
    description: 'Verschließender Plosiv /ɡ/ - as in gut',
    phonemeId: 'consonant_g',
    type: 'phoneme'
  },
  'phoneme_f': {
    id: 'phoneme_f',
    description: 'Frikativ /f/ - as in Fisch',
    phonemeId: 'consonant_f',
    type: 'phoneme'
  },
  'phoneme_v': {
    id: 'phoneme_v',
    description: 'Gestufter Frikativ /v/ - as in Wasser',
    phonemeId: 'consonant_v',
    type: 'phoneme'
  },
  'phoneme_s': {
    id: 'phoneme_s',
    description: 'Ungestufter Frikativ /s/ - as in Haus',
    phonemeId: 'consonant_s',
    type: 'phoneme'
  },
  'phoneme_z': {
    id: 'phoneme_z',
    description: 'Gestufter Frikativ /z/ - as in Sonne',
    phonemeId: 'consonant_z',
    type: 'phoneme'
  },
  'phoneme_sh': {
    id: 'phoneme_sh',
    description: 'Schlüsselfrikativ /ʃ/ - as in Schule',
    phonemeId: 'consonant_sh',
    type: 'phoneme'
  },
  'phoneme_sch': {
    id: 'phoneme_sch',
    description: 'Retraktierter Frikativ /ç/ - as in ich',
    phonemeId: 'consonant_sch',
    type: 'phoneme'
  },
  'phoneme_ch_ich': {
    id: 'phoneme_ch_ich',
    description: 'Retraktierter Frikativ /ç/ - as in ich',
    phonemeId: 'consonant_sch',
    type: 'phoneme'
  },
  'phoneme_ch_ach': {
    id: 'phoneme_ch_ach',
    description: 'Velufraktiver Frikativ /x/ - as in Buch',
    phonemeId: 'consonant_ch_ach',
    type: 'phoneme'
  },
  'phoneme_pf': {
    id: 'phoneme_pf',
    description: 'Affrikat /pf/ - as in Pferd',
    phonemeId: 'consonant_pf',
    type: 'phoneme'
  },
  'phoneme_ts': {
    id: 'phoneme_ts',
    description: 'Affrikat /ts/ - as in Zeitschrift',
    phonemeId: 'consonant_ts',
    type: 'phoneme'
  },
  'phoneme_ds': {
    id: 'phoneme_ds',
    description: 'Gestufter Affrikat /ds/ - as in mädchen',
    phonemeId: 'consonant_ds',
    type: 'phoneme'
  },
  'phoneme_l': {
    id: 'phoneme_l',
    description: 'Lateral /l/ - as in Lager',
    phonemeId: 'consonant_l',
    type: 'phoneme'
  },
  'phoneme_n': {
    id: 'phoneme_n',
    description: 'Nasal /n/ - as in Nase',
    phonemeId: 'consonant_n',
    type: 'phoneme'
  },
  'phoneme_m': {
    id: 'phoneme_m',
    description: 'Nasal /m/ - as in Mann',
    phonemeId: 'consonant_m',
    type: 'phoneme'
  },
  'phoneme_r': {
    id: 'phoneme_r',
    description: 'Glottofrikativ /ʁ/ - as in rot',
    phonemeId: 'consonant_r',
    type: 'phoneme'
  },
  'phoneme_ng': {
    id: 'phoneme_ng',
    description: 'Nasal /ŋ/ - as in Angst',
    phonemeId: 'consonant_ng',
    type: 'phoneme'
  },
  'phoneme_schwa': {
    id: 'phoneme_schwa',
    description: 'Schwa /ə/ - as in bitte',
    phonemeId: 'vowel_schwa',
    type: 'phoneme'
  },

  // Additional phonemes from examples
  'phoneme_h': {
    id: 'phoneme_h',
    description: 'Glottal fricative /h/ - as in Haus',
    phonemeId: 'consonant_h',
    type: 'phoneme'
  },
  'phoneme_k_final': {
    id: 'phoneme_k_final',
    description: 'Final /k/ (devoiced from g) - as in Tag',
    phonemeId: 'consonant_k_final',
    type: 'phoneme'
  },
  'phoneme_p_final': {
    id: 'phoneme_p_final',
    description: 'Final /p/ (devoiced from b) - as in ab',
    phonemeId: 'consonant_p_final',
    type: 'phoneme'
  },
  'phoneme_s_voiced': {
    id: 'phoneme_s_voiced',
    description: 'Voiced sibilant /z/ - as in Sonne',
    phonemeId: 'consonant_s_voiced',
    type: 'phoneme'
  },
  'phoneme_t_final': {
    id: 'phoneme_t_final',
    description: 'Final /t/ (devoiced from d) - as in Rad',
    phonemeId: 'consonant_t_final',
    type: 'phoneme'
  },
  'phoneme_tch': {
    id: 'phoneme_tch',
    description: 'Affricate /tʃ/ - as in Deutsch',
    phonemeId: 'consonant_tch',
    type: 'phoneme'
  },
  'phoneme_vocalic_r': {
    id: 'phoneme_vocalic_r',
    description: 'Vocalic r (final r) - as in Vater',
    phonemeId: 'consonant_r',
    type: 'phoneme'
  },

  // Example words
  'word_mann': {
    id: 'word_mann',
    description: 'Mann - man',
    type: 'example-word'
  },
  'word_vater': {
    id: 'word_vater',
    description: 'Vater - father',
    type: 'example-word'
  },
  'word_bett': {
    id: 'word_bett',
    description: 'Bett - bed',
    type: 'example-word'
  },
  'word_see': {
    id: 'word_see',
    description: 'See - lake',
    type: 'example-word'
  },
  'word_mitte': {
    id: 'word_mitte',
    description: 'Mitte - middle',
    type: 'example-word'
  },
  'word_wir': {
    id: 'word_wir',
    description: 'wir - we',
    type: 'example-word'
  },

  // Minimal pair examples
  'mp01_mann': {
    id: 'mp01_mann',
    description: 'Mann (a-short) - minimal pair MP-01',
    type: 'minimal-pair'
  },
  'mp01_vater': {
    id: 'mp01_vater',
    description: 'Vater (a-long) - minimal pair MP-01',
    type: 'minimal-pair'
  }
};