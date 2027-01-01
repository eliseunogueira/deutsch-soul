/**
 * Exercise Data - German phrases for pronunciation practice
 * Uses common everyday German sentences for practical learning
 */

import type {
  ListeningExercise,
  ProductionExercise,
  ContextMatchingExercise,
  ErrorCorrectionExercise,
  RecallExercise
} from '../types/exercises';

// ============================================================================
// LISTENING RECOGNITION EXERCISES
// ============================================================================

export const LISTENING_EXERCISES: ListeningExercise[] = [
  {
    id: 'listen-001',
    audioId: 'phoneme_a_short',
    germanText: 'Mann',
    portugueseTranslation: 'homem',
    options: ['Mann', 'Vater', 'Kind', 'Bett'],
    correctAnswer: 'Mann'
  },
  {
    id: 'listen-002',
    audioId: 'phoneme_a_long',
    germanText: 'Vater',
    portugueseTranslation: 'pai',
    options: ['Mann', 'Vater', 'Brot', 'Tag'],
    correctAnswer: 'Vater'
  },
  {
    id: 'listen-003',
    audioId: 'phoneme_e_short',
    germanText: 'Bett',
    portugueseTranslation: 'cama',
    options: ['Bett', 'Haus', 'Tag', 'Wasser'],
    correctAnswer: 'Bett'
  },
  {
    id: 'listen-004',
    audioId: 'phoneme_e_long',
    germanText: 'See',
    portugueseTranslation: 'lago',
    options: ['See', 'Bett', 'Mann', 'Wasser'],
    correctAnswer: 'See'
  },
  {
    id: 'listen-005',
    audioId: 'phoneme_i_long',
    germanText: 'wir',
    portugueseTranslation: 'nós',
    options: ['wir', 'Du', 'er', 'Sie'],
    correctAnswer: 'wir'
  },
  {
    id: 'listen-006',
    audioId: 'phoneme_o_long',
    germanText: 'Boot',
    portugueseTranslation: 'barco',
    options: ['Boot', 'Haus', 'Bett', 'Ohr'],
    correctAnswer: 'Boot'
  },
  {
    id: 'listen-007',
    audioId: 'phoneme_u_long',
    germanText: 'Kuh',
    portugueseTranslation: 'vaca',
    options: ['Kuh', 'Mutter', 'Haus', 'Tag'],
    correctAnswer: 'Kuh'
  },
  {
    id: 'listen-008',
    audioId: 'phoneme_voiced_r',
    germanText: 'Vater',
    portugueseTranslation: 'pai',
    options: ['Vater', 'Wasser', 'Rad', 'Tag'],
    correctAnswer: 'Vater'
  },
  {
    id: 'listen-009',
    audioId: 'phoneme_au',
    germanText: 'Haus',
    portugueseTranslation: 'casa',
    options: ['Haus', 'Aus', 'Braut', 'aus'],
    correctAnswer: 'Haus'
  },
  {
    id: 'listen-010',
    audioId: 'phoneme_ai',
    germanText: 'mein',
    portugueseTranslation: 'meu',
    options: ['mein', 'nein', 'sein', 'drei'],
    correctAnswer: 'mein'
  }
];

// ============================================================================
// PRODUCTION EXERCISES
// ============================================================================

export const PRODUCTION_EXERCISES: ProductionExercise[] = [
  {
    id: 'produce-001',
    prompt: 'Como se pronuncia "homem" em alemão?',
    expectedPhoneme: 'phoneme_a_short',
    feedback: 'Excelente! O "a" curto é [an].'
  },
  {
    id: 'produce-002',
    prompt: 'Como se pronuncia "água" em alemão?',
    expectedPhoneme: 'phoneme_a_long',
    feedback: 'Correto! O "a" longo em "Wasser" é [ˈvasɐ].'
  },
  {
    id: 'produce-003',
    prompt: 'Como se pronuncia "bonito" em alemão?',
    expectedPhoneme: 'phoneme_oe_long',
    feedback: 'Perfeito! O "ö" longo em "schön" é [ʃøːn].'
  },
  {
    id: 'produce-004',
    prompt: 'Como se pronuncia "porta" em alemão?',
    expectedPhoneme: 'phoneme_y_long',
    feedback: 'Muito bem! A transição /yː/ em "Tür" é [tyːɐ̯].'
  },
  {
    id: 'produce-005',
    prompt: 'Como se pronuncia "casa" em alemão?',
    expectedPhoneme: 'phoneme_au',
    feedback: 'Correto! O ditongo /aʊ̯/ em "Haus" é [haʊ̯s].'
  }
];

