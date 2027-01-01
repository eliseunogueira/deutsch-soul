/**
 * Exercise Data - German phrases for pronunciation practice
 * Uses common everyday German sentences for practical learning
 */

import type {
  ListeningExercise,
  ProductionExercise,
  ContextMatchingExercise,
  ErrorCorrectionExercise,
  RecallExercise,
  ContextOption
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
      { id: 'context-drink-water', text: 'Pedir bebida em um restaurante' },
      { id: 'context-describe-drink', text: 'Descrever uma bebida preferida' },
      { id: 'context-buy-water', text: 'Comprar água mineral' },
      { id: 'context-hydration', text: 'Falar sobre hidratação' }
    ],
    correctContextIndex: 0
  },
  {
    id: 'context-002',
    germanPhrase: 'Wo ist die Bahnstation?',
    contexts: [
      { id: 'context-train-schedule', text: 'Perguntar sobre horário de trens' },
      { id: 'context-find-station', text: 'Localizar a estação de trem' },
      { id: 'context-buy-tickets', text: 'Comprar ingressos de trem' },
      { id: 'context-describe-travel', text: 'Descrever a viagem de trem' }
    ],
    correctContextIndex: 1
  },
  {
    id: 'context-003',
    germanPhrase: 'Ich habe Hunger.',
    contexts: [
      { id: 'context-order-food', text: 'Pedir comida em um restaurante' },
      { id: 'context-describe-dish', text: 'Descrever um prato' },
      { id: 'context-allergies', text: 'Indicar alergias alimentares' },
      { id: 'context-diets', text: 'Falar sobre dietas' }
    ],
    correctContextIndex: 0
  },
  {
    id: 'context-004',
    germanPhrase: 'Können Sie das sprechen?',
    contexts: [
      { id: 'context-fluency-check', text: 'Verificar fluência em alemão' },
      { id: 'context-ask-profession', text: 'Perguntar sobre profissão' },
      { id: 'context-request-translation', text: 'Solicitar tradução' },
      { id: 'context-language-test', text: 'Testar conhecimento de língua' }
    ],
    correctContextIndex: 3
  },
  {
    id: 'context-005',
    germanPhrase: 'Der Kaffee ist heiß.',
    contexts: [
      { id: 'context-temp-description', text: 'Descrever temperatura da bebida' },
      { id: 'context-order-more-coffee', text: 'Pedir mais café' },
      { id: 'context-cold-indication', text: 'Indicar que o café está frio' },
      { id: 'context-coffee-preferences', text: 'Falar sobre preferências de café' }
    ],
    correctContextIndex: 0
  }
];

// ============================================================================
// ERROR CORRECTION EXERCISES
// ============================================================================

export const ERROR_CORRECTION_EXERCISES: ErrorCorrectionExercise[] = [
  {
    id: 'error-001',
    sentence: 'ich geht heute in die schule.',
    errors: [
      {
        position: 0, // "ich" should be capitalized "Ich"
        type: 'grammar',
        correction: 'Ich'
      },
      {
        position: 4, // "geht" should be "gehe" (proper conjugation for ich)
        type: 'grammar',
        correction: 'gehe'
      },
      {
        position: 24, // "schule" should be capitalized "Schule"
        type: 'grammar',
        correction: 'Schule'
      }
    ]
  },
  {
    id: 'error-002',
    sentence: 'Er sind nicht müde aber zu müde.',
    errors: [
      {
        position: 3, // "sind" should be "hat" (wrong conjugation)
        type: 'grammar',
        correction: 'hat'
      }
    ]
  },
  {
    id: 'error-003',
    sentence: 'Wir geht gestern nach Berlin.',
    errors: [
      {
        position: 4, // "geht" should be "ging" (past tense)
        type: 'grammar',
        correction: 'ging'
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