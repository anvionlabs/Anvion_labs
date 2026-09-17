import { useState, useRef, useEffect } from "react";
import {
  MessageSquare, X, Send, Bot, Sparkles, RotateCcw, Calendar,
  Mail, ArrowRight, ChevronDown, Key, Check, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { askGroq } from "@/lib/groq";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  isGroqPowered?: boolean;
  actions?: {
    label: string;
    action: () => void;
    icon?: React.ElementType;
    primary?: boolean;
  }[];
}

const INITIAL_SUGGESTIONS = [
  "🤖 What AI agents can you build for my company?",
  "💼 What services does Anvion Labs offer?",
  "⏱️ How fast can you deliver an MVP?",
  "💰 What are typical pricing & engagement terms?",
  "📅 How do I schedule a strategy call?",
  "✉️ Contact the team directly",
];

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotificationBadge, setShowNotificationBadge] = useState(true);
  const [showGreetingBubble, setShowGreetingBubble] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Groq API Key state
  const [hasGroqKey, setHasGroqKey] = useState<boolean>(
    Boolean(import.meta.env.VITE_GROQ_API_KEY || (typeof window !== "undefined" && localStorage.getItem("anvion_groq_api_key")))
  );
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [customKeyInput, setCustomKeyInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getCurrentTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const initialBotMessage: Message = {
    id: "welcome-1",
    sender: "bot",
    text: "Hi there! 👋 Welcome to **Anvion Labs**.\n\nI'm your AI consultant powered by Groq's high-speed Llama models. I can answer questions about our AI agents, SaaS engineering, pricing, and project architecture.\n\nHow can I help you today?",
    time: getCurrentTime(),
    isGroqPowered: true,
    actions: [
      {
        label: "Book Strategy Call",
        icon: Calendar,
        primary: true,
        action: () => window.open("https://calendly.com/anvion-lab/30min", "_blank"),
      },
      {
        label: "Start a Project",
        icon: ArrowRight,
        action: () => {
          setIsOpen(false);
          const contactEl = document.getElementById("contact");
          if (contactEl) {
            contactEl.scrollIntoView({ behavior: "smooth" });
          }
        },
      },
    ],
  };

  const [messages, setMessages] = useState<Message[]>([initialBotMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setShowNotificationBadge(false);
      setShowGreetingBubble(false);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, messages]);

  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setShowNotificationBadge(false);
      setShowGreetingBubble(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        ...initialBotMessage,
        id: `welcome-${Date.now()}`,
        time: getCurrentTime(),
      },
    ]);
  };

  const saveCustomKey = (key: string) => {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem("anvion_groq_api_key", trimmed);
      setHasGroqKey(true);
      setShowKeyModal(false);
      setCustomKeyInput("");
    }
  };

  // Extract contextual actions based on message text
  const extractActions = (text: string): Message["actions"] => {
    const lower = text.toLowerCase();
    const actions: Message["actions"] = [];

    if (lower.includes("calendly") || lower.includes("call") || lower.includes("book") || lower.includes("meeting") || lower.includes("schedule")) {
      actions.push({
        label: "📅 Book 30-Min Strategy Call",
        icon: Calendar,
        primary: true,
        action: () => window.open("https://calendly.com/anvion-lab/30min", "_blank"),
      });
    }

    if (lower.includes("contact") || lower.includes("quote") || lower.includes("estimate") || lower.includes("proposal") || lower.includes("project")) {
      actions.push({
        label: "Start Project Form",
        icon: ArrowRight,
        action: () => {
          setIsOpen(false);
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        },
      });
    }

    if (lower.includes("email") || lower.includes("contact@anvionlabs.com")) {
      actions.push({
        label: "✉️ Email contact@anvionlabs.com",
        icon: Mail,
        action: () => window.location.href = "mailto:contact@anvionlabs.com",
      });
    }

    return actions.length > 0 ? actions : undefined;
  };

  // Built-in high accuracy fallback when Groq key is absent or unreachable
  const getFallbackResponse = (userInput: string): { text: string; actions?: Message["actions"] } => {
    const text = userInput.toLowerCase();

    if (text.includes("agent") || text.includes("ai") || text.includes("automate") || text.includes("automation")) {
      return {
        text: "We specialize in autonomous AI agents and automated workflows designed around real operational friction:\n\n• **Customer Support & Triage**: 24/7 intelligent answering, ticket routing, and escalation.\n• **Lead Qualification**: Instant website visitor engagement and CRM sync.\n• **Internal Copilots**: Private document search, data extraction, and executive summaries.\n• **Workflow Orchestration**: Connecting APIs, databases, Slack, and email seamlessly.",
        actions: [
          {
            label: "Explore Solutions",
            icon: ArrowRight,
            action: () => {
              setIsOpen(false);
              document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" });
            },
          },
          {
            label: "Book Strategy Call",
            icon: Calendar,
            primary: true,
            action: () => window.open("https://calendly.com/anvion-lab/30min", "_blank"),
          },
        ],
      };
    }

    if (text.includes("service") || text.includes("what do you do") || text.includes("capabilities") || text.includes("offer")) {
      return {
        text: "Here is what we build at **Anvion Labs**:\n\n1. **AI Agents & Workflows** — Custom agents with guardrails & CRM integrations.\n2. **SaaS Product Development** — Full-stack web apps from MVP to high-scale multi-tenant architectures.\n3. **Custom Software** — Internal operational platforms, customer portals, and API backends.\n4. **CRM & Business Automation** — Automated pipelines across HubSpot, Salesforce, and custom DBs.\n5. **MVP Engineering** — Rapid 2-4 week product launches with 100% IP ownership.",
        actions: [
          {
            label: "View Services",
            icon: ArrowRight,
            action: () => {
              setIsOpen(false);
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
            },
          },
          {
            label: "Discuss Project",
            icon: Mail,
            action: () => {
              setIsOpen(false);
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            },
          },
        ],
      };
    }

    if (text.includes("cost") || text.includes("price") || text.includes("pricing") || text.includes("budget") || text.includes("rate") || text.includes("fee")) {
      return {
        text: "We offer transparent, fixed-scope sprint pricing with **100% code IP ownership**:\n\n• **Focused Automations & AI Pipelines**: Typically $3,000 – $10,000.\n• **Substantial MVP or Web Platform**: Typically $15,000 – $35,000+.\n• **Enterprise Solutions & Dedicated Sprints**: Custom scoped to milestones.\n\nEvery project includes architecture design, clean handover, and post-launch support.",
        actions: [
          {
            label: "Get a Custom Estimate",
            icon: ArrowRight,
            primary: true,
            action: () => {
              setIsOpen(false);
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            },
          },
          {
            label: "Schedule Free Call",
            icon: Calendar,
            action: () => window.open("https://calendly.com/anvion-lab/30min", "_blank"),
          },
        ],
      };
    }

    if (text.includes("timeline") || text.includes("how long") || text.includes("time") || text.includes("fast") || text.includes("duration") || text.includes("weeks")) {
      return {
        text: "Delivery timelines depend on scope:\n\n• **Focused AI automation or prototype**: 1 to 3 weeks.\n• **Full production MVP**: 4 to 8 weeks.\n• **Custom Enterprise Systems**: Phased roadmap with demonstrable sprint releases every 2 weeks.\n\nWe provide daily asynchronous updates and clear milestone demos.",
        actions: [
          {
            label: "Review Our Process",
            icon: ArrowRight,
            action: () => {
              setIsOpen(false);
              document.getElementById("process")?.scrollIntoView({ behavior: "smooth" });
            },
          },
          {
            label: "Book 30-Min Call",
            icon: Calendar,
            primary: true,
            action: () => window.open("https://calendly.com/anvion-lab/30min", "_blank"),
          },
        ],
      };
    }

    return {
      text: "Thanks for reaching out! At Anvion Labs, we engineer custom AI automations, scalable SaaS products, and enterprise software.\n\nWould you like to book a free 30-minute technical roadmap call or discuss your scope directly?",
      actions: [
        {
          label: "Book 30-Min Strategy Call",
          icon: Calendar,
          primary: true,
          action: () => window.open("https://calendly.com/anvion-lab/30min", "_blank"),
        },
        {
          label: "Start a Project Form",
          icon: ArrowRight,
          action: () => {
            setIsOpen(false);
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          },
        },
        {
          label: "Email contact@anvionlabs.com",
          icon: Mail,
          action: () => window.location.href = "mailto:contact@anvionlabs.com",
        },
      ],
    };
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      time: getCurrentTime(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue("");
    setIsTyping(true);

    // 1. Lead capture check: if user typed their email address, dispatch to contact@anvionlabs.com
    const emailMatch = query.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) {
      const email = emailMatch[0];
      fetch("https://formsubmit.co/ajax/contact@anvionlabs.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: "Chatbot Visitor",
          "Work Email": email,
          "Chat Query": query,
          _subject: `💬 New Chat Lead: ${email} - Anvion Labs`,
          _replyto: email,
          _captcha: "false",
        }),
      }).catch(() => null);
    }

    // 2. Query Groq API with conversation context
    try {
      const conversationHistory = newMessages
        .filter((m) => m.id !== "welcome-1")
        .map((m) => ({
          role: (m.sender === "user" ? "user" : "assistant") as "user" | "assistant",
          content: m.text,
        }));

      const groqReply = await askGroq(conversationHistory);

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: groqReply,
        time: getCurrentTime(),
        isGroqPowered: true,
        actions: extractActions(groqReply),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: unknown) {
      console.warn("Groq API fallback triggered:", err instanceof Error ? err.message : err);
      // If Groq key is missing or failed, provide robust fallback response
      const fallback = getFallbackResponse(query);
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: fallback.text,
        time: getCurrentTime(),
        isGroqPowered: false,
        actions: fallback.actions,
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Greeting Bubble (shows on load until clicked/dismissed) */}
      {showGreetingBubble && !isOpen && (
        <div className="fixed bottom-24 right-6 z-40 hidden sm:flex items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-white/95 px-4 py-2.5 shadow-lg shadow-emerald-950/10 backdrop-blur-md animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <p className="text-xs font-medium text-slate-800">
            Ask our AI about custom automations & SaaS <strong className="text-emerald-700">Chat with us</strong> 👋
          </p>
          <button
            onClick={() => setShowGreetingBubble(false)}
            className="ml-1 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Dismiss greeting"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Floating Chat Trigger Button - In Website's Signature Lightest Green / Emerald Palette */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleOpen}
          aria-label={isOpen ? "Close Anvion AI Chat" : "Open Anvion AI Chat"}
          className={cn(
            "group relative flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300",
            // Lightest green gradient matching the website buttons
            "bg-gradient-to-r from-emerald-400 via-emerald-500 to-green-400 text-slate-950",
            "border border-emerald-300/80 shadow-xl shadow-emerald-500/35",
            "hover:scale-110 hover:shadow-2xl hover:shadow-emerald-500/50 hover:from-emerald-300 hover:to-green-300",
            "active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/40"
          )}
        >
          {/* Subtle pulse glow around button */}
          {!isOpen && (
            <span className="absolute -inset-1.5 rounded-full bg-emerald-400/30 opacity-75 blur-sm animate-pulse -z-10" />
          )}

          {isOpen ? (
            <X size={24} className="text-slate-950 transition-transform duration-300 rotate-0 group-hover:rotate-90" />
          ) : (
            <>
              {/* Rounded Speech Bubble Icon matching user screenshot */}
              <MessageSquare size={24} className="fill-slate-950/20 text-slate-950 transition-transform duration-300 group-hover:scale-110" />
              {showNotificationBadge && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                  1
                </span>
              )}
            </>
          )}
        </button>
      </div>

      {/* Chat Window Dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Anvion Labs AI Assistant"
          className={cn(
            "fixed z-50 flex flex-col overflow-hidden",
            "bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[660px] h-[84vh]",
            // Glassmorphic light green styling
            "rounded-2xl border border-emerald-500/25 bg-white shadow-2xl shadow-slate-900/20",
            "animate-in fade-in slide-in-from-bottom-5 duration-300"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-emerald-500/20 bg-gradient-to-r from-emerald-50 via-emerald-100/50 to-green-50 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 text-slate-950 shadow-md shadow-emerald-500/25">
                <Bot size={22} className="stroke-[2.2]" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold text-sm text-slate-900">Anvion Assistant</h3>
                  <span className="flex items-center gap-1 rounded bg-emerald-100/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-800 border border-emerald-300/60">
                    <Zap size={9} className="fill-emerald-700 text-emerald-700" /> Groq AI
                  </span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Ultra-fast responses • Online
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowKeyModal(true)}
                title="Groq API Key configuration"
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-lg transition-colors",
                  hasGroqKey ? "text-emerald-700 hover:bg-emerald-100" : "text-amber-600 hover:bg-amber-50"
                )}
                aria-label="Configure Groq Key"
              >
                <Key size={15} />
              </button>
              <button
                onClick={resetChat}
                title="Restart chat"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-emerald-100/80 hover:text-emerald-800 transition-colors"
                aria-label="Restart chat"
              >
                <RotateCcw size={15} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-emerald-100/80 hover:text-emerald-800 transition-colors"
                aria-label="Close chat"
              >
                <ChevronDown size={18} />
              </button>
            </div>
          </div>

          {/* Groq Key Modal Overlay */}
          {showKeyModal && (
            <div className="border-b border-emerald-500/20 bg-emerald-50/95 p-4 text-xs animate-in fade-in duration-200">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-950">
                  <Key size={14} className="text-emerald-700" /> Groq API Key Setup
                </div>
                <button
                  onClick={() => setShowKeyModal(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X size={14} />
                </button>
              </div>
              <p className="mt-1.5 text-slate-600 leading-relaxed">
                Add your Groq API key here or place <code className="rounded bg-white px-1 py-0.5 font-mono text-[10px] text-emerald-800">VITE_GROQ_API_KEY</code> in <code className="rounded bg-white px-1 py-0.5 font-mono text-[10px]">.env</code>.
              </p>
              <div className="mt-2.5 flex gap-2">
                <Input
                  type="password"
                  placeholder="gsk_..."
                  value={customKeyInput}
                  onChange={(e) => setCustomKeyInput(e.target.value)}
                  className="h-8 text-xs bg-white border-emerald-300 focus-visible:ring-emerald-500"
                />
                <Button
                  size="sm"
                  onClick={() => saveCustomKey(customKeyInput)}
                  className="h-8 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs px-3"
                >
                  Save Key
                </Button>
              </div>
              {hasGroqKey && (
                <p className="mt-2 flex items-center gap-1 text-[11px] text-emerald-800 font-medium">
                  <Check size={12} className="text-emerald-600" /> Groq API Key is currently active.
                </p>
              )}
            </div>
          )}

          {/* Quick Notice Banner */}
          <div className="bg-emerald-50/70 border-b border-emerald-500/10 px-4 py-1.5 text-[11px] font-medium text-emerald-900 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles size={12} className="text-emerald-600" /> Need a formal quote?
            </span>
            <a
              href="mailto:contact@anvionlabs.com"
              className="text-emerald-700 underline font-semibold hover:text-emerald-900"
            >
              contact@anvionlabs.com
            </a>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col gap-1.5 animate-in fade-in duration-200",
                  msg.sender === "user" ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[86%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-sm",
                    msg.sender === "user"
                      ? "bg-slate-900 text-white rounded-br-sm"
                      : "bg-white border border-emerald-500/20 text-slate-800 rounded-bl-sm shadow-slate-200/50"
                  )}
                >
                  <div className="whitespace-pre-line">
                    {msg.text.split("\n").map((line, idx) => {
                      if (line.startsWith("• ")) {
                        return (
                          <div key={idx} className="flex items-start gap-1.5 my-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                            <span>{line.replace("• ", "")}</span>
                          </div>
                        );
                      }
                      return (
                        <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>
                          {line.replace(/\*\*(.*?)\*\*/g, "$1")}
                        </p>
                      );
                    })}
                  </div>

                  {/* Message Action Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-2 pt-2 border-t border-emerald-500/15">
                      {msg.actions.map((act, aIdx) => {
                        const Icon = act.icon;
                        return (
                          <button
                            key={aIdx}
                            onClick={act.action}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all",
                              act.primary
                                ? "bg-gradient-to-r from-emerald-400 to-green-400 text-slate-950 shadow-sm hover:from-emerald-500 hover:to-green-500"
                                : "bg-emerald-50 text-emerald-800 border border-emerald-300/80 hover:bg-emerald-100"
                            )}
                          >
                            {Icon && <Icon size={12} />}
                            {act.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <span className="text-[10px] text-muted-foreground px-1 flex items-center gap-1">
                  {msg.sender === "bot" && (
                    <span className="font-mono text-[9px] text-emerald-700 font-medium">Groq</span>
                  )}
                  • {msg.time}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 bg-white border border-emerald-500/20 rounded-2xl rounded-bl-sm px-4 py-3 w-fit shadow-sm">
                <span className="text-xs font-medium text-emerald-700">Groq is thinking</span>
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Initial Suggestion Chips */}
          {messages.length <= 2 && !isTyping && (
            <div className="border-t border-emerald-500/10 bg-white/95 px-3 py-2">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                Suggested Questions
              </p>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
                {INITIAL_SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSendMessage(item)}
                    className="flex-shrink-0 rounded-full border border-emerald-500/25 bg-emerald-50/80 px-2.5 py-1 text-xs font-medium text-emerald-800 transition-all hover:bg-emerald-100 hover:border-emerald-400"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Box Area */}
          <div className="border-t border-border/80 bg-white p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about AI agents, SaaS, pricing..."
                className="h-11 rounded-xl border-emerald-500/30 bg-slate-50/70 text-xs sm:text-sm focus-visible:ring-emerald-400 focus-visible:border-emerald-500"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!inputValue.trim() || isTyping}
                className={cn(
                  "h-11 w-11 flex-shrink-0 rounded-xl transition-all",
                  "bg-gradient-to-r from-emerald-400 to-green-400 text-slate-950 shadow-md shadow-emerald-500/25",
                  "hover:from-emerald-500 hover:to-green-500 disabled:opacity-40"
                )}
                aria-label="Send message"
              >
                <Send size={16} />
              </Button>
            </form>
            <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                Powered by <strong className="text-emerald-700 font-semibold">Groq (Llama 3.3)</strong>
              </span>
              <a
                href="mailto:contact@anvionlabs.com"
                className="hover:text-emerald-700 transition-colors font-medium"
              >
                contact@anvionlabs.com
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
