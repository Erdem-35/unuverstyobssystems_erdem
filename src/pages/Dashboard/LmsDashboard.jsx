import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers, ClipboardList, BookOpen, HelpCircle,
  Clock, Calendar, CheckCircle2, AlertTriangle,
  Upload, Download, FileText, FileArchive, Presentation,
  Award, Send, Star, Timer
} from 'lucide-react';
import { assignments, courseMaterials } from '../../lib/mockData';
import './Dashboard.css';

// ═══════════════════════════════════════════
// Course color map for consistent badge colors
// ═══════════════════════════════════════════
const courseColors = {
  CENG301: '#2563EB',
  CENG305: '#7C3AED',
  MATH205: '#D97706',
  CENG307: '#059669',
  CENG201: '#DC2626',
};

// ═══════════════════════════════════════════
// Helper: calculate days remaining from now
// ═══════════════════════════════════════════
const getDaysRemaining = (dueDate) => {
  const now = new Date();
  const due = new Date(dueDate);
  const diff = due - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

// ═══════════════════════════════════════════
// File type icon mapper
// ═══════════════════════════════════════════
const FileIcon = ({ type, size = 20 }) => {
  switch (type) {
    case 'pdf':
      return <FileText size={size} style={{ color: '#DC2626' }} />;
    case 'zip':
      return <FileArchive size={size} style={{ color: '#7C3AED' }} />;
    case 'pptx':
      return <Presentation size={size} style={{ color: '#D97706' }} />;
    default:
      return <FileText size={size} style={{ color: 'var(--text-tertiary)' }} />;
  }
};

// ═══════════════════════════════════════════
// Status badge component
// ═══════════════════════════════════════════
const StatusBadge = ({ status }) => {
  const config = {
    pending: { label: 'Bekliyor', bg: 'var(--color-warning-bg)', color: 'var(--color-warning)', icon: Clock },
    submitted: { label: 'Teslim Edildi', bg: 'var(--color-info-bg)', color: 'var(--accent-primary)', icon: Send },
    graded: { label: 'Notlandı', bg: 'var(--color-success-bg)', color: 'var(--color-success)', icon: CheckCircle2 },
  };
  const c = config[status] || config.pending;
  const Icon = c.icon;

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      padding: '4px 10px', borderRadius: '99px',
      background: c.bg, color: c.color,
      fontSize: '0.72rem', fontWeight: 600,
    }}>
      <Icon size={12} />
      {c.label}
    </span>
  );
};

