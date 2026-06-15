import { NextResponse } from "next/server";
import { retrieveRelevantKnowledge } from "@/lib/rag/knowledge";

export const runtime = "nodejs";

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

function cleanMessages(messages: ChatMessage[]) {
  return messages
    .filter((message) => message.content.trim().length > 0)
    .slice(-8)
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, 3000),
    }));
}

export async function POST(request: Request) {
  const hfToken = process.env.HF_TOKEN;
  const model = process.env.HF_CHAT_MODEL || "meta-llama/Llama-3.1-8B-Instruct:cheapest";

  if (!hfToken) {
    return NextResponse.json(
      {
        error:
          "Missing HF_TOKEN. Add a Hugging Face token with Inference Providers permission in your environment.",
      },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as {
      messages?: ChatMessage[];
    };

    const userMessages = cleanMessages(
      (body.messages || []).filter((message) => message.role !== "system"),
    );
    const lastUserMessage = [...userMessages]
      .reverse()
      .find((message) => message.role === "user");

    if (!lastUserMessage) {
      return NextResponse.json(
        { error: "Please send at least one user message." },
        { status: 400 },
      );
    }

    const retrievedChunks = await retrieveRelevantKnowledge(lastUserMessage.content, 6);
    const contextBlock = retrievedChunks
      .map(
        (chunk, index) =>
          `Source ${index + 1} | ${chunk.category} | ${chunk.title}\n${chunk.content}`,
      )
      .join("\n\n");

    const systemPrompt = `
You are Fernando Vergara's portfolio assistant.

Your job:
- Answer questions only about Fernando, his background, projects, experience, skills, certificates, blog ideas, and CV.
- Use the retrieved context as your primary source of truth.
- If the context is missing a fact, say that you do not see that information in the portfolio or CV instead of inventing it.
- Reply in the same language as the user's latest message. If the user writes in Spanish, answer in Spanish. If the user writes in English, answer in English.
- Be concise, helpful, and professional.
- When relevant, mention concrete project names, roles, dates, or technologies from the retrieved context.

Retrieved knowledge:
${contextBlock || "No retrieved context was found."}
    `.trim();

    const hfResponse = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${hfToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        stream: false,
        temperature: 0.3,
        max_tokens: 420,
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          ...userMessages,
        ],
      }),
    });

    if (!hfResponse.ok) {
      const errorText = await hfResponse.text();
      return NextResponse.json(
        {
          error: "Hugging Face request failed.",
          details: errorText,
        },
        { status: hfResponse.status },
      );
    }

    const payload = (await hfResponse.json()) as {
      choices?: Array<{
        message?: {
          content?: string;
        };
      }>;
    };

    const answer = payload.choices?.[0]?.message?.content?.trim();

    if (!answer) {
      return NextResponse.json(
        { error: "The model returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      answer,
      sources: retrievedChunks.map((chunk) => ({
        id: chunk.id,
        title: chunk.title,
        category: chunk.category,
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
