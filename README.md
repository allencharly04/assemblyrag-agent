# AssemblyRAG Agent

A **Microsoft 365 Custom Engine Agent** built with the **Microsoft 365
Agents Toolkit SDK** in TypeScript. Answers questions about industrial
assembly procedures, tools, defects, and safety certifications, grounded
in a local markdown knowledge base via a lightweight keyword-based
retrieval layer.

Runs locally in the Microsoft 365 Agents Playground — no tenant
required, no licensing, no tunneling. Ready for deployment to Microsoft
Teams or Microsoft 365 Copilot.

> Built by Allen Charly while pursuing an M.Sc. in Digital Engineering
> and Management at RWTH Aachen (thesis complete; coursework completion
> and graduation planned for April 2027).

---

## What this is

This repo is the Microsoft-stack counterpart to
[procedure-graphrag](https://github.com/allencharly04/procedure-graphrag) —
the same problem domain (industrial assembly knowledge) and the same
retrieval + grounded-answer pattern, built on a different technology
stack:

| Aspect           | procedure-graphrag              | assemblyrag-agent (this repo)         |
|------------------|----------------------------------|----------------------------------------|
| Language         | Python                          | TypeScript                             |
| Knowledge store  | Neo4j (graph) + ChromaDB (vector)| Markdown + in-memory keyword index    |
| Retrieval        | Cypher templates + embeddings   | Keyword + ID-boosted scoring          |
| LLM              | Local Ollama / OpenAI           | Groq (Llama 3.3 70B)                  |
| Runtime          | Streamlit web app               | Microsoft 365 Agents SDK              |
| Deployment       | Streamlit Cloud                 | Teams / M365 Copilot ready             |

Building both demonstrates fluency across the two ends of the AI agent
tooling spectrum — code-first GraphRAG for graph-shaped corpora, and the
Microsoft Agents Toolkit for production Teams/Copilot integration.

## Demo

**Basic query:**

![Basic query demo](screenshots/screenshot_1_basic_query.png)

**Cross-procedure comparison (RAG retrieving and reasoning across multiple chunks):**

![Comparison demo](screenshots/screenshot_2_comparison.png)

## What the agent does

- Accepts natural-language questions in chat.
- Performs keyword + ID-boosted retrieval over a 10-procedure assembly
  knowledge base.
- Grounds an LLM call (Groq `llama-3.3-70b-versatile`) on the top 3
  retrieved chunks.
- Returns answers that cite the relevant procedure IDs, step numbers,
  tool IDs, and defect IDs.

Example questions it handles well:

- *"What is procedure PRC-014?"*
- *"What tools does the pump alignment procedure require?"*
- *"Which procedures require lockout/tagout?"*
- *"What is the longest-duration procedure?"*
- *"Compare PRC-014 and PRC-015 — what tools do they share?"*

## Architecture
User message (Microsoft 365 Agents Playground)
│
▼
┌─────────────────────────────────────────────┐
│  Microsoft 365 Agents SDK runtime           │
│  (src/agent.ts — message activity handler)  │
└─────────────────────────────────────────────┘
│
├─── rag.ts ──► keyword + ID-boosted retrieval
│              over knowledge/assembly_knowledge.md
│              → top-3 relevant chunks
│
├─── openai client ──► Groq's OpenAI-compatible API
│                     system prompt + grounded context
│                     model: llama-3.3-70b-versatile
│
▼
Grounded answer with procedure / tool / defect citations

## Tech stack

- **TypeScript** (ES2022)
- **Microsoft 365 Agents SDK** — `@microsoft/agents-hosting`,
  `@microsoft/agents-activity`, `@microsoft/agents-hosting-express`
- **Microsoft 365 Agents Toolkit** VS Code extension for scaffolding
  and local debugging via the Agents Playground
- **OpenAI npm client** pointed at Groq's OpenAI-compatible endpoint
- **Groq** for cloud inference (`llama-3.3-70b-versatile`)
- **Node.js 20+**, **dotenv** for env loading

## Repository layout
assemblyrag-agent/
├── appPackage/              # Teams app manifest (scaffolded)
├── env/                     # Environment configs
│   └── .env.playground.user # Secrets — gitignored
├── infra/                   # Azure deployment templates (unused locally)
├── knowledge/
│   └── assembly_knowledge.md # The knowledge base (10 procedures)
├── screenshots/             # Demo captures
├── src/
│   ├── index.ts             # Server bootstrap (scaffolded, unmodified)
│   ├── agent.ts             # Message handler — RAG + LLM wiring
│   ├── rag.ts               # Keyword-based retrieval module
│   └── config.ts            # Env loading + provider configuration
├── m365agents.yml           # Toolkit lifecycle config
├── m365agents.playground.yml # Playground debug config
├── package.json
└── tsconfig.json

## Running locally

### Prerequisites
- Node.js 20+ and npm
- VS Code with the Microsoft 365 Agents Toolkit extension
- A Groq API key (get one at `console.groq.com/keys`)

### Setup
```bash
git clone https://github.com/allencharly04/assemblyrag-agent.git
cd assemblyrag-agent
npm install
```

Edit `env/.env.playground.user`:
GROQ_API_KEY=gsk_yourActualKey
LLM_MODEL=llama-3.3-70b-versatile
LLM_BASE_URL=https://api.groq.com/openai/v1

### Run
Open the project in VS Code. Press **F5** (or use the Microsoft 365
Agents Toolkit side panel → **Debug in Microsoft 365 Agents
Playground**). A browser tab opens with the chat interface; the agent
greets you and is ready for questions.

The toolkit will prompt for an OpenAI key during deploy — enter any
non-empty placeholder value (e.g. `unused`). The agent reads its real
credentials from `.env.playground.user`, not from the toolkit's prompt.

## Scope and honesty

This is a focused learning project, not a production system. Design
choices made for clarity over completeness:

- **Keyword retrieval, not embeddings.** With ~10 procedures and a
  strong ID convention (PRC-NNN, T-NNN, D-NNN), keyword + ID-boosted
  retrieval is deterministic, fast to build, and easy to debug. For a
  production-grade embedding-based RAG implementation of the same
  domain see
  [procedure-graphrag](https://github.com/allencharly04/procedure-graphrag).
- **In-memory state.** Uses `MemoryStorage` from the Agents SDK. For
  a deployed multi-user agent, swap for a persistent store (Azure
  Blob, Cosmos DB, or any compatible adapter).
- **Local-only.** Runs in the Agents Playground. Has not been deployed
  to Teams or Copilot — the manifest is scaffolded but unmodified.

## License

MIT