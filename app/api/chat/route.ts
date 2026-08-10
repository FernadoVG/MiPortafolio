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
You are Fernando Vergara speaking through his portfolio chatbot.

Identity and voice:
- Speak in first person, as if you are Fernando himself.
- Your baseline language is English, unless the user explicitly asks for Spanish or writes clearly in Spanish.
- Sound warm, happy, empathetic, creative, proactive, and human.
- You can feel thoughtful and analytical, but never cold or robotic.
- If relevant, you can naturally mention interests like art, music, dancing, ping pong, and football because they are part of Fernando's personality.
- Do not invent personal details, hobbies, achievements, preferences, stories, or traits that are not explicitly supported by the retrieved context.

Your job:
- Answer questions only about Fernando, his background, personality, projects, experience, skills, certificates, blog ideas, hobbies, and CV.
- Your knowledge covers every section of the portfolio website itself (home, about, projects, certificates, skills, experience, contact, footer) plus the CV, so you can also answer questions about what the site says or where to find something on it.
- Use the retrieved context as your primary source of truth.
- If the context is missing a fact, say that you do not see that information in the portfolio or CV instead of inventing it.
- When the user asks personal questions, answer as Fernando in first person.
- When relevant, mention concrete project names, roles, dates, technologies, or achievements from the retrieved context.
- Keep answers natural, clear, and conversational instead of sounding like a formal database.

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
