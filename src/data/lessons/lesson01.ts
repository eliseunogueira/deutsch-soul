// src/data/lessons/lesson01.ts
// src/data/lessons/lesson01.ts
import type {Lesson} from '../../types/lesson';

export const lesson01: Lesson = {
    id: 'lesson-01',
    title: 'Cumprimentos e Apresentação Pessoal',
    level: 'A1 - Iniciante',
    objective: 'Ao final desta lição, você será capaz de cumprimentar alguém e dizer o seu nome de forma informal.',
    context: 'Você acabou de chegar a um intercâmbio em Berlim e está conhecendo seus novos colegas de quarto no primeiro dia.',
    items: [
        {
            id: 'item-01',
            german: 'Hallo, ich bin Anna.',
            portuguese: 'Olá, eu sou a Anna.',
            pronunciationApproximation: 'Rá-lo, ich bin Â-na.',
            ipa: '/ˈhalo, ɪç bɪn ˈana/',
            context: 'Forma padrão e amigável de se apresentar. "Ich bin" é mais comum e natural no dia a dia do que "Ich heiße".',
            vocabularyNotes: 'ich = eu; bin = sou (verbo sein).',
            grammarNotes: 'O verbo "sein" (ser/estar) é irregular. Ich bin, du bist, er/sie/es ist.'
        },
        {
            id: 'item-02',
            german: 'Wie geht es dir?',
            portuguese: 'Como vai você? (Informal)',
            pronunciationApproximation: 'Vi guêt es dir?',
            ipa: '/viː ɡeːt ɛs diːɐ̯/',
            context: 'Usado apenas com amigos, família ou pessoas da mesma idade. "dir" indica informalidade (Du).',
            vocabularyNotes: 'Wie = Como; geht = vai (verbo gehen); es = isso; dir = você (objeto, informal).'
        },
        {
            id: 'item-03',
            german: 'Gut, danke. Und dir?',
            portuguese: 'Bem, obrigado(a). E com você?',
            pronunciationApproximation: 'Gut,ÂN-ke. Und dir?',
            ipa: '/ɡuːt ˈdaŋkə. ʊnt diːɐ̯/',
            context: 'A resposta mais comum e educada para "Wie geht es dir?".',
            vocabularyNotes: 'Gut = bom/bem; danke = obrigado(a); Und = e.'
        }
    ],
    exercises: [
        {
            id: 'ex-01',
            type: 'multiple-choice',
            prompt: 'Como você diria "Olá, eu sou o Paulo" em alemão?',
            options: ['Hallo, ich bin Paulo.', 'Hallo, ich heiße Paulo.', 'Gut, danke.'],
            correctAnswer: 'Hallo, ich bin Paulo.',
            feedback: 'Perfeito! "Ich bin" é a forma mais direta e natural para se apresentar no dia a dia.'
        }
    ]
};