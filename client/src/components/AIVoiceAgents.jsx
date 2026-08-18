import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Globe, Bot, Power, Pencil, Copy, BarChart3, Check, X, Sparkles } from "lucide-react";

export const initialVoiceAgents = [
  {
    id: "AI-84723",
    name: "Ananya",
    gender: "Female",
    role: "Customer Support Assistant",
    status: "ONLINE",
    statusColor: "emerald",
    language: "Hindi",
    voiceModel: "Neural-Hindi-Female",
    shortPrompt: `"Aap Ananya hain, Forge India Connect ki hindi grahak sewa sahayak."`,
    fullPrompt: "Aap Ananya hain, Forge India Connect ki hindi grahak sewa sahayak. Aap shaant, prabhavshali aur aadarpoorn bhasha mein sabhi samasyaon ka samadhan karti hain.",
    channels: 8,
    temp: 0.65,
    maxTime: "360s",
    isActive: true,
  },
  {
    id: "AI-84721",
    name: "Aria",
    gender: "Female",
    role: "Sales Specialist",
    status: "ONLINE",
    statusColor: "emerald",
    language: "English (IN)",
    voiceModel: "Neural-Female-English-IN",
    shortPrompt: `"You are Aria, an energetic sales agent for Forge India Connect specializing in creative product pitching."`,
    fullPrompt: "You are Aria, an energetic sales agent for Forge India Connect specializing in creative product pitching, dynamic deal closing, and candidate engagement.",
    channels: 10,
    temp: 0.7,
    maxTime: "300s",
    isActive: true,
  },
  {
    id: "AI-84722",
    name: "Kavya",
    gender: "Female",
    role: "HR Recruitment Assistant",
    status: "BUSY",
    statusColor: "amber",
    language: "English (IN)",
    voiceModel: "Neural-Female-English-IN",
    shortPrompt: `"You are Kavya, an HR recruitment assistant conducting candidate pre-screening and interview scheduling."`,
    fullPrompt: "You are Kavya, an HR recruitment assistant conducting candidate pre-screening, resume qualification, and automated interview scheduling for Forge India Connect.",
    channels: 5,
    temp: 0.6,
    maxTime: "450s",
    isActive: true,
  },
];

