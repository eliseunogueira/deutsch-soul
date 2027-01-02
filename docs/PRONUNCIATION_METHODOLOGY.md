# Pronunciation Lab Methodology

**Deutsch Soul Pronunciation Lab - Metodologia de Ensino de Pronúncia**

---

## Filosofia Pedagógica

O Pronunciation Lab é baseado nos princípios de:

1. **Aprendizagem auditiva ativa** - O aluno deve ouvir, discriminar e reproduzir
2. **Feedback imediato** - Correções rápidas ajudam a ajustar a produção
3. **Progressão gradual** - De fonemas isolados a palavras para frases
4. **Foco no erro comum** - Brazilian Portuguese → German common interference

---

## Arquitetura do Laboratório

### 1. Fonemas (Phoneme Reference)
**Propósito:** Consulta e aprendizado auditivo

- **Visualização:** Grade de todos os 42 fonemas com cores por dificuldade
- **Interatividade:** Clique em qualquer fonema → card com detalhes
- **Conteúdo por fonema:**
  - Símbolo IPA grande e centralizado
  - Nome técnico (em alemão)
  - Posição articulatória (língua, lábios, mandíbULA)
  - Exemplos em alemão com transcrição IPA
  - Áudio de referência (Web Speech API TTS)
  - Observações específicas para falantes BR

### 2. Exercícios de Percepção (Perception Training)
**Propósito:** Treinar a audição discriminativa

#### Tipos de exercícios:

1. **ABX Test** - "Ouça A e B, identifique X"
   - Formato clássico de percepção fonética
   - Feedback: "Correto! Você escolheu B"
   - Exemplo: Mann [an] vs Vater [ˈfaːtɐ] → Ouvir → A/B/X

2. **Same/Diff (SameDiff)** - "São iguais ou diferentes?"
   - Útil para contrastar fonemas curtos vs longos
   - Resposta rápida: ✓ ou ✗

3. **Odd One Out** - "Qual é o diferente?"
   - Três opções, um fonema é o outlier
   - Exemplo: man, bat, sun → "sun" é o diferente

### 3. Exercícios de Produção (Production Training)

#### 3.1 Written Production (Traduzir)
- **Formato:** Ouvir → escrever a palavra em alemão
- **Validação:** Normalização de texto, remoção de diacríticos
- **Feedback:** Imediato com animação ✓/✗

#### 3.2 Recording (Gravar)
- **Formato:** Ouvir referência → gravar → feedback
- **Tecnologia:**
  - MediaRecorder API (gravação)
  - Web Speech API (reconhecimento)
  - Comparação com palavras-alvo
- **Nota:** O scorring precisa de mais desenvolvimento

### 4. Context Matching (Contextualização)
**Propósito:** Usar o fonema/em em situações reais

- O aluno associa a frase à situação apropriada
- Exemplo: "Sprechen Sie Deutsch?" → "Verificar se alguém fala alemão"

### 5. Error Correction (Corrigir)
**Propósito:** Identificar e corrigir erros gramaticais

- Texto com erros → corrigir
- Foco em regras gramaticais básicas

### 6. Recall (Recordar)
**Propósito:** Memória ativa

- Prompt → lembrar a frase
- Dicas fornecidas para scaffolding

---

## Sistema de Progresso

### Métrica de Domínio
```
Mastered = recognitionAccuracy >= 80%
Progressível = dueItems (SM-2 spaced repetition)
```

### Níveis de Dificuldade
| Nível | Cor | Fonemas | Estratégia |
|-------|-----|---------|------------|
| Easy | 🟢 | iː, uː, l, m, n, p, f, sch, tch | Repetição direta |
| Medium | 🟡 | a, aː, e, eː, ɛ, ɪ, ɔ, oː, ʊ, s, z, k, d, g, ts | Par mínimo |
| High | 🟠 | r, x, v, øː | Muitos exemplos |
| Critical | 🔴 | y, yː, œ, œː, ç, pf, au, ɔʏ̯, /r/ uvular | Técnica especial |

---

## Erros Comuns dos Brasileiros

### Grupo 1: Umlauts (Crítico)
- **/yː/ vs /iː/** → Tensão da língua, arredonamento dos lábios
- **/ʏ/ vs /uː/** → Dificuldade com a vogal intermediária
- **/øː/ vs /oː/** → Sem equivalente em português

### Grupo 2: Consoantes
- **/r/ uvular** → Brazilianos usam [ʁ] alveolar ou [h] inicial
- **/ç/ vs /x/** → Falham em reconhecer a diferença

### Grupo 3: Díptongos
- **/ɔʏ̯/** → Tentativa de "oi" português (errado)

### Grupo 4: Toda a língua
- **Devoiced Final** → Pronunciam [b], [d], [g] nas finais

---

## Fluxo Recomendado de Estudo

1. **Explorar a grade de fonemas** (sem pressa)
2. **Ouvir cada fonema 5x + repetir em voz alta**
3. **Fazer exercícios de percepção** (ABX, SameDiff)
4. **Fazer exercícios de produção escrita**
5. **Gravar a pronúncia** (quando disponível)
6. **Revisar com base no progresso** (SM-2)

---

## API de Áudio

### Web Speech API (TTS)
- Usa vozes de sistema por plataforma
- Idioma: de-DE (alemão padrão)
- Fallback: `speakText()` diretamente via `speechSynthesis.speak()`

### Formato de Áudio
```
audioId → exemplo de palavra → TTS síntese
'phoneme_y_long' → 'Tür' → [Web Speech API]
```

---

## Roadmap Técnico

### Próximas implementações
- [ ] Speech Recognition mais preciso (não apenas texto)
- [ ] Análise de FFT para comparação de espectro
- [ ] Feedback visual em tempo real (waveform)
- [ ] Exercícios de díptongo fechado

### Melhorias de UX
- [ ] Repetição espaçada automática
- [ ] Gráficos de progresso detalhados
- [ ] Comparação rápida: minha pronúncia vs referência

---

## Referências

1. Duden - Die Aussprache des Deutschen
2. International Phonetic Association - Handboek
3. German Phonetics by Peter Möhr
4. Wiesinger, J. (2006) - "Verbale und nonverbale Aspekte der deutschen Aussprache"
5. SpeechGen.io German IPA Transcription Guide