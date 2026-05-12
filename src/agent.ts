import { ActivityTypes } from "@microsoft/agents-activity";
import { AgentApplication, MemoryStorage, TurnContext } from "@microsoft/agents-hosting";
import { OpenAI } from "openai";
import config from "./config";
import { buildContext } from "./rag";

const client = new OpenAI({
  apiKey: config.apiKey,
  baseURL: config.baseURL,
});

const systemPrompt = `You are AssemblyRAG Concierge — an assistant for engineers and technicians looking up industrial assembly procedure information.

Rules:
- Answer only from the CONTEXT provided in the user message. Do not invent procedures, tool IDs, or defect IDs that are not in the context.
- When referencing procedures, always cite the procedure ID (e.g., PRC-014) and the relevant step numbers.
- When referencing tools, cite the tool ID (e.g., T-001) alongside the tool name.
- When referencing defects, cite the defect ID (e.g., D-006).
- If the context does not contain enough information to answer, say so honestly. Do not guess.
- Keep answers concise. Use bullet points for lists of more than three items. Use a markdown table for explicit comparison questions.
- Always start procedure answers with the procedure ID in bold, e.g. **PRC-014**.`;

// Define storage and application
const storage = new MemoryStorage();
export const agentApp = new AgentApplication({
  storage,
});

agentApp.onConversationUpdate("membersAdded", async (context: TurnContext) => {
  await context.sendActivity(
    "Hello! I'm AssemblyRAG Concierge. Ask me about industrial assembly procedures (e.g., PRC-014), tools (e.g., T-001), defects (e.g., D-006), or certifications (e.g., CERT-7)."
  );
});

// Main message handler — retrieves context from the knowledge base, then asks the LLM.
agentApp.onActivity(ActivityTypes.Message, async (context: TurnContext) => {
  const userMessage = (context.activity.text || "").trim();

  if (!userMessage) {
    await context.sendActivity(
      "Please ask me a question about assembly procedures, tools, defects, or certifications."
    );
    return;
  }

  try {
    const knowledgeContext = buildContext(userMessage);
    const userTurn = `CONTEXT:\n${knowledgeContext}\n\nQUESTION: ${userMessage}`;

    const result = await client.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userTurn },
      ],
      model: config.modelName,
      temperature: 0.3,
      max_tokens: 800,
    });

    let answer = "";
    for (const choice of result.choices) {
      answer += choice.message.content;
    }
    await context.sendActivity(answer);
  } catch (err: any) {
    console.error("[agent] Error processing message:", err);
    const friendly =
      err?.message?.includes("apiKey") ||
      err?.message?.includes("API key") ||
      err?.message?.includes("401")
        ? `Configuration issue: missing or invalid API key. Check env/.env.playground.user.`
        : err?.message?.includes("rate limit") || err?.message?.includes("429")
        ? `Rate limit hit. Wait a moment and try again, or switch to a smaller model.`
        : `Sorry, I hit an unexpected error: ${err?.message || "unknown"}. Check the debug console for details.`;
    await context.sendActivity(friendly);
  }
});