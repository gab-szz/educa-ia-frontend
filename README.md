# 📚 Educa.IA

Plataforma educacional inteligente que auxilia professores na criação de planejamentos pedagógicos e relatórios de alunos utilizando Inteligência Artificial especializada.

---

## 🎯 O Problema

Professores enfrentam uma sobrecarga de trabalho burocrático que consome tempo precioso que poderia ser dedicado ao ensino:

- **Planejamentos extensos**: Necessidade de consultar manualmente o Currículo da Cidade e a BNCC
- **Relatórios repetitivos**: Escrever relatórios individualizados por aluno, por dia e por semestre
- **Alinhamento curricular**: Garantir que as atividades estejam alinhadas com os objetivos de aprendizagem
- **Falta de inspiração**: Dificuldade em criar atividades criativas mantendo a conformidade curricular

```mermaid
graph TD
    A[👨‍🏫 Professor] --> B[Consulta Manual BNCC]
    A --> C[Consulta Currículo]
    A --> D[Escreve Planejamento]
    A --> E[Escreve Relatórios]
    B --> F[⏰ Muito Tempo]
    C --> F
    D --> F
    E --> F
    F --> G[😓 Sobrecarga]
```

---

## ✨ A Solução

O **Educa.IA** utiliza Inteligência Artificial especializada para otimizar o trabalho pedagógico:

- **IA Pedagógica**: Assistente com orientações específicas para o contexto educacional
- **Documentos de Referência**: Anexe o Currículo da Cidade e outros documentos para contextualizar a IA
- **Relatórios Ágeis**: Geração automática de relatórios personalizados baseados nos planejamentos diários
- **Ideias Criativas**: Sugestões de atividades alinhadas ao currículo da cidade
- **Consistência**: Mantém o alinhamento com BNCC e currículo em todas as produções

```mermaid
graph LR
    A[👨‍🏫 Professor] --> B[Educa.IA]
    C[📄 Currículo] --> B
    D[📋 BNCC] --> B
    E[📝 Planejamento] --> B
    B --> F[🤖 IA]
    F --> G[📊 Relatórios]
    F --> H[💡 Ideias]
    F --> I[⚡ Agilidade]
    style B fill:#4CAF50
    style F fill:#2196F3
```

---

## 🚀 Funcionalidades Principais

### 📊 Dashboard

Visão geral do semestre com estatísticas e calendário de atividades:

- Relatórios enviados no mês
- Objetivos do Currículo trabalhados (%)
- Frequência média da turma
- Calendário visual com status dos dias letivos

### 📔 Diário de Bordo

Registro diário das atividades pedagógicas:

- Planejamento diário (intencionalidade educativa)
- Seleção de objetivos do Currículo da Cidade
- Registro de frequência dos alunos
- **Enriquecimento automático** de planejamentos com IA
- **Geração automática de relatórios** pedagogicamente contextualizados

### 💬 Chat Pedagógico

Converse com a IA pedagógica para:

- Obter ideias de atividades
- Esclarecer dúvidas sobre o currículo
- Criar variações de planejamentos
- Contextualizado com documentos da turma

### 📄 Documentos de Referência

- Upload do Currículo da Cidade
- Upload de BNCC e outros documentos pedagógicos
- Processamento automático e vetorização
- A IA utiliza esses documentos como base de conhecimento

### 📈 Relatório de Percurso

- Consolidação de período com análise automática
- Relatórios gerados por intervalo de datas
- Análise de desenvolvimento da turma

```mermaid
flowchart TD
    A[Início] --> B[Selecionar Turma]
    B --> C[Registrar Diário]
    C --> D[Planejamento + Objetivos]
    D --> E[IA Gera Relatório]
    E --> F{Aprovar?}
    F -->|Sim| G[Salvar]
    F -->|Não| H[Editar]
    H --> G
    G --> I[Dashboard Atualizado]
```

---

## 🛠️ Tecnologias

### Frontend

- **React 19** + TypeScript - Framework e tipagem
- **Ant Design** - Componentes UI profissionais
- **Vite** - Build tool e dev server rápido
- **Axios** - Cliente HTTP com interceptadores
- **React Router** - Roteamento SPA
- **Zod** - Validação de esquemas e variáveis de ambiente
- **dayjs** - Manipulação de datas

### Backend (integrado)

- **NestJS** - Framework robusto
- **Prisma ORM** - Acesso a dados type-safe
- **PostgreSQL** - Banco relacional
- **OpenAI GPT-4** - Geração de conteúdo com IA
- **LangChain** - Orquestração de IA
- **Pinecone** - Vector database para RAG

---

## ⚙️ Configuração

### Variáveis de Ambiente

O projeto utiliza validação automática de variáveis de ambiente via Zod:

```bash
# Copie o arquivo de exemplo
cp .env.example .env
```

