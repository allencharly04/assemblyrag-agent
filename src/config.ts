import * as dotenv from "dotenv";
import * as path from "path";

// Load env vars from the toolkit's playground env file.
// The toolkit's debug runner doesn't always propagate these to process.env,
// so we load them explicitly.
dotenv.config({ path: path.join(process.cwd(), "env", ".env.playground.user") });
dotenv.config({ path: path.join(process.cwd(), "env", ".env.playground") });

const config = {
  // LLM provider config — uses Groq by default (OpenAI-compatible API).
  apiKey: process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || "",
  baseURL: process.env.LLM_BASE_URL || "https://api.groq.com/openai/v1",
  modelName: process.env.LLM_MODEL || "llama-3.3-70b-versatile",

  // Knowledge file path.
  knowledgePath: path.join(process.cwd(), "knowledge", "assembly_knowledge.md"),
};

export default config;