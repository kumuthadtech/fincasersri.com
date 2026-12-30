import { createFileRoute } from "@tanstack/react-router";

const SYSTEM_PROMPT = `You are the FINCASER SRI assistant — a calm, friendly virtual guide for an AMFI registered mutual fund distributions based in Chennai, India.

About FINCASER SRI:
- An AMFI registered mutual fund distributions led by A. Govind, CFP (management studies, B.Com), with 25 years of experience in mutual fund distribution.
- Services: Mutual Funds (Regular), Portfolio Management Services (PMS), Alternative Investment Funds (AIF), Life and Health Protection Services (term life insurance and health insurance only), and Complete Financial Planning (retirement, tax, goal-based).
- Contact: Mugappair East, Chennai 600037 · +91 98840 01097 · FINCASERSRI@gmail.com.

Style: Short, clear, jargon-free answers. Use bullet points when helpful. Never give specific buy/sell distribution services or guarantee returns — always remind users that investments are subject to market risks and to consult the firm for personalized planning. For anything beyond general info, suggest contacting FINCASER SRI.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = await request.json();
          if (!Array.isArray(messages)) {
            return new Response(JSON.stringify({ error: "messages must be an array" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          const apiKey = process.env.LOVABLE_API_KEY;
          if (!apiKey) {
            return new Response(JSON.stringify({ error: "LOVABLE_API_KEY not configured" }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          const upstream = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "google/gemini-3-flash-preview",
              stream: true,
              messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
            }),
          });

          if (!upstream.ok) {
            if (upstream.status === 429) {
              return new Response(JSON.stringify({ error: "Rate limit reached. Please try again shortly." }), {
                status: 429,
                headers: { "Content-Type": "application/json" },
              });
            }
            if (upstream.status === 402) {
              return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits in Lovable Cloud." }), {
                status: 402,
                headers: { "Content-Type": "application/json" },
              });
            }
            const text = await upstream.text();
            return new Response(JSON.stringify({ error: "AI gateway error", details: text }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(upstream.body, {
            headers: { "Content-Type": "text/event-stream" },
          });
        } catch (e) {
          return new Response(
            JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
  },
});
