/**
 * Pronunciation Lab Learning Units
 * 6 progressive units covering German phonetics and phonology
 * Source: PHONETIC_REFERENCE.md, PRONUNCIATION_METHODOLOGY.md
 */

export interface LearningUnit {
  id: string;              // "U01", "U02", etc.
  title: string;           // Unit title in Portuguese
  description: string;     // Unit description in Portuguese
  order: number;           // Learning sequence (1-6)
  locked: boolean;         // Locked until previous unit mastered
  phonemesFocus: string[]; // Phoneme IDs focus of this unit
  lessons: LessonInfo[];
}

export interface LessonInfo {
  id: string;
  title: string;
  order: number;
  type: 'phoneme-intro' | 'minimal-pair' | 'production' | 'review';
  phonemesCovered: string[];
  estimatedMinutes: number;
}

export const UNITS: LearningUnit[] = [
  {
    id: 'U01',
    title: 'Fundamentos da Fonética Germanã',
    description: 'Introdução ao sistema fonético do alemão: vogais curtas, sons da língua e posição articulatória.',
    order: 1,
    locked: false,
    phonemesFocus: ['vowel_a_short', 'vowel_e_short', 'consonant_p', 'consonant_b', 'consonant_t', 'consonant_d'],
    lessons: [
      {
        id: 'L01',
        title: 'Vogais Curtas e Consoantes Plosivas',
        order: 1,
        type: 'phoneme-intro',
        phonemesCovered: ['vowel_a_short', 'vowel_e_short', 'consonant_p', 'consonant_b', 'consonant_t', 'consonant_d'],
        estimatedMinutes: 15
      },
      {
        id: 'L02',
        title: 'Prática de Reconhecimento Auditivo',
        order: 2,
        type: 'minimal-pair',
        phonemesCovered: ['vowel_a_short', 'vowel_e_short', 'consonant_p', 'consonant_b', 'consonant_t', 'consonant_d'],
        estimatedMinutes: 10
      }
    ]
  },
  {
    id: 'U02',
    title: 'Vogais Longas e Diftongos',
    description: 'Vogais longas (a, e, i, o, u) e os três principais diftongos do alemão padrão.',
    order: 2,
    locked: false,
    phonemesFocus: ['vowel_a_long', 'vowel_e_long', 'vowel_i_long', 'diphthong_ai', 'diphthong_au', 'diphthong_oy'],
    lessons: [
      {
        id: 'L03',
        title: 'Vogais Longas: Identificação',
        order: 1,
        type: 'phoneme-intro',
        phonemesCovered: ['vowel_a_long', 'vowel_e_long', 'vowel_i_long'],
        estimatedMinutes: 12
      },
      {
        id: 'L04',
        title: 'Diftongos: /ai/, /au/, /ɔʏ̯/',
        order: 2,
        type: 'phoneme-intro',
        phonemesCovered: ['diphthong_ai', 'diphthong_au', 'diphthong_oy'],
        estimatedMinutes: 12
      },
      {
        id: 'L05',
        title: 'Distinção de Vogais Longas',
        order: 3,
        type: 'minimal-pair',
        phonemesCovered: ['vowel_a_long', 'vowel_e_long', 'vowel_i_long', 'diphthong_ai', 'diphthong_au'],
        estimatedMinutes: 10
      }
    ]
  },
  {
    id: 'U03',
    title: 'Umlauts e Sons Redondos',
    description: 'Os quatro umlauts (ä, ö, ü) e suas correspondências com as vogais não redondas.',
    order: 3,
    locked: true,
    phonemesFocus: ['phoneme_oe_short', 'phoneme_oe_long', 'phoneme_y_short', 'phoneme_y_long', 'phoneme_o_short', 'phoneme_o_long'],
    lessons: [
      {
        id: 'L06',
        title: 'Umlaut /ö/ vs /o/',
        order: 1,
        type: 'minimal-pair',
        phonemesCovered: ['phoneme_oe_short', 'phoneme_oe_long', 'phoneme_o_short', 'phoneme_o_long'],
        estimatedMinutes: 15
      },
      {
        id: 'L07',
        title: 'Umlaut /ü/ vs /u/',
        order: 2,
        type: 'minimal-pair',
        phonemesCovered: ['phoneme_y_short', 'phoneme_y_long', 'phoneme_u_short', 'phoneme_u_long'],
        estimatedMinutes: 15
      },
      {
        id: 'L08',
        title: 'Comparação de Umlauts',
        order: 3,
        type: 'production',
        phonemesCovered: ['phoneme_oe_short', 'phoneme_y_short'],
        estimatedMinutes: 10
      }
    ]
  },
  {
    id: 'U04',
    title: 'Fricativos e Affrikatos',
    description: 'Diferenciação entre sons aspiriados e não-aspiriados, e entre frikativos voisados e não-voisados.',
    order: 4,
    locked: true,
    phonemesFocus: ['consonant_s', 'consonant_sh', 'consonant_f', 'consonant_v', 'consonant_pf', 'consonant_z'],
    lessons: [
      {
        id: 'L09',
        title: 'Fricativos /s/ vs /ʃ/',
        order: 1,
        type: 'minimal-pair',
        phonemesCovered: ['consonant_s', 'consonant_sh'],
        estimatedMinutes: 12
      },
      {
        id: 'L10',
        title: 'Fricativos /f/ vs /v/',
        order: 2,
        type: 'minimal-pair',
        phonemesCovered: ['consonant_f', 'consonant_v'],
        estimatedMinutes: 12
      },
      {
        id: 'L11',
        title: 'Affrikato /pf/',
        order: 3,
        type: 'production',
        phonemesCovered: ['consonant_pf', 'consonant_f'],
        estimatedMinutes: 15
      },
      {
        id: 'L12',
        title: 'Frikativ /ç/ vs /x/',
        order: 4,
        type: 'minimal-pair',
        phonemesCovered: ['consonant_sch', 'consonant_ch_ach'],
        estimatedMinutes: 15
      }
    ]
  },
  {
    id: 'U05',
    title: 'Sons Glotalos e Nasais',
    description: 'Entender e produzir corretamente os sons nasais e o glotal tônico alemão.',
    order: 5,
    locked: true,
    phonemesFocus: ['consonant_l', 'consonant_n', 'consonant_m', 'consonant_r', 'consonant_ng'],
    lessons: [
      {
        id: 'L13',
        title: 'Sons Nasais /n/, /m/, /l/',
        order: 1,
        type: 'phoneme-intro',
        phonemesCovered: ['consonant_n', 'consonant_m', 'consonant_l'],
        estimatedMinutes: 10
      },
      {
        id: 'L14',
        title: 'Sons Glotalo /r/',
        order: 2,
        type: 'production',
        phonemesCovered: ['consonant_r'],
        estimatedMinutes: 15
      },
      {
        id: 'L15',
        title: 'Nasal Antepenúltimo /ŋ/',
        order: 3,
        type: 'review',
        phonemesCovered: ['consonant_ng'],
        estimatedMinutes: 10
      }
    ]
  },
  {
    id: 'U06',
    title: 'Consolidação e Revisão',
    description: 'Revisão geral de todos os fonemas, foco em produção clara e distinções críticas.',
    order: 6,
    locked: true,
    phonemesFocus: ['all'], // All phonemes
    lessons: [
      {
        id: 'L16',
        title: 'Teste de Domínio Geral',
        order: 1,
        type: 'review',
        phonemesCovered: ['vowel_a_short', 'vowel_a_long', 'phoneme_y_short', 'phoneme_y_long', 'consonant_p', 'consonant_b', 'consonant_f', 'consonant_v'],
        estimatedMinutes: 20
      },
      {
        id: 'L17',
        title: 'Produção Livre',
        order: 2,
        type: 'production',
        phonemesCovered: ['all'],
        estimatedMinutes: 25
      },
      {
        id: 'L18',
        title: 'Autoavaliação Final',
        order: 3,
        type: 'review',
        phonemesCovered: ['all'],
        estimatedMinutes: 15
      }
    ]
  }
];

// Unit unlock rules
export function getUnitUnlockStatus(unitOrder: number, completedUnits: string[]): boolean {
  if (unitOrder === 1) return true;
  const previousUnitId = `U${String(unitOrder - 1).padStart(2, '0')}`;
  return completedUnits.includes(previousUnitId);
}

// Progress thresholds (0-100)
export const UNIT_MASTERY_THRESHOLD = 80;
export const LESSON_COMPLETION_THRESHOLD = 75;