// ============================================================================
// CONTEXT MATCHING EXERCISES
// ============================================================================

export const CONTEXT_EXERCISES: ContextMatchingExercise[] = [
  {
    id: 'context-001',
    germanPhrase: 'Ich trinke Wasser.',
    contexts: [
      'Pedir bebida em um restaurante',
      'Descrever uma bebida preferida',
      'Comprar água mineral',
      'Falar sobre hidratação'
    ],
    correctContextId: 'context-drink-water'
  },
  {
    id: 'context-002',
    germanPhrase: 'Wo ist die Bahnstation?',
    contexts: [
      'Perguntar sobre horário de trens',
      'Localizar a estação de trem',
      'Comprar ingressos de trem',
      'Descrever a viagem de trem'
    ],
    correctContextId: 'context-find-station'
  },
  {
    id: 'context-003',
    germanPhrase: 'Ich habe Hunger.',
    contexts: [
      'Pedir comida em um restaurante',
      'Descrever um prato',
      'Indicar alergias alimentares',
      'Falar sobre dietas'
    ],
    correctContextId: 'context-food'
  },
  {
    id: 'context-004',
    germanPhrase: 'Können Sie das sprechen?',
    contexts: [
      'Verificar fluência em alemão',
      'Perguntar sobre profissão',
      'Solicitar tradução',
      'Testar conhecimento de língua'
    ],
    correctContextId: 'language-test'
  },
  {
    id: 'context-005',
    germanPhrase: 'Der Kaffee ist heiß.',
    contexts: [
      'Descrever temperatura da bebida',
      'Pedir mais café',
      'Indicar que o café está frio',
      'Falar sobre preferências de café'
    ],
    correctContextId: 'temperature-description'
  }
];

// ============================================================================
// ERROR CORRECTION EXERCISES
// ============================================================================

export const ERROR_CORRECTION_EXERCISES: ErrorCorrectionExercise[] = [
  {
    id: 'error-001',
    sentence: 'Ich gehe heute in die Schule.',
    errors: [
      {
        position: 5,
        type: 'grammatical',
        correction: 'Ich gehe HEUTE nicht in die Schule.' // Example correction
      }
    ]
  },
  {
    id: 'error-002',
    sentence: 'Er hat viele Bücher auf dem Tisch.',
    errors: [
      {
        position: 2,
        type: 'pronunciation',
        correction: 'Er hat viele BÜCHER auf dem Tisch.'
      }
    ]
  },
  {
    id: 'error-003',
    sentence: 'Wir essen um 12 Uhr zum Mittagessen.',
    errors: [
      {
        position: 4,
        type: 'vocabulary',
        correction: 'Wir essen UM 12 UHR zum Mittagessen.'
      }
    ]
  }
];

// ============================================================================
// RECALL EXERCISES
// ============================================================================

export const RECALL_EXERCISES: RecallExercise[] = [
  {
    id: 'recall-001',
    germanPhrase: 'Danke schön!',
    hints: ['Agradecimento em alemão', 'Palavras comuns de cortesia']
  },
  {
    id: 'recall-002',
    germanPhrase: 'Guten Morgen!',
    hints: ['Saudação do dia', 'Usado pela manhã']
  },
  {
    id: 'recall-003',
    germanPhrase: 'Wo ist...? (Como se pronuncia?)',
    hints: ['Pergunta comum', 'Trabalho com localização']
  },
  {
    id: 'recall-004',
    germanPhrase: 'Ich verstehe nicht.',
    hints: ['Expressão útil', 'Dizer que não entendeu']
  },
  {
    id: 'recall-005',
    germanPhrase: 'Bitte schön!',
    hints: ['Resposta a "Danke"', 'Usado como oferecimento']
  }
];

// ============================================================================
// UTILITY FUNCTIONS (similar to perceptionEngine.ts pattern)
// ============================================================================

export function getListeningExercises(count: number = 10): ListeningExercise[] {
  return LISTENING_EXERCISES.slice(0, count);
}

export function getProductionExercises(count: number = 5): ProductionExercise[] {
  return PRODUCTION_EXERCISES.slice(0, count);
}

export function getContextExercises(count: number = 5): ContextMatchingExercise[] {
  return CONTEXT_EXERCISES.slice(0, count);
}

export function getErrorCorrectionExercises(count: number = 3): ErrorCorrectionExercise[] {
  return ERROR_CORRECTION_EXERCISES.slice(0, count);
}

export function getRecallExercises(count: number = 5): RecallExercise[] {
  return RECALL_EXERCISES.slice(0, count);
}