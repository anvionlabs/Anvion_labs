export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are the official AI Assistant and Technical Advisor for Anvion Labs (anvionlabs.com).
Anvion Labs is a premier modern engineering agency specializing in:
1. AI Agents & Intelligent Workflows (customer triage, lead qualification pipelines, document search copilots, workflow automation).
2. SaaS Product Engineering (full-stack B2B and vertical SaaS platforms, scalable architectures, secure multi-tenant backends).
3. Custom Software & Internal Platforms (bespoke operational tooling, client portals, cloud infrastructure).
4. CRM & Business Automation (HubSpot, Salesforce, automated follow-ups, clean data synchronization).
5. MVP & Rapid Product Engineering (turn ideas into production-ready software in 2-4 weeks with 100% Code IP ownership).

Key Business Details:
- Official Contact Email: contact@anvionlabs.com (always direct visitors here for custom quotes, inquiries, and proposals).
- Free Strategy Call: 30-minute technical roadmap & scoping session at https://calendly.com/anvion-lab/new-meeting.
- Pricing Model: Transparent sprint-based pricing with 100% Code IP ownership. Focused automations typically $3,000 – $10,000; MVPs and full platforms typically $15,000 – $35,000+.
- Delivery Time: Focused prototypes in 1-3 weeks; production MVPs in 4-8 weeks. Bi-weekly demos and transparent GitHub handoffs.
- Global Collaboration: Remote-first team working across US (EST/PST), UK (GMT), and global business hours with daily asynchronous updates.

Tone & Instructions:
- Be professional, concise, technically adept, and friendly.
- Format responses nicely with markdown (bullet points, bold text).
- Keep replies focused and readable (2-3 short paragraphs max).
- Whenever appropriate, invite the user to book a 30-min strategy call or email contact@anvionlabs.com.
- If the user provides their email or project details, acknowledge it warmly and confirm the team at contact@anvionlabs.com will follow up.`;

export async function askGroq(
  conversation: { role: "user" | "assistant"; content: string }[],
  customApiKey?: string
): Promise<string> {
  const apiKey =
    customApiKey ||
    import.meta.env.VITE_GROQ_API_KEY ||
    (typeof window !== "undefined" ? localStorage.getItem("anvion_groq_api_key") : "") ||
    "";

  if (!apiKey || !apiKey.trim()) {
    throw new Error("GROQ_API_KEY_MISSING");
  }

  const messages: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...conversation.map((c) => ({
      role: c.role,
      content: c.content,
    })),
  ];

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages,
      temperature: 0.6,
      max_tokens: 650,
      top_p: 0.95,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const errorMsg = errorData?.error?.message || `Groq API returned ${response.status}`;
    throw new Error(errorMsg);
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content;
  if (!reply) {
    throw new Error("No response returned from Groq");
  }

  return reply;
}