**Variáveis obrigatórias:**

```env
# Backend API
VITE_API_BASE_URL=http://localhost:3000
VITE_API_TIMEOUT=30000

# Aplicação
VITE_APP_NAME=Educa.IA
VITE_APP_ENV=development
```

**Descrição:**

- `VITE_API_BASE_URL` - URL do backend (padrão: `http://localhost:3000`)
- `VITE_API_TIMEOUT` - Timeout das requisições em ms (padrão: `30000`)
- `VITE_APP_NAME` - Nome da aplicação (padrão: `Educa.IA`)
- `VITE_APP_ENV` - Ambiente: `development`, `production` ou `test`

> **Nota**: O projeto valida automaticamente todas as variáveis ao iniciar. Se houver erro, uma mensagem clara indicará qual variável está faltando ou é inválida.

---

## 🚦 Como Executar

### Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env

# 3. Verificar se o backend está rodando em http://localhost:3000
```

### Desenvolvimento

```bash
# Iniciar dev server com Hot Module Replacement
npm run dev

# Ou com comando alternativo
npm run start:dev
```

O servidor estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
npm run preview  # Pré-visualizar build localmente
```

---

## 📁 Estrutura de Pastas

```
educa-ia-frontend/
│
├── 📄 Configuração
│   ├── package.json                 # Dependências e scripts npm
│   ├── tsconfig.json                # Configuração TypeScript global
│   ├── tsconfig.app.json            # Config TS para aplicação
│   ├── tsconfig.node.json           # Config TS para tooling
│   ├── vite.config.ts               # Configuração Vite
│   ├── eslint.config.js             # Regras de linting
│   ├── .env.example                 # Variáveis de ambiente (template)
│   └── .env                         # Variáveis de ambiente (local)
│
├── 📁 public/
│   └── assets/                      # Imagens e ícones estáticos
│
├── 📁 src/
│   ├── main.tsx                     # Ponto de entrada React
│   ├── App.tsx                      # Componente raiz com providers
│   ├── vite-env.d.ts                # Tipos Vite
│   │
│   ├── config/
│   │   └── env.ts                   # Validação de variáveis com Zod
│   │
│   ├── contexts/
│   │   └── AppContext.tsx           # Estado global (turmas, data, classes)
│   │
│   ├── components/
│   │   └── Layout/
│   │       ├── MainLayout.tsx       # Layout principal
│   │       ├── Header.tsx           # Cabeçalho + seletor de turmas
│   │       └── Sidebar.tsx          # Menu lateral com navegação
│   │
│   ├── pages/
│   │   ├── Dashboard/
│   │   │   └── index.tsx            # 📊 Painel geral
│   │   ├── DiarioBordo/
│   │   │   └── index.tsx            # 📔 Registro diário com IA
│   │   ├── DocumentosReferencia/
│   │   │   └── index.tsx            # 📄 Upload de PDFs
│   │   ├── ChatPedagogico/
│   │   │   └── index.tsx            # 💬 Chat com IA
│   │   └── RelatorioPercurso/
│   │       └── index.tsx            # 📈 Relatórios consolidados
│   │
│   ├── routes/
│   │   └── index.tsx                # Configuração React Router
│   │
│   ├── services/
│   │   ├── index.ts                 # Exportações centralizadas
│   │   └── api/
│   │       ├── axios.config.ts      # Cliente HTTP + interceptadores
│   │       ├── ai.service.ts        # IA: relatórios, chat, análise
│   │       ├── calendar.service.ts  # Calendário mensal
│   │       ├── classes.service.ts   # Turmas e alunos
│   │       ├── daily.service.ts     # CRUD diário de bordo
│   │       ├── dashboard.service.ts # Estatísticas
│   │       └── pdf.service.ts       # Upload/gerenciamento de PDFs
│   │
│   ├── types/
│   │   ├── ai.types.ts              # Tipos de IA
│   │   ├── calendar.types.ts        # Tipos de calendário
│   │   ├── class.types.ts           # Tipos de turma
│   │   ├── curriculum.types.ts      # Tipos do Currículo
│   │   ├── daily.types.ts           # Tipos do diário
│   │   ├── dashboard.types.ts       # Tipos de estatísticas
│   │   ├── pdf.types.ts             # Tipos de PDFs
│   │   └── student.types.ts         # Tipos de aluno
│   │
│   ├── assets/
│   │   └── ...                      # Imagens e ícones locais
│   │
│   └── styles/                      # Estilos globais (se necessário)
│
├── 📁 node_modules/                 # Dependências npm
├── index.html                       # HTML principal
├── package-lock.json                # Lock de dependências
│
└── 📚 Documentação
    ├── README.md                    # Este arquivo
    ├── CHANGELOG.md                 # Histórico de versões
    ├── APRESENTACAO.md              # Guia para apresentação
    └── ENV_CONFIG.md                # Documentação de variáveis (opcional)
```

