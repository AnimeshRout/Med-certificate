'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Home,
  MessageCircle,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Euro,
  FileText,
  User,
  ArrowRight,
} from 'lucide-react';
import { useBrand } from '@/config/BrandContext';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  action?: {
    type: 'apply' | 'link';
    label: string;
  };
}

// Robot avatar SVG for Lyra matching the screenshot
function LyraAvatar({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-full bg-slate-100 border border-slate-200 shadow-xs ${className}`}>
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        {/* Antennas */}
        <circle cx="20" cy="9" r="2" fill="#7C3AED" />
        <line x1="20" y1="11" x2="20" y2="15" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
        {/* Head */}
        <rect x="8" y="15" width="24" height="18" rx="7" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1.5" />
        {/* Visor */}
        <rect x="12" y="19" width="16" height="8" rx="4" fill="#0F172A" />
        {/* Eyes (glow teal/cyan) */}
        <circle cx="16.5" cy="23" r="2" fill="#06B6D4" />
        <circle cx="23.5" cy="23" r="2" fill="#06B6D4" />
        {/* Ears */}
        <rect x="6" y="21" width="2" height="6" rx="1" fill="#94A3B8" />
        <rect x="32" y="21" width="2" height="6" rx="1" fill="#94A3B8" />
      </svg>
    </div>
  );
}

interface ChatAssistantProps {
  onApply?: () => void;
}

export default function ChatAssistant({ onApply }: ChatAssistantProps) {
  const brand = useBrand();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'conversation'>('home');
  const [inputValue, setInputValue] = useState('');
  const [userName, setUserName] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isGMC = brand.id === 'gmc';
  const primaryColor = isGMC ? '#4F1787' : '#0F2B5C';
  const accentColor = isGMC ? '#FF4B55' : '#2563EB';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: isGMC
        ? "Hi there! I'm Lyra, your clinical support assistant for GetMedicalCertificate. What's your name?"
        : "Hello! I'm your DrCertificate assistant. How can I help you today?",
      time: 'Just now',
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeTab === 'conversation') {
      scrollToBottom();
    }
  }, [messages, activeTab, isTyping]);

  const quickChips = isGMC
    ? [
        { label: '💰 How much is it?', query: 'How much does a certificate cost?' },
        { label: '⏱ How long does it take?', query: 'How long does delivery take?' },
        { label: '🇪🇺 Will my employer accept it?', query: 'Will my employer or university accept this?' },
        { label: '🩺 Which certificates are available?', query: 'What types of certificates can I get?' },
      ]
    : [
        { label: '💰 What is the fee?', query: 'How much does it cost in my country?' },
        { label: '⏱ Turnaround time', query: 'How fast do I get the certificate?' },
        { label: '🩺 Sick leave vs Fitness', query: 'What is the difference between sick leave and fitness?' },
        { label: '📋 Apply now', query: 'I want to apply now' },
      ];

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      time: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setActiveTab('conversation');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = '';
      let action: Message['action'] = undefined;

      const lower = query.toLowerCase();

      // Check if user is sharing their name
      if (!userName && (lower.startsWith('i am ') || lower.startsWith("i'm ") || lower.startsWith('my name is ') || query.split(' ').length <= 2)) {
        const extracted = query.replace(/^(i am|i'm|my name is)\s+/i, '').trim();
        setUserName(extracted);
        botResponse = isGMC
          ? `Nice to meet you, ${extracted}! I can help you with pricing, turnaround times, country acceptance across 40+ European nations, or guide you directly to apply for a doctor-reviewed certificate.`
          : `Pleasure to assist you, ${extracted}! How can I help you with your certificate today?`;
      } else if (lower.includes('cost') || lower.includes('price') || lower.includes('how much') || lower.includes('fee')) {
        botResponse = isGMC
          ? 'All certificates are a transparent flat €34.99 with no hidden consultation add-ons. If our registered doctor reviews your intake and cannot approve it, you are automatically issued a 100% full refund.'
          : 'Fees depend on your country: 25 SGD in Singapore, 399 PHP in the Philippines, 30 MYR in Malaysia. Payment is processed securely through Stripe only upon applying.';
        action = { type: 'apply', label: isGMC ? 'Start assessment (€34.99)' : 'Apply now' };
      } else if (lower.includes('how long') || lower.includes('turnaround') || lower.includes('time') || lower.includes('fast') || lower.includes('delivery')) {
        botResponse = isGMC
          ? 'Approved certificates are typically delivered straight to your email as a verified PDF within 30 to 60 minutes after our licensed doctor completes the clinical review.'
          : 'Most requests are reviewed by an independent certified doctor within 30 minutes of receiving all symptom details.';
      } else if (lower.includes('accept') || lower.includes('valid') || lower.includes('legal') || lower.includes('employer') || lower.includes('university') || lower.includes('college')) {
        botResponse = isGMC
          ? 'Yes! Every certificate is signed by a registered European medical practitioner with their full name, medical council registration number (e.g. IMC in Ireland, ÄK in Germany, RPPS in France) and an instant verification code that HR or universities can independently verify.'
          : 'Our certificates are issued by certified doctors (MBBS, MD or MS). Please check with your employer or school to confirm they accept digital telehealth certificates.';
      } else if (lower.includes('type') || lower.includes('cert') || lower.includes('available') || lower.includes('sick') || lower.includes('fitness')) {
        botResponse = isGMC
          ? 'We provide Sick Leave Certificates (Fit Notes), General Fitness Certificates, Sports Fitness Certificates, Work From Home recommendations, and Unfit to Travel certificates.'
          : 'We issue Sick Leave notes, Medical Fitness certificates, Unfit to Fly cancellations, and General Medical certificates.';
        action = { type: 'apply', label: 'View all certificates' };
      } else if (lower.includes('apply') || lower.includes('start') || lower.includes('get')) {
        botResponse = 'You can complete your clinical questionnaire online right now in about 5 minutes from your phone or laptop.';
        action = { type: 'apply', label: isGMC ? 'Start Assessment (€34.99)' : 'Apply now' };
      } else {
        botResponse = isGMC
          ? "I understand! You can ask me anything about our registered EU doctors, same-day PDF delivery, country guidelines, or start your application right away."
          : "Thank you for reaching out. A certified doctor reviews every case individually once submitted. Would you like to start an application?";
        action = { type: 'apply', label: isGMC ? 'Start Assessment' : 'Apply now' };
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponse,
        time: 'Just now',
        action,
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, 850);
  };

  return (
    <>
      {/* ─── Floating Launcher Button (Bottom Right) ─── */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => {
            setIsOpen(!isOpen);
            setHasUnread(false);
          }}
          className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-all duration-200 cursor-pointer ${
            isOpen
              ? 'bg-white text-slate-800 border border-slate-200 shadow-xl'
              : 'text-white shadow-purple-950/30'
          }`}
          style={{ backgroundColor: isOpen ? '#FFFFFF' : primaryColor }}
          aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        >
          {isOpen ? (
            <X className="h-6 w-6 text-purple-950" />
          ) : (
            <>
              <MessageSquare className="h-6 w-6 text-white" />
              {hasUnread && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 border-2 border-white" />
                </span>
              )}
            </>
          )}
        </motion.button>
      </div>

      {/* ─── Modern Slide-up Chat Drawer ─── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[360px] sm:w-[380px] max-w-[calc(100vw-32px)] h-[540px] max-h-[82vh] flex flex-col rounded-3xl bg-white shadow-2xl border border-slate-200/90 overflow-hidden"
          >
            {/* Header: Exact match to GetMedicalCertificate purple screenshot */}
            <div
              className="relative p-5 text-white flex-shrink-0"
              style={{ backgroundColor: primaryColor }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">
                    {activeTab === 'home' ? brand.name : 'Conversation'}
                  </h3>
                  {activeTab === 'home' && (
                    <p className="text-xs text-white/80 mt-1 flex items-center gap-1.5 font-medium">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      We typically reply within a few minutes
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content Body: Dual Tab switching (Home vs Conversation) */}
            <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4 space-y-4">
              {activeTab === 'home' ? (
                /* ─── Home Tab View (Matches ca66d872.jpg) ─── */
                <div className="space-y-4">
                  {/* Lyra Hero Greeting Card */}
                  <div
                    onClick={() => setActiveTab('conversation')}
                    className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <LyraAvatar className="w-10 h-10" />
                        <div>
                          <div className="font-bold text-sm text-slate-800 flex items-center gap-2">
                            <span>Lyra</span>
                            <span className="text-[10px] text-slate-400 font-normal">Just now</span>
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">
                            {userName ? `Hi ${userName}! How can I assist you?` : "What's your name?"}
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-50 text-purple-700 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <MessageCircle className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  {/* Quick Value Cards */}
                  <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-2">
                    <div className="text-xs font-bold text-purple-950 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                      <span>Instant Clinical Help</span>
                    </div>
                    <p className="text-xs text-purple-900/80 leading-relaxed">
                      {isGMC
                        ? 'Flat €34.99 certificates reviewed by registered EU doctors. Delivered in 30 minutes with verification code.'
                        : 'Certified independent doctor reviews across 10 South East Asian countries.'}
                    </p>
                  </div>

                  {/* Suggested Question Chips */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Frequently Asked
                    </div>
                    <div className="space-y-1.5">
                      {quickChips.map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => handleSendMessage(chip.query)}
                          className="w-full text-left p-2.5 rounded-xl bg-white border border-slate-200/90 hover:border-purple-300 hover:bg-purple-50/30 text-xs font-medium text-slate-700 hover:text-purple-900 transition-all flex items-center justify-between group cursor-pointer"
                        >
                          <span>{chip.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Direct Apply CTA inside Home */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      if (onApply) onApply();
                    }}
                    className="w-full py-3 px-4 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
                    style={{ backgroundColor: accentColor }}
                  >
                    <span>{isGMC ? 'Start Medical Assessment (€34.99)' : 'Apply for Certificate'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                /* ─── Conversation Tab View (Matches 4fd6ad4d.png) ─── */
                <div className="space-y-3">
                  {messages.map((msg) => {
                    const isBot = msg.sender === 'bot';
                    return (
                      <div
                        key={msg.id}
                        className={`flex gap-2.5 ${isBot ? 'items-start' : 'items-end justify-end'}`}
                      >
                        {isBot && <LyraAvatar className="w-7 h-7 shrink-0 mt-0.5" />}
                        <div className={`max-w-[82%] space-y-2 ${isBot ? 'items-start' : 'items-end'}`}>
                          <div
                            className={`p-3 rounded-2xl text-xs leading-relaxed ${
                              isBot
                                ? 'bg-white border border-slate-200/90 text-slate-800 shadow-xs rounded-tl-sm'
                                : 'text-white rounded-tr-sm'
                            }`}
                            style={{ backgroundColor: isBot ? '#FFFFFF' : primaryColor }}
                          >
                            <p>{msg.text}</p>
                            {msg.action && (
                              <div className="mt-2.5 pt-2 border-t border-slate-100">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsOpen(false);
                                    if (onApply) onApply();
                                  }}
                                  className="w-full py-2 px-3 rounded-lg text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:opacity-95 transition-opacity"
                                  style={{ backgroundColor: accentColor }}
                                >
                                  <span>{msg.action.label}</span>
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </div>
                          <div
                            className={`text-[10px] text-slate-400 font-medium px-1 ${
                              isBot ? 'text-left' : 'text-right'
                            }`}
                          >
                            {msg.time}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                      <LyraAvatar className="w-6 h-6 shrink-0" />
                      <div className="flex items-center gap-1 bg-white border border-slate-200 px-3 py-2 rounded-2xl shadow-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-bounce" />
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-bounce [animation-delay:0.2s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600 animate-bounce [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Input area (when in Conversation tab) */}
            {activeTab === 'conversation' && (
              <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendMessage();
                  }}
                  placeholder="Type a message or question..."
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim()}
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-white disabled:opacity-40 transition-opacity cursor-pointer shrink-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Bottom Tab Bar (Exact match to Home / Conversation tabs in screenshots) */}
            <div className="flex items-center border-t border-slate-200/90 bg-white px-2 py-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'home'
                    ? 'text-purple-900 font-bold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <Home className={`h-4 w-4 ${activeTab === 'home' ? 'text-purple-700' : 'text-slate-400'}`} />
                <span className="text-[11px] mt-0.5">Home</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('conversation')}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer relative ${
                  activeTab === 'conversation'
                    ? 'text-purple-900 font-bold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <MessageCircle className={`h-4 w-4 ${activeTab === 'conversation' ? 'text-purple-700' : 'text-slate-400'}`} />
                <span className="text-[11px] mt-0.5">Conversation</span>
                {activeTab === 'conversation' && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="h-0.5 w-6 rounded-full bg-purple-700 mt-0.5"
                  />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
