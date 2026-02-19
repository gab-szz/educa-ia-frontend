# 📚 Educa.ia

Plataforma educacional inteligente que auxilia professores na criação de planejamentos pedagógicos e relatórios de alunos.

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

## ✨ A Solução

O **Educa.ia** utiliza Inteligência Artificial especializada para otimizar o trabalho pedagógico:

- **IA Pedagógica**: Assistente com orientações específicas para o contexto educacional
- **Documentos de Referência**: Anexe o Currículo da Cidade e outros documentos para contextualizar a IA
- **Relatórios Ágeis**: Geração automática de relatórios personalizados baseados nos planejamentos diários
- **Ideias Criativas**: Sugestões de atividades alinhadas ao currículo da cidade
- **Consistência**: Mantém o alinhamento com BNCC e currículo em todas as produções

```mermaid
graph LR
    A[👨‍🏫 Professor] --> B[Educa.ia]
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

## 🚀 Funcionalidades

### Dashboard

Visão geral do semestre com estatísticas e calendário de atividades:

- Relatórios enviados
- Objetivos do Currículo trabalhados
- Frequência média da turma

### Diário de Bordo

Registro diário das atividades pedagógicas:

- Planejamento diário (intencionalidade educativa)
- Seleção de objetivos do Currículo da Cidade
- Registro de frequência dos alunos
- **Geração automática de relatórios com IA**

### Chat Pedagógico

Converse com a IA para:

- Obter ideias de atividades
- Esclarecer dúvidas sobre o currículo
- Criar variações de planejamentos

### Documentos de Referência

- Upload do Currículo da Cidade
- Upload de outros documentos pedagógicos
- A IA utiliza esses documentos como base

### Relatório de Percurso

Relatórios semestrais consolidados por aluno e turma.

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

## 🛠️ Tecnologias

- **React 19** + TypeScript
- **Ant Design** - Interface UI
- **Vite** - Build tool e dev server
- **Axios** - Requisições HTTP
- **React Router** - Navegação
- **Zod** - Validação de variáveis de ambiente

## ⚙️ Configuração

### Variáveis de Ambiente

O projeto utiliza variáveis de ambiente com validação automática via Zod.

```bash
# 1. Copie o arquivo de exemplo
cp .env.example .env

# 2. Configure as variáveis (valores padrão já funcionam para desenvolvimento local)
VITE_API_BASE_URL=http://localhost:3000
VITE_API_TIMEOUT=30000
VITE_APP_NAME=Educa.ia
VITE_APP_ENV=development
```

**Variáveis disponíveis:**

- `VITE_API_BASE_URL` - URL do backend
- `VITE_API_TIMEOUT` - Timeout das requisições (ms)
- `VITE_APP_NAME` - Nome da aplicação
- `VITE_APP_ENV` - Ambiente (development | production | test)

📖 **Documentação completa:** [ENV_CONFIG.md](ENV_CONFIG.md)

## 🚦 Como Executar

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente (ver seção acima)
cp .env.example .env

# Executar em modo desenvolvimento
npm run start:dev

# Build para produção
npm run build
```

## 📱 Navegação

- `/dashboard` - Dashboard geral
- `/diario-bordo` - Diário de bordo diário
- `/chat` - Chat pedagógico com IA
- `/documentos` - Upload de documentos de referência
- `/relatorio-percurso` - Relatórios semestrais

---

**Educa.ia** - Transformando tempo burocrático em tempo pedagógico 🎓✨