// ═══════════════════════════════════════════
// TABS
// ═══════════════════════════════════════════
const tabs = [
  { id: 'assignments', label: 'Ödevler', icon: ClipboardList },
  { id: 'materials', label: 'Ders Materyalleri', icon: BookOpen },
  { id: 'quizzes', label: 'Quizler', icon: HelpCircle },
];

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════
const LmsDashboard = () => {
  const [activeTab, setActiveTab] = useState('assignments');

  // Computed stats
  const stats = useMemo(() => {
    const pending = assignments.filter(a => a.status === 'pending').length;
    const submitted = assignments.filter(a => a.status === 'submitted' || a.status === 'graded').length;
    const graded = assignments.filter(a => a.status === 'graded' && a.grade !== null);
    const avgGrade = graded.length > 0
      ? Math.round(graded.reduce((sum, a) => sum + a.grade, 0) / graded.length)
      : '—';
    return { pending, submitted, avgGrade };
  }, []);

  return (
    <div className="dashboard-grid">
      {/* ═══ HEADER ═══ */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}
      >
        <div style={{
          width: '42px', height: '42px', borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
        }}>
          <Layers size={22} color="white" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Öğrenme Yönetim Sistemi
          </h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '1px' }}>
            Ödevler, materyaller ve quizler
          </p>
        </div>
      </motion.div>

      {/* ═══ STAT CARDS ═══ */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {[
          { label: 'Bekleyen Ödev', value: stats.pending, icon: AlertTriangle, color: 'var(--color-warning)', bg: 'var(--color-warning-bg)' },
          { label: 'Teslim Edilen', value: stats.submitted, icon: CheckCircle2, color: 'var(--color-success)', bg: 'var(--color-success-bg)' },
          { label: 'Ortalama Not', value: stats.avgGrade, icon: Award, color: 'var(--accent-primary)', bg: 'var(--color-info-bg)' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="glass-panel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (i + 1) }}
            style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}
          >
            <div style={{
              width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
              background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <stat.icon size={20} style={{ color: stat.color }} />
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.1 }}>{stat.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ═══ TAB NAVIGATION ═══ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          display: 'flex', gap: '4px',
          background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)', padding: '4px',
          boxShadow: 'var(--shadow-xs)',
        }}
      >
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '8px', padding: '10px 16px',
                borderRadius: 'var(--radius-md)', border: 'none',
                cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
                fontSize: '0.82rem', transition: 'all 200ms ease',
                background: isActive ? 'var(--accent-primary)' : 'transparent',
                color: isActive ? 'white' : 'var(--text-secondary)',
                boxShadow: isActive ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'none',
              }}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </motion.div>

      {/* ═══ TAB CONTENT ═══ */}
      <AnimatePresence mode="wait">
        {activeTab === 'assignments' && (
          <motion.div
            key="assignments"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {assignments.map((assignment, i) => {
              const daysRemaining = getDaysRemaining(assignment.dueDate);
              const isOverdue = daysRemaining < 0;
              const isUrgent = daysRemaining >= 0 && daysRemaining <= 3;
              const courseColor = courseColors[assignment.courseCode] || 'var(--accent-primary)';

              return (
                <motion.div
                  key={assignment.id}
                  className="glass-panel"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  style={{
                    padding: '20px 24px',
                    borderLeft: `4px solid ${courseColor}`,
                    display: 'flex', alignItems: 'center', gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  {/* Left: Course info + title */}
                  <div style={{ flex: 1, minWidth: '220px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: '99px',
                        background: courseColor, color: 'white',
                        fontSize: '0.68rem', fontWeight: 700,
                        letterSpacing: '0.03em',
                      }}>
                        {assignment.courseCode}
                      </span>
                      <span style={{
                        padding: '2px 8px', borderRadius: '99px',
                        background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)',
                        fontSize: '0.65rem', fontWeight: 500, textTransform: 'capitalize',
                      }}>
                        {assignment.type === 'project' ? 'Proje' : assignment.type === 'lab' ? 'Lab' : 'Ödev'}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '0.92rem', fontWeight: 600, marginBottom: '3px' }}>
                      {assignment.title}
                    </h4>
                    <p style={{
                      fontSize: '0.75rem', color: 'var(--text-tertiary)',
                      overflow: 'hidden', textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap', maxWidth: '400px',
                    }}>
                      {assignment.description}
                    </p>
                  </div>

                  {/* Middle: Due date + countdown */}
                  <div style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    gap: '4px', minWidth: '110px',
                  }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '5px',
                      fontSize: '0.72rem', color: 'var(--text-secondary)',
                    }}>
                      <Calendar size={13} />
                      {new Date(assignment.dueDate).toLocaleDateString('tr-TR', {
                        day: 'numeric', month: 'short', year: 'numeric',
                      })}
                    </div>
                    {assignment.status === 'pending' && (
                      <span style={{
                        padding: '3px 10px', borderRadius: '99px',
                        fontSize: '0.68rem', fontWeight: 700,
                        background: isOverdue
                          ? 'var(--color-danger-bg)'
                          : isUrgent
                            ? 'var(--color-warning-bg)'
                            : 'var(--color-info-bg)',
                        color: isOverdue
                          ? 'var(--color-danger)'
                          : isUrgent
                            ? 'var(--color-warning)'
                            : 'var(--accent-primary)',
                      }}>
                        <Timer size={11} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '3px' }} />
                        {isOverdue
                          ? `${Math.abs(daysRemaining)} gün gecikmiş`
                          : daysRemaining === 0
                            ? 'Bugün son gün'
                            : `${daysRemaining} gün kaldı`}
                      </span>
                    )}
                  </div>

                  {/* Right: Status + grade + action */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    minWidth: '200px', justifyContent: 'flex-end',
                  }}>
                    <StatusBadge status={assignment.status} />

                    {assignment.status === 'graded' && assignment.grade !== null && (
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '4px',
                        padding: '4px 12px', borderRadius: '99px',
                        background: 'var(--color-success-bg)',
                        color: 'var(--color-success)',
                        fontSize: '0.82rem', fontWeight: 700,
                      }}>
                        <Star size={13} />
                        {assignment.grade}/{assignment.maxGrade}
                      </div>
                    )}

                    {assignment.status === 'pending' && (
                      <button
                        className="btn-primary btn-sm"
                        style={{ display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
                      >
                        <Upload size={14} />
                        Teslim Et
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {activeTab === 'materials' && (
          <motion.div
            key="materials"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {courseMaterials.map((mat, i) => {
              const courseColor = courseColors[mat.courseCode] || 'var(--accent-primary)';
              return (
                <motion.div
                  key={mat.id}
                  className="glass-panel"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  style={{
                    padding: '20px',
                    display: 'flex', flexDirection: 'column', gap: '14px',
                    cursor: 'pointer',
                    transition: 'transform 200ms ease, box-shadow 200ms ease',
                  }}
                  whileHover={{ y: -3, boxShadow: 'var(--shadow-lg)' }}
                >
                  {/* File icon + type badge */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-tertiary)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      border: '1px solid var(--border-color)',
                    }}>
                      <FileIcon type={mat.type} size={24} />
                    </div>
                    <span style={{
                      padding: '3px 10px', borderRadius: '99px',
                      background: courseColor, color: 'white',
                      fontSize: '0.65rem', fontWeight: 700,
                    }}>
                      {mat.courseCode}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h4 style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '4px', lineHeight: 1.3 }}>
                      {mat.title}
                    </h4>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      fontSize: '0.7rem', color: 'var(--text-tertiary)',
                    }}>
                      <span>{mat.type.toUpperCase()}</span>
                      <span>·</span>
                      <span>{mat.size}</span>
                      <span>·</span>
                      <span>{mat.uploadedAt}</span>
                    </div>
                  </div>

                  {/* Footer: download count + button */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    paddingTop: '12px', borderTop: '1px solid var(--border-color)',
                  }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: '5px',
                      fontSize: '0.72rem', color: 'var(--text-tertiary)',
                    }}>
                      <Download size={13} />
                      {mat.downloads} indirme
                    </div>
                    <button
                      className="btn-ghost btn-sm"
                      style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem' }}
                    >
                      <Download size={14} />
                      İndir
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {activeTab === 'quizzes' && (
          <motion.div
            key="quizzes"
            className="glass-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            style={{
              padding: '60px 24px',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', textAlign: 'center',
            }}
          >
            <div style={{
              width: '72px', height: '72px', borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, var(--color-info-bg), rgba(124, 58, 237, 0.08))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '20px',
            }}>
              <HelpCircle size={36} style={{ color: 'var(--accent-primary)' }} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
              Quiz Modülü
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', maxWidth: '360px', lineHeight: 1.6 }}>
              Online quiz ve sınav modülü yakında aktif olacaktır. 
              Bildirim almak için ayarlarınızdan bildirimleri açık tutun.
            </p>
            <div style={{
              marginTop: '20px', padding: '8px 20px',
              borderRadius: '99px',
              background: 'var(--color-warning-bg)', color: 'var(--color-warning)',
              fontSize: '0.78rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              <Timer size={14} />
              Yakında
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LmsDashboard;