export default function AIVoiceAgents() {
  const [agents, setAgents] = useState(initialVoiceAgents);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedPrompt, setSelectedPrompt] = useState(null);

  const toggleActive = (id) => {
    setAgents((prev) =>
      prev.map((agent) => (agent.id === id ? { ...agent, isActive: !agent.isActive } : agent))
    );
  };

  const handleCopyPrompt = (agent) => {
    navigator.clipboard.writeText(agent.fullPrompt);
    setCopiedId(agent.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="mt-14">
      {/* Header Eyebrow Title */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          <Sparkles className="h-3.5 w-3.5" /> Production Voice AI Agents
        </div>
        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Real-Time Neural Voice Fleet
        </h3>
        <p className="mt-2 text-sm sm:text-base text-muted dark:text-muted-dark max-w-xl mx-auto">
          High-concurrency autonomous voice agents configured for multilingual support, sales, and HR recruitment.
        </p>
      </div>

      {/* 3 Voice Agent Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => {
          const isOnline = agent.status === "ONLINE";
          const isBusy = agent.status === "BUSY";

          return (
            <motion.div
              key={agent.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-line/80 dark:border-white/10 bg-surface dark:bg-[#0D0F17] shadow-soft dark:shadow-soft-dark transition-all duration-300 hover:border-accent/40 dark:hover:border-accent-dark/40 hover:shadow-xl"
            >
              {/* Top Accent Color Line */}
              <div
                className={`h-1.5 w-full ${
                  isOnline ? "bg-emerald-500" : isBusy ? "bg-amber-500" : "bg-muted"
                }`}
              />

              <div className="p-6">
                {/* Header Row: Avatar + Info */}
                <div className="flex items-start gap-4">
                  {/* Bot Avatar Icon Box */}
                  <div className="relative shrink-0">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 via-blue-500 to-indigo-400 text-white shadow-md">
                      <Bot className="h-7 w-7" />
                    </div>
                    {/* Status Indicator Dot */}
                    <span
                      className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-surface dark:border-[#0D0F17] ${
                        isOnline ? "bg-emerald-500" : isBusy ? "bg-amber-500" : "bg-muted"
                      }`}
                      title={`Status: ${agent.status}`}
                    />
                  </div>

                  {/* Agent Name, ID, Language & Status Pill */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-xl font-bold tracking-tight text-ink dark:text-ink-dark truncate">
                        {agent.name}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wide uppercase ${
                          isOnline
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOnline ? "bg-emerald-500 animate-pulse" : "bg-amber-500 animate-ping"
                          }`}
                        />
                        {agent.status}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-base dark:bg-surface-dark/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted dark:text-muted-dark border border-line/40 dark:border-line-dark/40">
                        {agent.id}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-base dark:bg-surface-dark/80 px-2 py-0.5 font-body text-[11px] font-medium text-muted dark:text-muted-dark border border-line/40 dark:border-line-dark/40">
                        <Globe className="h-3 w-3 text-accent dark:text-accent-dark" />
                        {agent.language}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Role Description Tag */}
                <div className="mt-3.5">
                  <span className="inline-block rounded-md bg-accent/10 dark:bg-accent-dark/15 px-2.5 py-1 font-body text-[12px] font-semibold text-accent dark:text-accent-dark">
                    {agent.role}
                  </span>
                </div>

                {/* Voice Model Info Box (100% Readable, No Truncation) */}
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-line/60 dark:border-line-dark/60 bg-base/60 dark:bg-surface-dark/40 p-3 backdrop-blur-sm">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 dark:bg-accent-dark/15 text-accent dark:text-accent-dark">
                    <Volume2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-body text-[11px] font-bold uppercase tracking-wider text-muted dark:text-muted-dark">
                      Voice Model
                    </span>
                    <span className="block font-mono text-[12.5px] sm:text-[13px] font-bold text-ink dark:text-ink-dark break-words leading-tight mt-0.5">
                      {agent.voiceModel}
                    </span>
                  </div>
                </div>

                {/* System Persona Box */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-body text-[11px] font-bold uppercase tracking-wider text-muted dark:text-muted-dark">
                      System Persona
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPrompt(agent)}
                      className="font-body text-[12px] font-semibold text-accent dark:text-accent-dark hover:underline transition-all"
                    >
                      View Prompt
                    </button>
                  </div>
                  <div className="rounded-xl border border-line/60 dark:border-line-dark/60 bg-base/40 dark:bg-surface-dark/30 p-3.5 font-body text-[13px] italic leading-relaxed text-ink/80 dark:text-ink-dark/80 line-clamp-3">
                    {agent.shortPrompt}
                  </div>
                </div>

                {/* Metrics 3-Column Bar */}
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-line/50 dark:border-line-dark/50 bg-base/50 dark:bg-surface-dark/50 p-2.5">
                    <span className="block font-body text-[10px] font-bold uppercase tracking-wider text-muted dark:text-muted-dark">
                      CHANNELS
                    </span>
                    <span className="mt-1 block font-mono text-[16px] font-bold text-ink dark:text-ink-dark">
                      {agent.channels}
                    </span>
                  </div>
                  <div className="rounded-xl border border-line/50 dark:border-line-dark/50 bg-base/50 dark:bg-surface-dark/50 p-2.5">
                    <span className="block font-body text-[10px] font-bold uppercase tracking-wider text-muted dark:text-muted-dark">
                      TEMP
                    </span>
                    <span className="mt-1 block font-mono text-[16px] font-bold text-ink dark:text-ink-dark">
                      {agent.temp}
                    </span>
                  </div>
                  <div className="rounded-xl border border-line/50 dark:border-line-dark/50 bg-base/50 dark:bg-surface-dark/50 p-2.5">
                    <span className="block font-body text-[10px] font-bold uppercase tracking-wider text-muted dark:text-muted-dark">
                      MAX TIME
                    </span>
                    <span className="mt-1 block font-mono text-[16px] font-bold text-ink dark:text-ink-dark">
                      {agent.maxTime}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="flex items-center gap-2 border-t border-line/60 dark:border-line-dark/60 bg-base/30 dark:bg-surface-dark/20 p-4">
                <button
                  type="button"
                  onClick={() => toggleActive(agent.id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-body text-[13px] font-bold transition-all duration-200 ${
                    agent.isActive
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20"
                      : "border-line dark:border-line-dark bg-base dark:bg-base-dark text-muted dark:text-muted-dark hover:text-ink"
                  }`}
                >
                  <Power className={`h-4 w-4 ${agent.isActive ? "text-emerald-500" : ""}`} />
                  {agent.isActive ? "Active" : "Inactive"}
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPrompt(agent)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line/70 dark:border-line-dark/70 bg-base dark:bg-surface-dark/80 text-muted dark:text-muted-dark transition-all hover:border-accent/40 hover:text-accent dark:hover:text-accent-dark"
                  title="Edit Agent Config"
                >
                  <Pencil className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyPrompt(agent)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line/70 dark:border-line-dark/70 bg-base dark:bg-surface-dark/80 text-muted dark:text-muted-dark transition-all hover:border-accent/40 hover:text-accent dark:hover:text-accent-dark"
                  title="Copy Prompt"
                >
                  {copiedId === agent.id ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line/70 dark:border-line-dark/70 bg-base dark:bg-surface-dark/80 text-muted dark:text-muted-dark transition-all hover:border-accent/40 hover:text-accent dark:hover:text-accent-dark"
                  title="View Analytics"
                >
                  <BarChart3 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Prompt Modal */}
      <AnimatePresence>
        {selectedPrompt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 dark:bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-[24px] border border-line/80 dark:border-line-dark/80 bg-base dark:bg-base-dark p-6 sm:p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line/50 dark:border-line-dark/50 pb-4">
                <div>
                  <h4 className="font-display text-xl font-bold text-ink dark:text-ink-dark">
                    {selectedPrompt.name} ({selectedPrompt.id})
                  </h4>
                  <span className="font-body text-xs font-semibold text-accent dark:text-accent-dark">
                    {selectedPrompt.role} · {selectedPrompt.language}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPrompt(null)}
                  className="rounded-full p-1.5 text-muted hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="block font-body text-xs font-bold uppercase tracking-wider text-muted dark:text-muted-dark mb-1">
                    Voice Model Configuration
                  </span>
                  <div className="rounded-xl border border-line/60 dark:border-line-dark/60 bg-surface/50 dark:bg-surface-dark/50 p-3 font-mono text-xs text-ink dark:text-ink-dark">
                    {selectedPrompt.voiceModel}
                  </div>
                </div>

                <div>
                  <span className="block font-body text-xs font-bold uppercase tracking-wider text-muted dark:text-muted-dark mb-1">
                    Full System Prompt
                  </span>
                  <div className="rounded-xl border border-line/60 dark:border-line-dark/60 bg-surface/50 dark:bg-surface-dark/50 p-4 font-mono text-xs leading-relaxed text-ink/90 dark:text-ink-dark/90 whitespace-pre-wrap">
                    {selectedPrompt.fullPrompt}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyPrompt(selectedPrompt)}
                  className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2 font-body text-sm font-semibold text-white shadow-sm hover:bg-accent-hover transition-all"
                >
                  <Copy className="h-4 w-4" />
                  {copiedId === selectedPrompt.id ? "Copied!" : "Copy Full Prompt"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