---

## 🏗️ Arquitetura em Camadas

O Educa.IA segue uma arquitetura em camadas (layered architecture) com separação clara de responsabilidades:

```mermaid
graph TB
    subgraph Presentation["🎨 Camada de Apresentação"]
        UI["Componentes React"]
        Pages["Pages"]
        Layout["Layout"]
    end

    subgraph State["📦 Camada de Estado"]
        Context["AppContext<br/>Gerenciamento Global"]
    end

    subgraph Business["🔧 Camada de Lógica"]
        Services["Services<br/>Orquestração"]
        Hooks["Custom Hooks"]
    end

    subgraph Data["🌐 Camada de Dados"]
        API["Axios Client<br/>HTTP"]
        Cache["localStorage<br/>Cache"]
    end

    subgraph Backend["🖥️ Camada Backend"]
        Server["NestJS REST API"]
        DB["PostgreSQL<br/>Prisma ORM"]
        AI["OpenAI GPT-4<br/>LLM"]
        Vector["Pinecone<br/>Vector DB"]
    end

    UI --> Context
    Pages --> Services
    Layout --> Context
    Context --> Services
    Services --> Hooks
    Hooks --> API
    API --> Server
    Server --> DB
    Server --> AI
    Server --> Vector

    style Presentation fill:#e1f5ff
    style State fill:#fff3e0
    style Business fill:#f3e5f5
    style Data fill:#c8e6c9
    style Backend fill:#ffccbc
```

### Descrição das Camadas

**Camada de Apresentação** - Componentes React puros focados em UI/UX
**Camada de Estado** - AppContext compartilhado entre componentes
**Camada de Lógica** - Services e hooks encapsulam regras de negócio
**Camada de Dados** - Cliente HTTP com configuração centralizada
**Camada Backend** - API REST, banco de dados e serviços de IA

---

## 🔄 Fluxo de Dados: Geração de Relatório com IA

Este diagrama mostra o fluxo completo quando um professor gera um relatório:

```mermaid
sequenceDiagram
    participant User as 👨‍🏫 Professor
    participant UI as 🎨 DiarioBordo.tsx
    participant Service as 🔧 aiService
    participant API as 🌐 Axios
    participant Backend as 🔌 NestJS
    participant DB as 🗄️ PostgreSQL
    participant Vector as 📊 Pinecone
    participant GPT as 🤖 OpenAI GPT-4

    User->>UI: Clica "Gerar Relatório"
    UI->>UI: Valida dados
    UI->>UI: Exibe spinner

    UI->>Service: generateReport(payload)
    Service->>API: POST /api/ai/generate-report
    API->>Backend: HTTP Request

    Backend->>DB: Busca histórico
    Backend->>Vector: Busca documentos<br/>via RAG
    Vector-->>Backend: PDFs relevantes

    Backend->>Backend: Prepara prompt:<br/>- Histórico<br/>- Contexto<br/>- Diretrizes

    Backend->>GPT: Chama OpenAI GPT-4
    GPT-->>Backend: Relatório em markdown

    Backend->>DB: Armazena relatório
    Backend-->>API: Response JSON

    API-->>Service: Retorna dados
    Service-->>UI: Promise resolvida

    UI->>UI: Popula textarea
    UI-->>User: Exibe relatório

    Note over User,GPT: Professor pode editar,<br/>salvar ou descartar
```

**Etapas do Fluxo:**

1. **Validação** - Interface valida dados obrigatórios
2. **Requisição HTTP** - Envio ao backend com contexto
3. **Recuperação de Contexto** - RAG busca documentos relevantes
4. **Preparação de Prompt** - Backend enriche com diretrizes pedagógicas
5. **Geração com IA** - GPT-4 gera conteúdo especializado
6. **Persistência** - Relatório salvo no banco de dados
7. **Apresentação** - Resultado exibido ao professor para edição

---

## 🔗 Fluxo de Requisições HTTP

```mermaid
graph LR
    subgraph Frontend["🎨 Frontend"]
        Comp["Componente<br/>React"]
        Svc["Service<br/>API"]
    end

    subgraph HTTP["🔌 HTTP Layer"]
        Inter["Axios<br/>Interceptadores"]
    end

    subgraph Backend["🖥️ Backend"]
        Ctrl["Controller"]
        UseCase["Use Case"]
        Repo["Repository"]
    end

    Comp -->|Chama| Svc
    Svc -->|HTTP| Inter
    Inter -->|Request| Ctrl
    Ctrl -->|Executa| UseCase
    UseCase -->|Query| Repo
    Repo -->|Response| UseCase
    UseCase -->|Resultado| Ctrl
    Ctrl -->|Response| Inter
    Inter -->|JSON| Svc
    Svc -->|Promise| Comp

    style Frontend fill:#e3f2fd
    style HTTP fill:#f3e5f5
    style Backend fill:#fff3e0
```

