/**
 * Simple keyword-based RAG over the assembly knowledge markdown file.
 *
 * For a production-grade embedding RAG implementation of the same domain
 * see github.com/allencharly04/procedure-graphrag.
 */

import * as fs from "fs";
import config from "./config";

interface KnowledgeChunk {
  id: string;
  title: string;
  content: string;
  tokens: Set<string>;
}

let chunks: KnowledgeChunk[] | null = null;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function extractId(title: string): string {
  const match = title.match(/(PRC|T|D|CERT)-\d+/);
  return match
    ? match[0]
    : title
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 40);
}

function loadKnowledge(filePath: string): KnowledgeChunk[] {
  const text = fs.readFileSync(filePath, "utf-8");
  const lines = text.split("\n");

  const result: KnowledgeChunk[] = [];
  let title: string | null = null;
  let buf: string[] = [];

  const flush = () => {
    if (title && buf.length > 0) {
      const content = buf.join("\n").trim();
      if (content.length > 0) {
        const fullText = title + " " + content;
        result.push({
          id: extractId(title),
          title,
          content,
          tokens: new Set(tokenize(fullText)),
        });
      }
    }
  };

  for (const line of lines) {
    if (/^##\s+/.test(line) && !/^###/.test(line)) {
      flush();
      title = line.replace(/^##\s+/, "").trim();
      buf = [];
    } else if (/^###\s+/.test(line)) {
      flush();
      title = line.replace(/^###\s+/, "").trim();
      buf = [];
    } else if (title !== null) {
      buf.push(line);
    }
  }
  flush();

  console.log(`[rag] Loaded ${result.length} chunks from knowledge file`);
  return result;
}

function ensureLoaded(): KnowledgeChunk[] {
  if (chunks === null) {
    chunks = loadKnowledge(config.knowledgePath);
  }
  return chunks;
}

function scoreChunk(query: string, chunk: KnowledgeChunk): number {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return 0;

  let score = 0;

  for (const qt of queryTokens) {
    if (chunk.tokens.has(qt)) score += 2;
  }

  const ids = query.toUpperCase().match(/(PRC|T|D|CERT)-\d+/g) || [];
  for (const id of ids) {
    if (chunk.id === id) score += 50;
    else if (chunk.content.toUpperCase().includes(id)) score += 15;
    else if (chunk.title.toUpperCase().includes(id)) score += 30;
  }

  const titleTokens = new Set(tokenize(chunk.title));
  for (const qt of queryTokens) {
    if (titleTokens.has(qt)) score += 3;
  }

  return score;
}

export function buildContext(query: string): string {
  const all = ensureLoaded();

  const scored = all
    .map((c) => ({ chunk: c, score: scoreChunk(query, c) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length === 0) {
    return "No specific information found in the knowledge base for this query.";
  }

  return scored
    .map((s) => `## ${s.chunk.title}\n${s.chunk.content}`)
    .join("\n\n---\n\n");
}