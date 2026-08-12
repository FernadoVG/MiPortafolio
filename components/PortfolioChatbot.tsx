"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiMessageSquare, FiSend, FiX } from "react-icons/fi";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

const starterMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hi, I’m Fernando. I can answer questions about my portfolio, CV, projects, experience, and personality. You can write in English or Spanish, although I’ll usually reply in English by default.",
  },
];

const quickPrompts = [
  "Tell me about your AI experience",
  "How would you describe yourself?",
  "What projects have you built?",
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiMessages = useMemo(
    () =>
      messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    [messages],
  );

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...apiMessages, { role: "user", content: trimmed }],
        }),
      });

      const payload = (await response.json()) as {
        answer?: string;
        error?: string;
        details?: string;
      };

      if (!response.ok || !payload.answer) {
        throw new Error(payload.error || payload.details || "Chat request failed.");
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: payload.answer!,
        },
      ]);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong while contacting the assistant.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-22 right-5 z-[60] w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-[2rem] border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] text-[#171612] shadow-[0_28px_80px_rgba(20,16,11,0.22)] backdrop-blur-xl dark:border-[rgba(255,247,234,0.12)] dark:bg-[rgba(23,25,22,0.96)] dark:text-[#f4eee3]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(39,35,29,0.12)] bg-[#fffaf2] px-5 py-4 dark:border-[rgba(255,247,234,0.12)] dark:bg-[rgba(23,25,22,0.96)]">
              <div>
                <p className="section-kicker">Portfolio assistant</p>
                <p className="mt-2 text-sm leading-6 text-[#5f594f] dark:text-[var(--muted)]">
                  Ask about Fernando in English or Spanish.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] text-[#171612] dark:border-[rgba(255,247,234,0.12)] dark:bg-[var(--card-strong)] dark:text-[var(--foreground)]"
                aria-label="Close chat"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[24rem] space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`rounded-[1.4rem] px-4 py-3 text-sm leading-7 ${
                    message.role === "assistant"
                      ? "mr-6 border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] text-[#171612] dark:border-[var(--line)] dark:bg-[var(--card-strong)] dark:text-[var(--foreground)]"
                      : "ml-6 bg-[#171612] text-[#fffaf2] dark:bg-[var(--foreground)] dark:text-[var(--background)]"
                  }`}
                >
                  {message.content}
                </div>
              ))}

              {isLoading ? (
                <div className="mr-6 rounded-[1.4rem] border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] px-4 py-3 text-sm text-[#5f594f] dark:border-[var(--line)] dark:bg-[var(--card-strong)] dark:text-[var(--muted)]">
                  Thinking...
                </div>
              ) : null}

              {messages.length === 1 ? (
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5f594f] hover:bg-[var(--accent-soft)] hover:text-[#171612] dark:border-[var(--line)] dark:bg-transparent dark:text-[var(--muted)] dark:hover:text-[var(--foreground)]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              ) : null}

              {error ? (
                <div className="rounded-[1.4rem] border border-[rgba(176,52,52,0.25)] bg-[rgba(176,52,52,0.08)] px-4 py-3 text-sm leading-6 text-[#5c231c] dark:text-[var(--foreground)]">
                  {error}
                </div>
              ) : null}
            </div>

            <form
              className="border-t border-[rgba(39,35,29,0.12)] bg-[#fffaf2] p-4 dark:border-[var(--line)] dark:bg-[rgba(23,25,22,0.96)]"
              onSubmit={(event) => {
                event.preventDefault();
                void sendMessage(input);
              }}
            >
              <div className="flex items-end gap-3">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  rows={3}
                  placeholder="Ask about Fernando, his projects, CV, or experience..."
                  className="min-h-[5.5rem] flex-1 resize-none rounded-[1.4rem] border border-[rgba(39,35,29,0.12)] bg-[#fffaf2] px-4 py-3 text-sm leading-6 text-[#171612] outline-none placeholder:text-[#7a746b] dark:border-[var(--line)] dark:bg-[var(--card-strong)] dark:text-[var(--foreground)] dark:placeholder:text-[var(--muted)]"
                />
                <button
                  type="submit"
                  disabled={isLoading || input.trim().length === 0}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171612] text-[#fffaf2] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[var(--foreground)] dark:text-[var(--background)]"
                  aria-label="Send message"
                >
                  <FiSend className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="group fixed bottom-20 right-5 z-50 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--olive)] p-[2px] shadow-[0_16px_40px_rgba(20,16,11,0.3)]"
        aria-label={isOpen ? "Close portfolio chatbot" : "Chat with Fernando"}
      >
        {/* Soft halo so the button reads as interactive without a twitchy animation. */}
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-1 -z-10 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--olive)] opacity-40 blur-lg transition-opacity duration-300 group-hover:opacity-75"
        />

        {/* The label sits on a solid dark pill: white on the gradient itself
            would drop below readable contrast at the olive end. */}
        <span className="flex items-center gap-2.5 rounded-full bg-[#171612] py-1.5 pl-1.5 pr-3 text-[#fffaf2] sm:gap-3 sm:pr-5">
          <span className="relative shrink-0">
            <Image
              src="/foto-fer.jpg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover object-top"
            />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#171612] bg-[#22c55e]" />
            </span>
          </span>

          <span className="hidden text-sm font-semibold tracking-[-0.01em] sm:inline">
            {isOpen ? "Close chat" : "Ask me anything"}
          </span>

          {isOpen ? (
            <FiX className="h-4 w-4 sm:hidden" />
          ) : (
            <FiMessageSquare className="h-4 w-4 sm:hidden" />
          )}
        </span>
      </motion.button>
    </>
  );
}