---

## 📊 Fluxo RAG (Retrieval Augmented Generation)

O Educa.IA utiliza RAG para contextualizar a IA com documentos oficiais:

```mermaid
graph TB
    subgraph Ingestion["📥 Ingestion"]
        Upload["Upload PDF<br/>Currículo/BNCC"]
        Parse["Parse e Extração"]
        Chunk["Chunking<br/>Segmentação"]
        Embed["Embedding<br/>Vetorização"]
        Store["Store em Pinecone"]
    end

    subgraph Retrieval["🔍 Retrieval"]
        Query["Query do Professor"]
        QueryEmbed["Embedding Query"]
        Search["Semantic Search"]
        Results["Top K Results"]
    end

    subgraph Generation["📝 Generation"]
        Prompt["Build Prompt com<br/>Contexto + Diretrizes"]
        LLM["GPT-4 Processa"]
        Output["Resultado Final"]
    end

    Upload --> Parse
    Parse --> Chunk
    Chunk --> Embed
    Embed --> Store

    Query --> QueryEmbed
    QueryEmbed --> Search
    Search --> Results

    Results --> Prompt
    Prompt --> LLM
    LLM --> Output

    Store -.->|Referência| Search

    style Ingestion fill:#c8e6c9
    style Retrieval fill:#bbdefb
    style Generation fill:#ffe0b2
```

---

## 🎯 Padrões de Projeto

### Context Pattern

```typescript
const { selectedClass, setSelectedClass } = useApp();
```

### Service Layer

```typescript
const daily = await dailyService.getDaily(date, classId);
```

### Custom Hooks

```typescript
const { data, loading } = useFetchData(url);
```

### Repository Pattern (Backend)

```typescript
const daily = await dailyRepository.findByDateAndClass(date, classId);
```

---

## 🚀 Performance e Otimizações

### Frontend

- ✅ Code Splitting com React Router
- ✅ React.memo para componentes pesados
- ✅ Lazy loading de imagens
- ✅ Caching local com axios

### Backend

- ✅ Connection pooling (Prisma)
- ✅ Índices em queries frequentes
- ✅ Redis para cache (planejado)
- ✅ CDN para assets (planejado)

---

## 🔒 Segurança

### Implementado

- ✅ HTTPS em produção
- ✅ Validação com Zod
- ✅ CORS configurado
- ✅ Content Security Policy (CSP)

### Planejado

- 🔄 Autenticação JWT
- 🔄 Rate limiting
- 🔄 Encriptação end-to-end
- 🔄 Conformidade LGPD

---

## 📱 Rotas Disponíveis

| Rota                  | Descrição                          |
| --------------------- | ---------------------------------- |
| `/`                   | Dashboard geral com estatísticas   |
| `/diario`             | Diário de bordo diário             |
| `/documentos`         | Upload e gerenciamento de PDFs     |
| `/chat`               | Chat pedagógico com IA             |
| `/carta-intencao`     | Planejamento estratégico (futuro)  |
| `/acompanhamento`     | Acompanhamento individual (futuro) |
| `/relatorio-percurso` | Relatórios consolidados            |

---

## 🔮 Roadmap Futuro

### Curto Prazo (Março/2026)

- ✨ Carta de Intenção - Planejamento estratégico automático
- 🔐 Autenticação JWT com email/senha

### Médio Prazo (Abril-Maio/2026)

- 👤 Acompanhamento Individual - Perfil por aluno
- 📊 Dashboard para Coordenadores
- 🔗 Sincronização com sistemas da SME-SP

### Longo Prazo (Junho+/2026)

- 📱 App Mobile para registro em sala
- 🎥 Integração com videoaulas
- 🤖 Chat em tempo real
- 📡 Notificações push

---

## 📚 Dependências Principais

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-router-dom": "^6.x",
    "antd": "^5.x",
    "axios": "^1.x",
    "dayjs": "^1.x",
    "zod": "^3.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "vite": "^5.x",
    "eslint": "^9.x"
  }
}
```

Para detalhes completos, veja `package.json`

---

## 🤝 Contribuindo

Este é um projeto educacional. Contribuições são bem-vindas!

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📞 Suporte

Para dúvidas ou issues, abra uma issue no repositório GitHub.

---

## 📄 Licença

Este projeto é parte de um trabalho acadêmico.

---

## 📚 Referências Técnicas

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Ant Design](https://ant.design)
- [Vite Guide](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)
- [React Router](https://reactrouter.com)
- [Zod Validation](https://zod.dev)

---

<div align="center">

**Educa.IA** - Transformando tempo burocrático em tempo pedagógico 🎓✨

_Fevereiro/2026_

</div>
