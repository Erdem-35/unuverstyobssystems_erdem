import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Shield, Lock, MessageCircle } from 'lucide-react';
import { useRealtimeStore } from '../../lib/realtimeEngine';
import { aiResponses } from '../../lib/mockData';
import './AiAssistantWidget.css';

// ═══════════════════════════════════════════
// Quick action chips config
// ═══════════════════════════════════════════
const quickActions = [
  { id: 'gpa_forecast', label: 'GANO Tahmini' },
  { id: 'study_plan', label: 'Ders Önerisi' },
  { id: 'graduation', label: 'Mezuniyet Planı' },
  { id: 'burnout', label: 'Tükenmişlik Analizi' },
  { id: 'attendance', label: 'Devam Durumu' },
];

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════
const AiAssistantWidget = () => {
  const aiOpen = useRealtimeStore(s => s.aiOpen);
  const aiMessages = useRealtimeStore(s => s.aiMessages);
  const addAiMessage = useRealtimeStore(s => s.addAiMessage);
  const toggleAi = useRealtimeStore(s => s.toggleAi);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, isTyping]);

  // Focus input when panel opens
  useEffect(() => {
    if (aiOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [aiOpen]);

  // ── Simulate AI response ──
  const simulateAiResponse = useCallback((responseKey) => {
    setIsTyping(true);
    const delay = 800 + Math.random() * 700;

    setTimeout(() => {
      const response = aiResponses[responseKey];
      if (response) {
        let text = response.message;
        // Enrich with data if available
        if (responseKey === 'gpa_forecast' && response.prediction) {
          text = `📊 GANO Tahmini: ${response.prediction} (Güven: %${Math.round(response.confidence * 100)})\n\n${response.message}`;
        } else if (responseKey === 'graduation' && response.remainingCredits) {
          text = `🎓 Mezuniyet: ${response.expectedDate}\nKalan Kredi: ${response.remainingCredits}\nTahmini Süre: ${response.estimatedSemesters} dönem\n\n${response.message}`;
        } else if (responseKey === 'burnout') {
          text = `🧠 Risk Skoru: ${response.score}/100 (${response.riskLevel === 'low' ? 'Düşük' : response.riskLevel === 'medium' ? 'Orta' : 'Yüksek'})\n\n${response.message}`;
        } else if (responseKey === 'attendance' && response.riskCourses) {
          text = `📋 Risk Dersleri: ${response.riskCourses.join(', ')}\n\n${response.message}`;
        }
        addAiMessage({ role: 'ai', text });
      } else {
        addAiMessage({
          role: 'ai',
          text: 'Bu konuda size yardımcı olabilirim. Lütfen daha ayrıntılı bilgi verin, en iyi şekilde yanıtlayayım.',
        });
      }
      setIsTyping(false);
    }, delay);
  }, [addAiMessage]);

  // ── Handle chip click ──
  const handleChipClick = useCallback((action) => {
    const chipLabels = {
      gpa_forecast: 'GANO tahmini yapabilir misin?',
      study_plan: 'Bu hafta hangi derse odaklanmalıyım?',
      graduation: 'Mezuniyet planımı göster.',
      burnout: 'Tükenmişlik analizi yap.',
      attendance: 'Devam durumumu kontrol et.',
    };
    const userText = chipLabels[action] || action;
    addAiMessage({ role: 'user', text: userText });
    simulateAiResponse(action);
  }, [addAiMessage, simulateAiResponse]);

  // ── Handle send ──
  const handleSend = useCallback(() => {
    const text = inputValue.trim();
    if (!text) return;

    addAiMessage({ role: 'user', text });
    setInputValue('');

    // Try to match to a known response
    const lowerText = text.toLowerCase();
    let matchedKey = null;
    if (lowerText.includes('gano') || lowerText.includes('not') || lowerText.includes('tahmin')) {
      matchedKey = 'gpa_forecast';
    } else if (lowerText.includes('ders') || lowerText.includes('öneri') || lowerText.includes('çalış')) {
      matchedKey = 'study_plan';
    } else if (lowerText.includes('mezun')) {
      matchedKey = 'graduation';
    } else if (lowerText.includes('tüken') || lowerText.includes('stres') || lowerText.includes('yorgun')) {
      matchedKey = 'burnout';
    } else if (lowerText.includes('devam') || lowerText.includes('devamsız') || lowerText.includes('yoklama')) {
      matchedKey = 'attendance';
    }

    simulateAiResponse(matchedKey || 'study_plan');
  }, [inputValue, addAiMessage, simulateAiResponse]);

  // ── Key handler ──
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* ═══ FLOATING ACTION BUTTON ═══ */}
      <AnimatePresence>
        {!aiOpen && (
          <motion.button
            className="ai-fab"
            onClick={toggleAi}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            aria-label="AI Asistan Aç"
            title="ATÜ Akademik AI"
          >
            <Sparkles size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ═══ CHAT PANEL ═══ */}
      <AnimatePresence>
        {aiOpen && (
          <motion.div
            className="ai-panel"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            {/* ── Header ── */}
            <div className="ai-header">
              <div className="ai-header-left">
                <div className="ai-header-icon">
                  <Sparkles size={18} />
                </div>
                <div>
                  <div className="ai-header-title">ATÜ Akademik AI</div>
                  <div className="ai-header-subtitle">
                    <span
                      style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: 'var(--color-success)', display: 'inline-block',
                        boxShadow: '0 0 6px rgba(5, 150, 105, 0.5)',
                      }}
                    />
                    Çevrimiçi
                  </div>
                </div>
              </div>
              <button className="ai-close-btn" onClick={toggleAi} aria-label="Kapat">
                <X size={16} />
              </button>
            </div>

            {/* ── Messages ── */}
            <div className="ai-messages">
              {aiMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`ai-message ${msg.role}`}
                  style={{ whiteSpace: 'pre-wrap' }}
                >
                  {msg.text}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* ── Quick Action Chips ── */}
            <div className="ai-chips">
              {quickActions.map(action => (
                <button
                  key={action.id}
                  className="ai-chip"
                  onClick={() => handleChipClick(action.id)}
                  disabled={isTyping}
                >
                  {action.label}
                </button>
              ))}
            </div>

            {/* ── Input Row ── */}
            <div className="ai-input-row">
              <input
                ref={inputRef}
                className="ai-input"
                type="text"
                placeholder="Mesajınızı yazın..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isTyping}
              />
              <button
                className="ai-send-btn"
                onClick={handleSend}
                disabled={!inputValue.trim() || isTyping}
                aria-label="Gönder"
              >
                <Send size={16} />
              </button>
            </div>

            {/* ── Security Footer ── */}
            <div className="ai-footer">
              <span className="security-badge encrypted">
                <Lock size={10} />
                Şifreli Konuşma
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiAssistantWidget;
