import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, CheckCircle2, XCircle, AlertTriangle, BookOpen, Clock, Users, Trash2, Lock, ShieldCheck } from 'lucide-react';

export default function CourseRegistration({ availableCourses = [], enrolledCourses = [], transcript = [] }) {
  const [search, setSearch] = useState('');
  const [dayFilter, setDayFilter] = useState('');
  const [selected, setSelected] = useState([]);

  // Get all passed course codes from transcript
  const passedCodes = useMemo(() => {
    const codes = new Set();
    transcript.forEach(term => term.courses.forEach(c => {
      if (['AA', 'BA', 'BB', 'CB', 'CC'].includes(c.grade)) codes.add(c.code);
    }));
    return codes;
  }, [transcript]);

  // Get enrolled time slots for conflict detection
  const enrolledSlots = useMemo(() => {
    return enrolledCourses.map(c => ({ day: c.day, time: c.time, code: c.code }));
  }, [enrolledCourses]);

  const selectedSlots = useMemo(() => {
    return selected.map(c => ({ day: c.day, time: c.time, code: c.code }));
  }, [selected]);

  const checkPrerequisite = (prereq) => {
    if (!prereq) return { met: true, label: 'Önkoşul yok' };
    if (passedCodes.has(prereq)) return { met: true, label: `${prereq} ✓` };
    return { met: false, label: `${prereq} gerekli` };
  };

  const checkConflict = (course) => {
    const allSlots = [...enrolledSlots, ...selectedSlots.filter(s => s.code !== course.code)];
    return allSlots.find(s => s.day === course.day && s.time === course.time);
  };

  const filtered = useMemo(() => {
    return availableCourses.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase());
      const matchDay = !dayFilter || c.day === dayFilter;
      return matchSearch && matchDay;
    });
  }, [availableCourses, search, dayFilter]);

  const totalSelectedCredits = selected.reduce((sum, c) => sum + c.credits, 0);
  const hasConflicts = selected.some(c => checkConflict(c));

  const toggleSelect = (course) => {
    setSelected(prev =>
      prev.find(c => c.id === course.id)
        ? prev.filter(c => c.id !== course.id)
        : [...prev, course]
    );
  };

  const getQuotaColor = (quota) => {
    if (quota.current >= quota.max) return 'var(--color-danger)';
    if (quota.max - quota.current <= 5) return 'var(--color-warning)';
    return 'var(--color-success)';
  };

  return (
    <motion.div
      className="glass-panel"
      style={{ padding: '24px', gridColumn: 'span 2' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={18} style={{ color: 'var(--accent-primary)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Ders Kayıt Simülatörü</h3>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>Yüksek eşzamanlılık için optimize edilmiş</p>
        </div>
        {selected.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {selected.length} ders · {totalSelectedCredits} kredi
            </span>
          </div>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: '36px', fontSize: '0.8rem' }}
            placeholder="Ders adı veya kodu ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="input-field"
          style={{ width: 'auto', minWidth: '120px', fontSize: '0.8rem' }}
          value={dayFilter}
          onChange={(e) => setDayFilter(e.target.value)}
        >
          <option value="">Tüm Günler</option>
          {['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'].map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {/* Course List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto', marginBottom: '16px' }}>
        {filtered.map(course => {
          const prereq = checkPrerequisite(course.prerequisite);
          const conflict = checkConflict(course);
          const isSelected = selected.find(c => c.id === course.id);
          const isFull = course.quota.current >= course.quota.max;
          const canSelect = prereq.met && !isFull && !conflict;

          return (
            <motion.div
              key={course.id}
              layout
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px', borderRadius: 'var(--radius-md)',
                background: isSelected ? 'var(--color-info-bg)' : 'var(--bg-tertiary)',
                border: `1px solid ${isSelected ? 'rgba(37,99,235,0.2)' : 'var(--border-color)'}`,
                cursor: canSelect ? 'pointer' : 'not-allowed',
                opacity: canSelect || isSelected ? 1 : 0.6,
                transition: 'all 0.2s ease',
              }}
              onClick={() => canSelect && toggleSelect(course)}
              whileHover={canSelect ? { scale: 1.005 } : {}}
            >
              <div style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: isSelected ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: isSelected ? 'white' : 'var(--text-tertiary)',
                fontSize: '0.7rem', fontWeight: 600, flexShrink: 0,
                border: `1px solid ${isSelected ? 'transparent' : 'var(--border-color)'}`,
              }}>
                {isSelected ? <CheckCircle2 size={16} /> : course.code.slice(-3)}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {course.code} — {course.name}
                </div>
                <div style={{ display: 'flex', gap: '12px', fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '2px', flexWrap: 'wrap' }}>
                  <span>{course.instructor}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Clock size={10} /> {course.day} {course.time}</span>
                  <span>{course.credits} Kredi</span>
                </div>
              </div>

              {/* Prerequisite */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '0.68rem', fontWeight: 500, flexShrink: 0,
                color: prereq.met ? 'var(--color-success)' : 'var(--color-danger)',
              }}>
                {prereq.met ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                {prereq.label}
              </div>

              {/* Conflict */}
              {conflict && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.68rem', color: 'var(--color-warning)', flexShrink: 0 }}>
                  <AlertTriangle size={12} />
                  Çakışma
                </div>
              )}

              {/* Quota */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px', flexShrink: 0 }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 600, color: getQuotaColor(course.quota) }}>
                  {course.quota.current}/{course.quota.max}
                </span>
                <div style={{ width: '48px', height: '4px', borderRadius: '2px', background: 'var(--border-color)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: '2px',
                    background: getQuotaColor(course.quota),
                    width: `${(course.quota.current / course.quota.max) * 100}%`,
                  }} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Summary & Finalize */}
      {selected.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: '14px', borderRadius: 'var(--radius-md)',
            background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Seçili Dersler: </span>
              {selected.map(c => (
                <span key={c.id} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  padding: '2px 8px', margin: '2px',
                  background: 'var(--color-info-bg)', borderRadius: '6px',
                  fontSize: '0.72rem', color: 'var(--accent-primary)',
                }}>
                  {c.code}
                  <button onClick={(e) => { e.stopPropagation(); toggleSelect(c); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-danger)', display: 'flex', padding: 0 }}>
                    <Trash2 size={10} />
                  </button>
                </span>
              ))}
            </div>
            <button
              className="btn-primary btn-sm"
              disabled={hasConflicts}
              style={{ gap: '6px' }}
            >
              <ShieldCheck size={14} />
              Kaydı Tamamla ({totalSelectedCredits} Kredi)
            </button>
          </div>
          {hasConflicts && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', color: 'var(--color-warning)', fontSize: '0.75rem' }}>
              <AlertTriangle size={13} />
              Çakışma tespit edildi. Kayıt tamamlanamaz.
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
