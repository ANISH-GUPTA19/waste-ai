import React, { useEffect, useState } from 'react';
import { ArrowRight, Bot, Send, ShieldAlert, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  AssistantReply,
  SUGGESTED_ASSISTANT_QUESTIONS,
  wasteAssistant,
} from '../../services/assistant/knowledgeBase';
import { createId, sanitizePlainText } from '../../utils/formatters';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  reply?: AssistantReply;
}

interface WasteAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const WasteAssistantDrawer: React.FC<WasteAssistantDrawerProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Hello! I am the WasteWise Local Knowledge Assistant. Ask me how to sort, reuse, compost, or safely dispose of common household waste.',
    },
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleAsk = async (rawQuestion: string) => {
    const cleaned = sanitizePlainText(rawQuestion, 200);
    if (!cleaned) return;

    const userMsg: ChatMessage = {
      id: createId('msg'),
      sender: 'user',
      text: cleaned,
    };

    const reply = await wasteAssistant.ask(cleaned);
    const botMsg: ChatMessage = {
      id: createId('msg'),
      sender: 'assistant',
      text: reply.answer,
      reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleAsk(input);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="WasteWise Assistant"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#E2E8F0] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#14532D] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22C55E]/20 text-[#22C55E]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">WasteWise Assistant</h2>
              <p className="text-[11px] text-emerald-200">{wasteAssistant.modeLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close WasteWise Assistant"
            className="rounded-lg p-1.5 text-emerald-100 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Transparency Banner */}
        <div className="border-b border-[#E2E8F0] bg-[#F0FDF4] px-4 py-2.5 text-xs text-[#166534]">
          Powered by a structured local knowledge base (rule-based guidance). Always check local municipal disposal rules.
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#166534] text-white'
                    : 'border border-[#E2E8F0] bg-slate-50 text-[#172B22]'
                }`}
              >
                {msg.reply && (
                  <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-[#166534]">
                    {msg.reply.matchedTopic}
                  </p>
                )}
                <p>{msg.text}</p>

                {msg.reply?.precaution && (
                  <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-amber-50 p-2 text-xs text-amber-900">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span>{msg.reply.precaution}</span>
                  </div>
                )}

                {msg.reply?.relatedCategoryId && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/disposal-guide?category=${msg.reply?.relatedCategoryId}`);
                    }}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#166534] hover:underline"
                  >
                    Open {msg.reply.relatedCategoryLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Prompts */}
        <div className="border-t border-[#E2E8F0] bg-slate-50/70 px-4 py-3">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Sparkles className="h-3.5 w-3.5 text-[#22C55E]" />
            Suggested Questions
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_ASSISTANT_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void handleAsk(q)}
                className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 text-left text-xs text-[#172B22] transition hover:border-[#22C55E] hover:bg-[#F0FDF4]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#E2E8F0] p-4">
          <label htmlFor="assistant-question-input" className="sr-only">
            Ask a waste disposal question
          </label>
          <input
            id="assistant-question-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about plastic, e-waste, compost..."
            maxLength={200}
            className="flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#172B22] placeholder:text-[#64748B] focus:border-[#166534] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send question"
            className="btn-primary px-3.5 py-2.5"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
