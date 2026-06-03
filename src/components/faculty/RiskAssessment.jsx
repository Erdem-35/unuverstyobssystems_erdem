import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, TrendingUp, Minus, Calendar, MessageCircle, ChevronDown, ChevronUp, Users, ShieldCheck } from 'lucide-react';

const riskConfig = {
  red: { label: 'Yüksek Risk', color: '#DC2626', bg: 'rgba(220,38,38,0.08)', border: 'rgba(220,38,38,0.2)' },
  yellow: { label: 'Uyarı', color: '#D97706', bg: 'rgba(217,119,6,0.08)', border: 'rgba(217,119,6,0.2)' },
  green: { label: 'İyi Durumda', color: '#059669', bg: 'rgba(5,150,105,0.08)', border: 'rgba(5,150,105,0.2)' },
};

const trendIcons = {
  up: { icon: TrendingUp, color: '#059669' },
  down: { icon: TrendingDown, color: '#DC2626' },
  stable: { icon: Minus, color: '#64748B' },
};

export default function RiskAssessment({ students = [] }) {
  const [expandedId, setExpandedId] = useState(null);
  const [showGreen, setShowGreen] = useState(false);

  const redStudents = students.filter(s => s.riskLevel === 'red');
  const yellowStudents = students.filter(s => s.riskLevel === 'yellow');
  const greenStudents = students.filter(s => s.riskLevel === 'green');

  const total = students.length;
  const redPct = total ? (redStudents.length / total) * 100 : 0;
  const yellowPct = total ? (yellowStudents.length / total) * 100 : 0;
  const greenPct = total ? (greenStudents.length / total) * 100 : 0;

  const renderStudentCard = (student) => {
    const risk = riskConfig[student.riskLevel];
    const trend = trendIcons[student.trend];
    const TrendIcon = trend.icon;
    const isExpanded = expandedId === student.id;

    return (
      <motion.div
        key={student.id}
        layout
        style={{
          padding: '14px', borderRadius: 'var(--radius-md)',
          background: risk.bg, border: `1px solid ${risk.border}`,
          cursor: 'pointer', transition: 'all 0.2s ease',
        }}
        onClick={() => setExpandedId(isExpanded ? null : student.id)}
        whileHover={{ scale: 1.005 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: `${risk.color}20`, color: risk.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.8rem', flexShrink: 0,
            }}>
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{student.name}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontFamily: 'monospace' }}>{student.id}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <TrendIcon size={14} style={{ color: trend.color }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: risk.color }}>{risk.label}</span>
            </div>
            {isExpanded ? <ChevronUp size={14} style={{ color: 'var(--text-tertiary)' }} /> : <ChevronDown size={14} style={{ color: 'var(--text-tertiary)' }} />}
          </div>
        </div>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${risk.border}` }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '12px' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--bg-secondary)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: student.gpa < 2.0 ? 'var(--color-danger)' : 'var(--text-primary)' }}>{student.gpa.toFixed(2)}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>GANO</div>
              </div>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--bg-secondary)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: student.attendance < 70 ? 'var(--color-danger)' : 'var(--text-primary)' }}>%{student.attendance}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>Devam</div>
              </div>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--bg-secondary)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: student.missingAssignments > 2 ? 'var(--color-danger)' : 'var(--text-primary)' }}>{student.missingAssignments}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>Eksik Ödev</div>
              </div>
            </div>

            {student.courses.length > 0 && (
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                Risk dersleri: {student.courses.join(', ')}
              </div>
            )}

            <div style={{ display: 'flex', gap: '6px' }}>
              <button className="btn-ghost btn-xs" style={{ gap: '4px' }}>
                <Calendar size={11} /> Görüşme Planla
              </button>
              <button className="btn-ghost btn-xs" style={{ gap: '4px' }}>
                <MessageCircle size={11} /> Mesaj Gönder
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Risk Değerlendirme & Danışmanlık</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>Tahmine dayalı analitik ile akademik risk tespiti</p>
        </div>
        <div className="security-badge shield" style={{ gap: '4px' }}>
          <ShieldCheck size={10} /> MIS Modülü
        </div>
      </div>

      {/* Risk Distribution Bar */}
      <div style={{
        padding: '14px', borderRadius: 'var(--radius-md)',
        background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
        marginBottom: '16px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>Risk Dağılımı</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{total} danışman öğrenci</span>
        </div>
        <div style={{ display: 'flex', height: '10px', borderRadius: '99px', overflow: 'hidden', background: 'var(--border-color)' }}>
          <div style={{ width: `${redPct}%`, background: '#DC2626', transition: 'width 0.5s ease' }} />
          <div style={{ width: `${yellowPct}%`, background: '#D97706', transition: 'width 0.5s ease' }} />
          <div style={{ width: `${greenPct}%`, background: '#059669', transition: 'width 0.5s ease' }} />
        </div>
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '0.72rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#DC2626' }} /> Yüksek Risk ({redStudents.length})</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#D97706' }} /> Uyarı ({yellowStudents.length})</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#059669' }} /> İyi ({greenStudents.length})</span>
        </div>
      </div>

      {/* Predictive Alert */}
      {redStudents.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 14px', borderRadius: 'var(--radius-sm)',
          background: 'rgba(220,38,38,0.06)', border: '1px solid rgba(220,38,38,0.15)',
          marginBottom: '16px', fontSize: '0.78rem', color: 'var(--color-danger)',
        }}>
          <AlertTriangle size={14} />
          Devamsızlık verilerine göre {redStudents.length} öğrenci başarısız olma riski taşıyor.
        </div>
      )}

      {/* Red Students */}
      {redStudents.length > 0 && (
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '8px', color: '#DC2626' }}>Yüksek Risk ({redStudents.length})</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {redStudents.map(renderStudentCard)}
          </div>
        </div>
      )}

      {/* Yellow Students */}
      {yellowStudents.length > 0 && (
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 600, marginBottom: '8px', color: '#D97706' }}>Uyarı ({yellowStudents.length})</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {yellowStudents.map(renderStudentCard)}
          </div>
        </div>
      )}

      {/* Green Students (collapsed) */}
      {greenStudents.length > 0 && (
        <div>
          <button
            onClick={() => setShowGreen(!showGreen)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '0.78rem', fontWeight: 600, color: '#059669',
              fontFamily: 'inherit', marginBottom: '8px',
            }}
          >
            {showGreen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            İyi Durumda ({greenStudents.length})
          </button>
          {showGreen && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {greenStudents.map(renderStudentCard)}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
