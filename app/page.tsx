const planningSteps = [
  {
    title: "Define your bot's purpose",
    details: [
      "Pick one concrete problem your bot will solve (e.g. answer customer FAQs, book appointments, onboard new users).",
      "List the target users and what they absolutely need the bot to do in their first interaction.",
      "Write 3-5 sample conversations that feel successful—this keeps your scope realistic."
    ]
  },
  {
    title: "Choose the channel",
    details: [
      "Decide where people will use the bot: Website chat widget, WhatsApp, Slack, Discord, SMS, or a custom app.",
      "If unsure, start with a web chat so anyone with a browser can try it.",
      "Confirm any platform policies (e.g. WhatsApp requires approval before sending outbound messages)."
    ]
  },
  {
    title: "Pick the tech stack",
    details: [
      "For a web-based bot, you can build the front end in Next.js (React) and connect it to a backend API.",
      "Leverage a Large Language Model (LLM) service like OpenAI, Cohere, or Anthropic to handle natural language understanding.",
      "Use a vector database (Supabase, Pinecone) only if you need your bot to search through large knowledge bases."
    ]
  }
];

const implementationSteps = [
  {
    title: "Set up the project",
    details: [
      "Install Node.js 18 or newer.",
      "Run `npx create-next-app@latest bot-guide` and answer the prompts (TypeScript recommended).",
      "Change into the project folder and run `npm run dev` to confirm the starter loads at http://localhost:3000."
    ]
  },
  {
    title: "Design the chat UI",
    details: [
      "Create a simple chat panel with a message list and an input box.",
      "Store messages in React state; structure each message with an `id`, `role`, and `content` field.",
      "Add optimistic updates so the user's message appears immediately before the bot replies."
    ],
    code: `import { useState } from "react";

const MessageBubble = ({ role, content }) => (
  <div className={role === "user" ? "user" : "bot"}>{content}</div>
);

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");

  async function sendMessage(event) {
    event.preventDefault();
    if (!draft.trim()) return;

    const nextMessages = [
      ...messages,
      { id: crypto.randomUUID(), role: "user", content: draft }
    ];
    setMessages(nextMessages);
    setDraft("");

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: nextMessages })
    }).then((res) => res.json());

    setMessages((msgs) => [
      ...msgs,
      { id: crypto.randomUUID(), role: "assistant", content: response.answer }
    ]);
  }

  return (
    <form onSubmit={sendMessage}>
      <div className="message-list">
        {messages.map((m) => (
          <MessageBubble key={m.id} role={m.role} content={m.content} />
        ))}
      </div>
      <input value={draft} onChange={(event) => setDraft(event.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}`
  },
  {
    title: "Connect to an LLM",
    details: [
      "Create a serverless API route in Next.js (`app/api/chat/route.ts`).",
      "Read your OpenAI key from `process.env.OPENAI_API_KEY` (set it in a `.env.local` file).",
      "Forward the message history to `openai.chat.completions.create` and return the assistant reply."
    ],
    code: `import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request: Request) {
  const { messages } = await request.json();

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: messages.map((message: any) => ({
      role: message.role,
      content: message.content
    }))
  });

  return NextResponse.json({
    answer: completion.choices[0]?.message?.content ?? "I could not think of a reply."
  });
}`
  },
  {
    title: "Add guardrails and knowledge",
    details: [
      "Validate the user's input on the server to avoid jailbreaking attempts.",
      "Add system prompts that define your bot's personality and limits.",
      "If the bot must answer from documents, index the docs into a vector store and pass the top matches as context."
    ]
  },
  {
    title: "Test the flow",
    details: [
      "Click through the conversation to ensure the bot behaves as expected.",
      "Collect feedback from 2-3 test users and note confusing responses.",
      "Iterate on prompts, sample documents, or UI friction."
    ]
  }
];

const deploymentSteps = [
  "Commit your code to GitHub so Vercel can import it automatically.",
  "Create a new project on Vercel, link the GitHub repo, and select the Next.js framework preset.",
  "Add environment variables (e.g. `OPENAI_API_KEY`) under Settings → Environment Variables.",
  "Click Deploy; Vercel builds your project, runs `next build`, and hosts it globally.",
  "Visit the production URL and chat with your bot; keep iterating based on real conversations."
];

const glossary = [
  {
    term: "LLM",
    definition: "Large Language Model—a machine learning model trained to understand and generate natural language."
  },
  {
    term: "Prompt",
    definition: "Instructions you feed into an LLM that shape the bot's behavior and tone."
  },
  {
    term: "Vector Database",
    definition: "A datastore optimized for similarity search; helpful when your bot needs to reference long-form knowledge."
  },
  {
    term: "Webhook",
    definition: "A way for external services to push real-time data into your bot (e.g. payment confirmations)."
  }
];

export default function Page() {
  return (
    <main>
      <section className="hero">
        <h1>Build Your First Bot from Scratch</h1>
        <p>
          Follow this step-by-step playbook to plan, build, and deploy a beginner-friendly chatbot without feeling
          overwhelmed. Each phase includes concrete tasks, example code, and deployment pointers.
        </p>
      </section>

      <section className="section">
        <h2>Phase 1 · Think before you code</h2>
        <div className="step-list">
          {planningSteps.map((step) => (
            <article className="step" key={step.title}>
              <h3>{step.title}</h3>
              <ul>
                {step.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="callout">
          <strong>Pro tip</strong>
          A focused use-case keeps costs low and gives you clear success metrics. Resist the urge to solve everything on
          day one.
        </div>
      </section>

      <section className="section">
        <h2>Phase 2 · Build the bot step by step</h2>
        <div className="step-list">
          {implementationSteps.map((step) => (
            <article className="step" key={step.title}>
              <h3>{step.title}</h3>
              <ul>
                {step.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {step.code ? <pre className="code-block">{step.code}</pre> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Phase 3 · Prepare for launch</h2>
        <ol className="step-list">
          {deploymentSteps.map((item) => (
            <li className="step" key={item}>
              <p>{item}</p>
            </li>
          ))}
        </ol>
        <div className="callout">
          <strong>Environment variables on Vercel</strong>
          Add keys separately for each environment (Preview, Production). Re-deploy after changing them so the new values
          take effect.
        </div>
      </section>

      <section className="section">
        <h2>Launch checklist</h2>
        <div className="grid two">
          <div>
            <h3>Before going live</h3>
            <ul>
              <li>Proofread your system prompt to remove sensitive instructions.</li>
              <li>Test failure states—what happens if the LLM errors or responds with nonsense?</li>
              <li>Make sure you do not exceed your API usage limits or rate limits.</li>
            </ul>
          </div>
          <div>
            <h3>After launch</h3>
            <ul>
              <li>Track conversation logs to learn which questions users actually ask.</li>
              <li>Rewrite prompts weekly based on real interactions.</li>
              <li>Plan for human handoff when the bot gets stuck.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Glossary</h2>
        <div className="grid two">
          {glossary.map((item) => (
            <article key={item.term}>
              <h3>{item.term}</h3>
              <p>{item.definition}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Keep going</h2>
        <p>
          Level up by integrating your bot with external services: sync customer data from your CRM, let users track
          orders, or trigger internal workflows. Treat each improvement as an experiment and keep shipping in small
          increments.
        </p>
        <a className="cta" href="https://nextjs.org/docs/app" target="_blank" rel="noreferrer">
          Explore Next.js docs
        </a>
      </section>

      <footer>Made with ❤️ to help first-time builders ship their first bot.</footer>
    </main>
  );
}
