import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Lock, ShieldCheck, CheckCircle2, Clock, HardDrive, Cloud, ArrowUpRight } from 'lucide-react';

export default function FinancialWidget({ financialData = {}, cloudStorage = {} }) {
  const { tuitionStatus, tuitionTotal, tuitionPaid, scholarships = [], dueDate } = financialData;
  const tuitionPercent = tuitionTotal ? (tuitionPaid / tuitionTotal) * 100 : 0;
  const storagePercent = cloudStorage.total ? (cloudStorage.used / cloudStorage.total) * 100 : 0;

  const statusConfig = {
    paid: { label: 'Ödendi', color: 'var(--color-success)', bg: 'var(--color-success-bg)', icon: CheckCircle2 },
    pending: { label: 'Beklemede', color: 'var(--color-warning)', bg: 'var(--color-warning-bg)', icon: Clock },
    overdue: { label: 'Gecikmiş', color: 'var(--color-danger)', bg: 'var(--color-danger-bg)', icon: Clock },
  };

  const status = statusConfig[tuitionStatus] || statusConfig.pending;
  const StatusIcon = status.icon;

  return (
    <motion.div
      className="glass-panel"
      style={{ padding: '24px' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CreditCard size={18} style={{ color: 'var(--accent-primary)' }} />
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Finans & Altyapı</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.65rem', color: 'var(--color-success)' }}>
          <Lock size={10} />
          <span>Şifreli</span>
        </div>
      </div>

      {/* Tuition */}
      <div style={{
        padding: '14px', borderRadius: 'var(--radius-md)',
        background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
        marginBottom: '12px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={12} className="lock-icon" />
            <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>Öğrenim Ücreti</span>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            padding: '3px 10px', borderRadius: '99px',
            background: status.bg, color: status.color,
            fontSize: '0.7rem', fontWeight: 600,
          }}>
            <StatusIcon size={11} />
            {status.label}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
          <span>₺{tuitionPaid?.toLocaleString('tr-TR')}</span>
          <span>₺{tuitionTotal?.toLocaleString('tr-TR')}</span>
        </div>
        <div style={{ width: '100%', height: '6px', borderRadius: '99px', background: 'var(--border-color)', overflow: 'hidden' }}>
          <motion.div
            style={{ height: '100%', borderRadius: '99px', background: status.color }}
            initial={{ width: 0 }}
            animate={{ width: `${tuitionPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Scholarships */}
      {scholarships.length > 0 && (
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <Lock size={12} className="lock-icon" />
            <span style={{ fontSize: '0.78rem', fontWeight: 500 }}>Burslar</span>
          </div>
          {scholarships.map((s, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '8px 12px', borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-tertiary)', marginBottom: '4px',
              border: '1px solid var(--border-light)',
            }}>
              <span style={{ fontSize: '0.78rem' }}>{s.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>₺{s.amount.toLocaleString('tr-TR')}</span>
                <span style={{
                  padding: '2px 8px', borderRadius: '99px', fontSize: '0.65rem', fontWeight: 500,
                  background: s.status === 'disbursed' ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
                  color: s.status === 'disbursed' ? 'var(--color-success)' : 'var(--color-warning)',
                }}>
                  {s.status === 'disbursed' ? 'Ödendi' : 'Beklemede'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cloud Drive */}
      <div style={{
        padding: '14px', borderRadius: 'var(--radius-md)',
        background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
        marginBottom: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Cloud size={14} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>Bulut Depolama</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
          <span>{cloudStorage.used} {cloudStorage.unit}</span>
          <span>{cloudStorage.total} {cloudStorage.unit}</span>
        </div>
        <div style={{ width: '100%', height: '6px', borderRadius: '99px', background: 'var(--border-color)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: '99px',
            background: storagePercent > 85 ? 'var(--color-danger)' : 'var(--accent-primary)',
            width: `${storagePercent}%`, transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Payment Gateway */}
      <button className="btn-primary" style={{ width: '100%', gap: '8px' }}>
        <ShieldCheck size={16} />
        <span>Güvenli Ödeme Portalı</span>
        <Lock size={12} style={{ opacity: 0.7 }} />
      </button>
    </motion.div>
  );
}
