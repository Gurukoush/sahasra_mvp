import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, Search, CalendarPlus, ClipboardCheck, Building2, ArrowRight } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface SiteLayoutProps {
  children: React.ReactNode;
}

export const SiteLayout: React.FC<SiteLayoutProps> = ({ children }) => {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [previewQuery, setPreviewQuery] = useState('');
  const [previewReply, setPreviewReply] = useState<string | null>(null);

  const handlePreviewAsk = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    setPreviewReply(
      `V1 Preview Response: "${clean}" — In V8, the STIF AI Assistant will query the live SQLite hospital database via server-validated tools for real-time doctors, slots, and appointment status.`
    );
    setPreviewQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#051114] text-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Floating Website AI Assistant Launcher (V1 Preview — Full Tool Execution in V8) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {assistantOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-label="ABC Hospital AI Assistant Preview"
              className="glass-panel w-[340px] sm:w-[375px] overflow-hidden rounded-2xl border border-[#2DD4BF]/35 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#2DD4BF]/20 bg-gradient-to-r from-[#063D3B] to-[#082426] px-4 py-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/ai-bot-avatar.jpg"
                    alt="ABC Hospital AI"
                    className="h-9 w-9 rounded-full object-cover border border-[#2DD4BF]/50"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-white">ABC Hospital AI</h3>
                      <span className="rounded-full bg-[#F97316]/20 border border-[#F97316]/40 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#FDBA74]">
                        V1 Preview
                      </span>
                    </div>
                    <p className="text-[11px] text-[#DDF5ED]/80">
                      Powered by STIF AI · Full Live AI in V8
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(false)}
                  aria-label="Close AI Assistant"
                  className="rounded-lg p-1.5 text-[#CBD5E1] hover:bg-white/10 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Body */}
              <div className="space-y-3 p-4 text-xs">
                <div className="rounded-xl rounded-tl-sm border border-[#2DD4BF]/20 bg-[#092427] p-3 text-[#E2E8F0] leading-relaxed">
                  Hello! I’m your ABC Hospital AI healthcare concierge. How can I guide you today?
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Find a Doctor', icon: Search, to: '/doctors' },
                    { label: 'Book Appointment', icon: CalendarPlus, to: '/appointments/book' },
                    { label: 'Check Appointment', icon: ClipboardCheck, to: '/appointments/manage' },
                    { label: 'Hospital Info', icon: Building2, to: '/about' },
                  ].map((chip) => {
                    const Icon = chip.icon;
                    return (
                      <Link
                        key={chip.label}
                        to={chip.to}
                        onClick={() => setAssistantOpen(false)}
                        className="flex items-center gap-1.5 rounded-xl border border-[#2DD4BF]/25 bg-[#06181B] px-2.5 py-2 text-[11px] font-medium text-[#DDF5ED] hover:border-[#2DD4BF]/60 hover:bg-[#0D9488]/20 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" />
                        <span>{chip.label}</span>
                      </Link>
                    );
                  })}
                </div>

                {previewReply && (
                  <div className="rounded-xl border border-[#F97316]/30 bg-[#F97316]/10 p-3 text-[11px] text-[#FED7AA] leading-relaxed">
                    {previewReply}
                  </div>
                )}

                <div className="flex items-center justify-between pt-1 text-[11px] text-[#94A3B8]">
                  <span>Want to test messaging flows?</span>
                  <Link
                    to="/whatsapp-demo"
                    onClick={() => setAssistantOpen(false)}
                    className="inline-flex items-center gap-1 font-semibold text-[#2DD4BF] hover:underline"
                  >
                    <span>WhatsApp Sim</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePreviewAsk(previewQuery);
                }}
                className="flex items-center gap-2 border-t border-[#2DD4BF]/20 bg-[#051316] p-3"
              >
                <input
                  type="text"
                  value={previewQuery}
                  onChange={(e) => setPreviewQuery(e.target.value)}
                  placeholder="Ask about doctors, hours, packages..."
                  aria-label="Ask ABC Hospital AI preview"
                  className="flex-1 rounded-xl border border-[#2DD4BF]/20 bg-[#091D20] px-3 py-2 text-xs text-white placeholder-[#64748B] focus:border-[#2DD4BF] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="teal-glow-btn flex h-8 w-8 items-center justify-center rounded-xl"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setAssistantOpen((prev) => !prev)}
          aria-expanded={assistantOpen}
          aria-label="Open ABC Hospital AI Assistant"
          className="group flex items-center gap-2.5 rounded-full border border-[#2DD4BF]/45 bg-[#062C2B]/95 px-4 py-2.5 text-xs font-bold text-[#DDF5ED] shadow-[0_12px_32px_rgba(13,148,136,0.45)] backdrop-blur-md transition-transform hover:scale-[1.03]"
        >
          <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border border-[#2DD4BF]/50">
            <img
              src="/assets/ai-bot-avatar.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
          </span>
          <span className="hidden sm:inline">Ask ABC AI</span>
          <Sparkles className="w-3.5 h-3.5 text-[#2DD4BF] group-hover:rotate-12 transition-transform" />
        </button>
      </div>
    </div>
  );
};
