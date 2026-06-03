import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, ShieldCheck, Lock, Award } from 'lucide-react';

const standingConfig = {
  good: { label: 'İyi Durumda', color: '#059669', bg: 'rgba(5,150,105,0.08)' },
  probation: { label: 'Şartlı', color: '#D97706', bg: 'rgba(217,119,6,0.08)' },
  'at-risk': { label: 'Risk Altında', color: '#DC2626', bg: 'rgba(220,38,38,0.08)' },
};

export default function AcademicStandingCard({ gpa = 0, totalCredits = 0, requiredCredits = 160, standing = 'good', gpaHistory = [] }) {
  const config = standingConfig[standing] || standingConfig.good;
  const creditPercent = Math.min((totalCredits / requiredCredits) * 100, 100);
  const gpaPercent = (gpa / 4.0) * 100;

  // GPA SVG Ring
  const size = 120;
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (gpaPercent / 100) * circumference;

  const lastGpa = gpaHistory.length > 1 ? gpaHistory[gpaHistory.length - 2] : gpa;
  const gpaTrend = gpa > lastGpa ? 'up' : gpa < lastGpa ? 'down' : 'stable';

  return (
    <motion.div
      className="glass-panel"
      style={{ padding: '24px', gridColumn: 'span 2' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Akademik Durum</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={11} style={{ color: 'var(--color-success)', opacity: 0.6 }} />
            <span style={{ fontSize: '0.65rem', color: 'var(--color-success)', fontWeight: 500 }}>Not verileri şifreli</span>
          </div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '4px 12px', borderRadius: '99px',
          background: config.bg, color: config.color,
          fontSize: '0.75rem', fontWeight: 600
        }}>
          <Award size={13} />
          {config.label}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* GPA Ring */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ position: 'relative', width: size, height: size }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
              <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="var(--border-color)" strokeWidth={stroke} />
              <motion.circle
                cx={size/2} cy={size/2} r={radius} fill="none"
                stroke="var(--accent-primary)" strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 700, lineHeight: 1 }}>{gpa.toFixed(2)}</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>/ 4.00</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
            {gpaTrend === 'up' && <><TrendingUp size={13} style={{ color: '#059669' }} /><span style={{ color: '#059669' }}>Yükseliyor</span></>}
            {gpaTrend === 'down' && <><TrendingDown size={13} style={{ color: '#DC2626' }} /><span style={{ color: '#DC2626' }}>Düşüyor</span></>}
            {gpaTrend === 'stable' && <><Minus size={13} style={{ color: 'var(--text-tertiary)' }} /><span style={{ color: 'var(--text-tertiary)' }}>Sabit</span></>}
          </div>
        </div>

        {/* Credits & Details */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>Tamamlanan Kredi</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{totalCredits} / {requiredCredits}</span>
            </div>
            <div style={{ width: '100%', height: '8px', borderRadius: '99px', background: 'var(--border-color)', overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', borderRadius: '99px', background: 'linear-gradient(90deg, #2563EB, #7C3AED)' }}
                initial={{ width: 0 }}
                animate={{ width: `${creditPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              />
            </div>
          </div>

          {/* GPA Sparkline */}
          <div style={{ marginBottom: '12px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>GANO Trendi</span>
            <div style={{ display: 'flex', alignItems: 'end', gap: '4px', marginTop: '6px', height: '32px' }}>
              {gpaHistory.map((g, i) => (
                <motion.div
                  key={i}
                  style={{
                    flex: 1, borderRadius: '3px',
                    background: i === gpaHistory.length - 1 ? 'var(--accent-primary)' : 'var(--border-color)',
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${(g / 4.0) * 100}%` }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                />
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={13} style={{ color: 'var(--accent-primary)' }} />
            <span style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>Sıfır Güven Doğrulanmış Kayıtlar</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
