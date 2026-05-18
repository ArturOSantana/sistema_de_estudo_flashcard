# Sistema de Estudo - Anatomia e Psicologia

Sistema interativo de flashcards e simulados para estudo e fixação de conteúdo de Anatomia e Processos Psicológicos Básicos, desenvolvido com HTML, CSS e JavaScript puro.

## Sobre o Projeto

Aplicação web responsiva criada para facilitar o aprendizado através de dois modos de estudo:
- **Flashcards**: Estudo interativo com cartões de revisão
- **Simulados**: Avaliação por temas com questões objetivas

O sistema foi otimizado para dispositivos móveis e oferece uma experiência de estudo focada e eficiente, com relatórios detalhados e acompanhamento de progresso.

## Conteúdo

### Modo Flashcards - 137 Cards em 5 Tópicos:

1. **Sistema Esquelético** (31 cards)
   - Tecido ósseo e suas características
   - Classificação dos ossos
   - Esqueleto axial e apendicular (206 ossos)
   - Crânio, coluna vertebral e membros
   - Medula óssea e funções

2. **Sensação e Percepção** (41 cards)
   - Diferença entre sensação e percepção
   - Teoria da Gestalt
   - Os 7 sentidos humanos
   - Processos sensoriais
   - Distorções perceptivas e transtornos

3. **Tecidos e Sistema Tegumentar** (29 cards)
   - Tipos de tecidos do corpo
   - Estrutura da pele (epiderme, derme, hipoderme)
   - Células e camadas da epiderme
   - Anexos da pele (pelos, glândulas, unhas)
   - Receptores sensoriais

4. **Conceitos Anatômicos** (18 cards)
   - Terminologia anatômica
   - Posição anatômica e planos de secção
   - Termos de posição e direção
   - Segmentos do corpo
   - Cavidades corporais

5. **Sistema Muscular** (18 cards)
   - Tipos de músculos
   - Componentes anatômicos
   - Classificação muscular
   - Contração e modificações
   - Funções gerais

### Modo Simulado - 240 Questões em 3 Disciplinas:

#### Anatomia (75 questões - 5 temas):
- Sistema Digestório (15 questões)
- Sistema Urinário (15 questões)
- Sistema Tegumentar (15 questões)
- Sistema Muscular (15 questões)
- Conceitos Anatômicos Básicos (15 questões)

#### Processos Psicológicos Básicos (75 questões - 5 temas):
- Pensamento (15 questões)
- Emoções (15 questões)
- Memória (15 questões)
- Sensação e Percepção (15 questões)
- Motivação (15 questões)

#### História da Psicologia (90 questões - 6 temas):
- Fundamentos (15 questões)
- Estruturalismo (15 questões)
- Funcionalismo (15 questões)
- Behaviorismo (15 questões)
- Gestalt (15 questões)
- Psicanálise (15 questões)

### Níveis de Dificuldade:
- **Básico**: Conceitos fundamentais (5 questões por tema)
- **Intermediário**: Conhecimento detalhado (7 questões por tema)
- **Avançado**: Conteúdo especializado (3 questões por tema)

## Funcionalidades

### Modo Flashcards
- Navegação intuitiva entre cards
- Animação de flip para revelar respostas
- Sistema de marcação (Sei / Revisar / Não Sei)
- Filtros por nível de dificuldade
- Seleção de tópicos específicos
- Estatísticas detalhadas por tópico
- Relatório de desempenho
- Exportação de relatórios

### Modo Simulado
- Seleção de disciplina (Anatomia, Processos Psicológicos, História da Psicologia)
- Seleção múltipla de temas dentro da disciplina
- Filtro por dificuldade (Básico, Intermediário, Avançado)
- 20 questões por simulado
- Contador de questões disponíveis
- Botões "Selecionar Todos" e "Limpar Seleção"
- Relatório detalhado com desempenho por tema
- Histórico de tentativas com comparação
- Validação para não misturar disciplinas

### Acompanhamento de Progresso
- Barra de progresso visual
- Contador de cards/questões estudados
- Estatísticas detalhadas por tópico e disciplina
- Relatório de desempenho com gráficos
- Histórico de tentativas anteriores
- Comparação de desempenho entre tentativas
- Armazenamento local de progresso

### Interface
- Design mobile-first responsivo
- Cores calmantes para concentração (tons de verde)
- Atalhos de teclado
- Navegação por gestos (swipe em mobile)
- Interface limpa e profissional
- Sem emojis, linguagem técnica

## Como Usar

### Localmente

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` em seu navegador
3. Escolha entre Flashcards ou Simulado
4. Selecione os tópicos/disciplinas desejados
5. Comece a estudar

### GitHub Pages

Acesse: `https://seu-usuario.github.io/anatomia/`

## Atalhos de Teclado

### Flashcards:
- Setas esquerda/direita: Navegar entre cards
- Espaço: Virar card
- 1: Marcar como "Sei"
- 2: Marcar como "Revisar"
- 3: Marcar como "Não Sei"
- R: Ver relatório detalhado
- ESC: Fechar modal

### Simulados:
- 1-4: Selecionar opção de resposta
- Enter: Confirmar resposta
- Setas esquerda/direita: Navegar entre questões

## Compatibilidade

- Chrome/Edge (recomendado)
- Firefox
- Safari
- Dispositivos móveis (iOS/Android)

## Tecnologias

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)
- LocalStorage API

## Estrutura do Projeto

```
anatomia/
├── index.html                  # Página principal
├── styles.css                  # Estilos e design
├── app.js                      # Lógica da aplicação
├── flashcards-data.js          # Base de dados dos flashcards
├── quiz-data.js                # Base de dados dos simulados (legado)
├── quiz-data-complete.js       # Base completa de questões (240 questões)
├── README.md                   # Documentação
├── CHANGELOG.md                # Histórico de mudanças
└── .gitignore                  # Arquivos ignorados
```

## Design

O design foi cuidadosamente pensado para promover:
- **Concentração**: Cores verdes suaves
- **Legibilidade**: Tipografia clara e espaçamento adequado
- **Usabilidade**: Interface intuitiva e responsiva
- **Acessibilidade**: Contraste adequado e navegação por teclado
- **Profissionalismo**: Sem emojis, linguagem técnica

## Fonte do Conteúdo

Os flashcards e questões foram criados a partir de material didático real de aulas ministradas por:
- Profa. Dra. Thais Catan (Anatomia)
- Profa. Ma. Elenice Esteves (Processos Psicológicos Básicos)

Centro Universitário Católico Ítalo Brasileiro

## Contribuindo

Sugestões e melhorias são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novos recursos
- Adicionar mais flashcards ou questões
- Melhorar a documentação

## Licença

Este projeto é de código aberto e está disponível para fins educacionais.

## Desenvolvimento

Desenvolvido com foco em:
- Performance
- Experiência do usuário
- Acessibilidade
- Manutenibilidade do código
- Alinhamento com conteúdo acadêmico real

---

Bons estudos!