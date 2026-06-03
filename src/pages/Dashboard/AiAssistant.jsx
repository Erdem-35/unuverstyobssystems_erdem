import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';
import './Dashboard.css';

const AiAssistant = () => {
  const [messages, setMessages] = useState([
    { text: "Merhaba Ahmet! Ben senin AI Akademik Asistanınım. Hangi konuda sana yardımcı olabilirim?", sender: 'bot' }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    const currentInput = input;
    setInput("");

    // Mock AI response
    setTimeout(() => {
      let reply = "Bu konu hakkında sana detaylı bir döküman hazırlıyorum...";
      if (currentInput.toLowerCase().includes("not")) {
         reply = "Şu anki GANO'n 3.42. Veri Yapıları dersinden AA aldığın için ortalaman yükseldi. Ancak Olasılık dersine daha fazla zaman ayırmanı öneririm.";
      } else if (currentInput.toLowerCase().includes("devamsızlık")) {
         reply = "Olasılık dersinden 4 saat devamsızlığın bulunuyor. Sınır 14 saat. Lütfen dikkat et.";
      }
      setMessages(prev => [...prev, { text: reply, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className="dashboard-grid" style={{ height: 'calc(100vh - 120px)' }}>
      <motion.div 
        className="glass-panel" 
        style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}
        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
      >
        <div className="card-header" style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div className="avatar" style={{ background: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}>
              <Bot size={24} />
            </div>
            <div>
              <h3 className="text-gradient">Akademik Asistan</h3>
              <span style={{ fontSize: '0.8rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
                Online
              </span>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {messages.map((msg, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ 
                display: 'flex', 
                flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
                gap: '12px'
              }}
            >
              <div className="avatar" style={{ width: '32px', height: '32px', background: msg.sender === 'user' ? 'var(--bg-secondary)' : 'linear-gradient(135deg, #a78bfa, #8b5cf6)' }}>
                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div style={{ 
                maxWidth: '70%', 
                padding: '12px 16px', 
                borderRadius: '16px',
                borderTopLeftRadius: msg.sender === 'bot' ? '4px' : '16px',
                borderTopRightRadius: msg.sender === 'user' ? '4px' : '16px',
                background: msg.sender === 'user' ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' : 'rgba(255,255,255,0.05)',
                color: 'white',
                lineHeight: '1.5'
              }}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>

        <form onSubmit={handleSend} style={{ padding: '20px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '15px' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ders notlarım nasıl? Devamsızlığım ne durumda?..." 
            className="glass-input"
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '0 24px', borderRadius: '12px' }}>
            <Send size={20} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AiAssistant;
