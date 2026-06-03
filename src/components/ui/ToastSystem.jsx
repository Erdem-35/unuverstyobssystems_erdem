import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, Shield, X } from 'lucide-react';
import { useRealtimeStore } from '../../lib/realtimeEngine';

const icons = {
  success: CheckCircle2, warning: AlertTriangle, error: XCircle, info: Info, security: Shield,
};
const colors = {
  success: '#059669', warning: '#D97706', error: '#DC2626', info: '#2563EB', security: '#7C3AED',
};

export default function ToastSystem() {
  const { toasts, removeToast, addToast } = useRealtimeStore();

  // Simulated live events
  useEffect(() => {
    const events = [
      { type: 'info', title: 'Sistem', message: 'Otomatik yedekleme tamamlandı' },
      { type: 'success', title: 'Güvenlik', message: 'Güvenlik taraması başarılı' },
      { type: 'info', title: 'Akademik', message: 'Yeni ders materyali yüklendi' },
      { type: 'security', title: 'Güvenlik', message: 'Yeni oturum doğrulandı' },
      { type: 'warning', title: 'Sistem', message: 'Auth Service CPU yükü artıyor' },
    ];
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const evt = events[Math.floor(Math.random() * events.length)];
        addToast({ ...evt, duration: 4000 });
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [addToast]);

  return (
    <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 9990, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 360, pointerEvents: 'none' }}>
      <AnimatePresence>
        {toasts.slice(-3).map(toast => {
          const Icon = icons[toast.type] || Info;
          const color = colors[toast.type] || colors.info;
          const elapsed = Date.now() - toast.createdAt;
          const duration = toast.duration || 5000;
          const progress = Math.min(1, elapsed / duration);

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              style={{
                pointerEvents: 'auto', display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '14px 16px', borderRadius: 'var(--radius-xl)',
                background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
                boxShadow: `0 8px 32px rgba(0,0,0,0.2), inset 0 0 0 1px rgba(255,255,255,0.03), 0 0 20px ${color}15`,
                backdropFilter: 'blur(16px)', position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color,
              }}>
                <Icon size={15} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>{toast.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: 2 }}>{toast.message}</div>
              </div>
              <button onClick={() => removeToast(toast.id)} style={{
                background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer',
                padding: 4, flexShrink: 0, display: 'flex',
              }}>
                <X size={14} />
              </button>
              {/* Progress bar */}
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: duration / 1000, ease: 'linear' }}
                style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 2,
                  background: color, transformOrigin: 'left', opacity: 0.6,
                }}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
