import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Lock, ShieldCheck, CheckCheck, Check, Clock, FileText, Search, MessageCircle } from 'lucide-react';

export default function SecureMessaging({ messages = [], students = [] }) {
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [composing, setComposing] = useState(false);
  const [composeData, setComposeData] = useState({ to: '', subject: '', body: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMessages = messages.filter(m =>
    m.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSend = (e) => {
    e.preventDefault();
    setComposing(false);
    setComposeData({ to: '', subject: '', body: '' });
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Güvenli İletişim Kanalı</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <div className="security-badge encrypted">
              <Lock size={9} /> Şifreli İletişim
            </div>
            <div className="security-badge zero-trust">
              <FileText size={9} /> Akademik Kayıt
            </div>
          </div>
        </div>
        <button className="btn-primary btn-sm" onClick={() => setComposing(!composing)} style={{ gap: '5px' }}>
          <MessageCircle size={13} /> Yeni Mesaj
        </button>
      </div>

      {/* Compose Modal */}
      {composing && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            padding: '16px', borderRadius: 'var(--radius-md)',
            background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
            marginBottom: '16px',
          }}
        >
          <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 500, display: 'block', marginBottom: '4px' }}>Kime</label>
              <select
                className="input-field"
                style={{ fontSize: '0.82rem' }}
                value={composeData.to}
                onChange={(e) => setComposeData({ ...composeData, to: e.target.value })}
                required
              >
                <option value="">Öğrenci seçin...</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 500, display: 'block', marginBottom: '4px' }}>Konu</label>
              <input
                className="input-field"
                style={{ fontSize: '0.82rem' }}
                placeholder="Mesaj konusu..."
                value={composeData.subject}
                onChange={(e) => setComposeData({ ...composeData, subject: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 500, display: 'block', marginBottom: '4px' }}>Mesaj</label>
              <textarea
                className="input-field"
                style={{ fontSize: '0.82rem', minHeight: '100px', resize: 'vertical' }}
                placeholder="Mesajınızı yazın..."
                value={composeData.body}
                onChange={(e) => setComposeData({ ...composeData, body: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>
                <FileText size={10} />
                <span>Bu mesaj akademik kayıt sistemine loglanacaktır</span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="btn-ghost btn-sm" onClick={() => setComposing(false)}>İptal</button>
                <button type="submit" className="btn-primary btn-sm" style={{ gap: '5px' }}>
                  <Send size={12} /> Gönder
                  <Lock size={10} style={{ opacity: 0.6 }} />
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      )}

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '12px', maxWidth: '300px' }}>
        <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
        <input
          className="input-field"
          style={{ paddingLeft: '32px', fontSize: '0.8rem', padding: '8px 12px 8px 32px' }}
          placeholder="Mesaj ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Message List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {filteredMessages.map(msg => (
          <div
            key={msg.id}
            onClick={() => setSelectedMsg(selectedMsg?.id === msg.id ? null : msg)}
            style={{
              padding: '12px 14px', borderRadius: 'var(--radius-md)',
              background: selectedMsg?.id === msg.id ? 'var(--color-info-bg)' : 'var(--bg-tertiary)',
              border: `1px solid ${selectedMsg?.id === msg.id ? 'rgba(37,99,235,0.15)' : 'var(--border-color)'}`,
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  background: msg.direction === 'sent' ? 'rgba(37,99,235,0.1)' : 'rgba(124,58,237,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
                  color: msg.direction === 'sent' ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                }}>
                  {msg.studentName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{msg.studentName}</span>
                    {msg.isOfficial && (
                      <span style={{
                        padding: '1px 6px', borderRadius: '4px', fontSize: '0.58rem',
                        background: 'rgba(124,58,237,0.08)', color: 'var(--accent-secondary)',
                        fontWeight: 600,
                      }}>
                        RESMİ
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{msg.subject}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>{formatDate(msg.date)}</span>
                {msg.direction === 'sent' && (
                  <span style={{ color: msg.read ? 'var(--accent-primary)' : 'var(--text-tertiary)' }}>
                    {msg.read ? <CheckCheck size={13} /> : <Check size={13} />}
                  </span>
                )}
              </div>
            </div>

            {selectedMsg?.id === msg.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  marginTop: '10px', paddingTop: '10px',
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5,
                }}
              >
                {msg.body}
                {msg.read && msg.readAt && msg.direction === 'sent' && (
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)', marginTop: '8px' }}>
                    Okunma: {formatDate(msg.readAt)}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
