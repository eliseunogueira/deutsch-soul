# Design System - Deutsch Soul Premium

## Visão Geral

O design foi reimaginado com uma abordagem premium inspirada na estética da Apple, com foco em:

- **Dark mode nativo** como experiência principal
- **Layout responsivo** para mobile e desktop
- **Animações suaves** (transições de 150-250ms)
- **Tipografia alemã-friendly** com fontes otimizadas

## Paleta de Cores

### Canvas & Surfaces
- `--color-canvas`: #F5F5F7 (light) | #1C1C1E (dark)
- `--color-surface`: #FFFFFF (light) | #2C2C2E (dark)
- `--color-surface-elevated`: #FAFAFA (light) | #3A3A3C (dark)

### Texto
- `--color-text-main`: #1C1C1E (light) | #FAFAFA (dark)
- `--color-text-secondary`: #6E6E73 (light) | #A1A1A6 (dark)
- `--color-text-disabled`: #C7C7CC (light) | #6E6E73 (dark)

### Marca (Alemã Inspirada)
- `--color-brand`: #007A5E (verde alemão)
- `--color-brand-light`: #E6F4F1
- `--color-brand-dark`: #00624A

### Ações
- `--color-action`: #0A84FF (azul Apple-like)
- `--color-action-dark`: #0A78E8

### Estados de Feedback
- **Success**: #34C759 (verde)
- **Warning**: #FF9500 (âmbar)
- **Error**: #FF3B30 (vermelho suave)

### Gênero Alemão
- **Masculino**: Azul (#0A84FF)
- **Feminino**: Coral (#FF5D62)
- **Neutro**: Verde (#34C759)
- **Plural**: Âmbar (#FF9500)

## Tipografia

### Fontes Principais
- **Sans-serif**: Inter - otimizada para interface
- **Serifado**: EB Garamond - elegante para títulos
- **Monoespaçado**: Fira Code - para IPA e códigos

### Tamanhos
| Classe | Tamanho | Uso |
|--------|---------|-----|
| text-xs | 0.75rem / 12px | Labels, badges |
| text-sm | 0.875rem / 14px | Texto secundário |
| text-base | 1rem / 16px | Texto principal |
| text-lg | 1.125rem / 18px | Títulos menores |
| text-xl | 1.25rem / 20px | Títulos |
| text-2xl | 1.875rem / 30px | Títulos grandes |
| text-3xl | 2.25rem / 36px | Títulos de página |

## Componentes UI

### Card (`src/components/ui/Card.tsx`)
```tsx
<Card variant="default" | "elevated" | "subtle">
  {/* Conteúdo */}
</Card>
```

### Button (`src/components/ui/Button.tsx`)
```tsx
<Button variant="primary" | "secondary" | "ghost" | "success" | "warning" | "danger" size="xs" | "sm" | "md" | "lg">
  {/* Conteúdo */}
</Button>
```

### Input (`src/components/ui/Input.tsx`)
```tsx
<Input variant="default" | "outlined" | "filled">
  {/* Conteúdo */}
</Input>
```

## Animações

### Transições
- **Fast**: 150ms - micro-interações
- **Normal**: 250ms - transições de conteúdo
- **Slow**: 350ms - transições maiores

### Easing
```css
ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
```

## Breakpoints Responsivos

| Nome | Largura | Uso |
|------|---------|-----|
| sm | 640px | Mobile landscape |
| md | 768px | Tablet portrait |
| lg | 1024px | Desktop small |
| xl | 1280px | Desktop |
| 2xl | 1536px | Large screens |

## Componentes de Aprendizagem

### ItemCard
- **Design Premium**: Linha superior colorida, badge de gênero sutil
- **Layout**: Imagem -> Tradução -> Pronúncia -> IPA -> Notas
- **Dark Mode**: Suporte total com contraste adequado

### ExerciseRunner
Exercícios com novos estilos:
- **ChoiceExercise**: Botões com bordas mais grossas, seleção com ring focus
- **TranslationProduction**: Input premium com prefixo "DE"
- **SentenceBuilding**: Área de construção com cores de fundo suaves
- **SpeakingExercise**: Feedback visual colorido, animações de gravação

## Migração de Cores

### Antes (Problemático)
- `soul-red`: Cor dificultando a visibilidade
- `text-neutral-800`: Pouco contraste no dark mode

### Depois (Premium)
- `color-brand`: Verde alemão (#007A5E)
- `color-action`: Azul Apple-like (#0A84FF)
- Textos com contraste adequado para ambos os modos

## Acessibilidade

- Contraste WCAG AA para textos
- Foco visível com rings coloridos
- ARIA labels apropriados
- Tamanhos de toque adequados (mínimo 44px)