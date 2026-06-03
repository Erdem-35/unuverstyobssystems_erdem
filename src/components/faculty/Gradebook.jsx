import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Save, Upload, Download, CheckCircle2, Lock, Cloud, Search, Edit3, ShieldCheck } from 'lucide-react';

export default function Gradebook({ students = [], courseName = '' }) {
  const [grades, setGrades] = useState(students.map(s => ({ ...s })));
  const [editingCell, setEditingCell] = useState(null);
  const [lastSaved, setLastSaved] = useState(new Date());
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGrades = grades.filter(g =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) || g.id.includes(searchTerm)
  );

  const handleCellEdit = useCallback((studentId, field, value) => {
    setGrades(prev => prev.map(g =>
      g.id === studentId ? { ...g, [field]: value === '' ? null : Number(value) } : g
    ));
    setLastSaved(new Date());
  }, []);

  const toggleRow = (id) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === filteredGrades.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredGrades.map(g => g.id)));
    }
  };

  const editableFields = ['midterm', 'final', 'project', 'attendance'];

  const getCellStyle = (value, field) => {
    if (value === null || value === undefined) return { color: 'var(--text-tertiary)' };
    if (field === 'attendance') {
      if (value < 60) return { color: 'var(--color-danger)' };
      if (value < 75) return { color: 'var(--color-warning)' };
      return {};
    }
    if (value < 50) return { color: 'var(--color-danger)' };
    if (value < 65) return { color: 'var(--color-warning)' };
    return {};
  };

  const getGradeBadgeColor = (grade) => {
    if (!grade) return 'var(--text-tertiary)';
    if (['AA', 'BA'].includes(grade)) return 'var(--color-success)';
    if (['BB', 'CB'].includes(grade)) return 'var(--accent-primary)';
    if (['CC', 'DC'].includes(grade)) return 'var(--color-warning)';
    return 'var(--color-danger)';
  };

  const timeSince = Math.floor((new Date() - lastSaved) / 1000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Not Defteri{courseName ? ` — ${courseName}` : ''}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <div className="security-badge encrypted">
              <Lock size={9} /> Uçtan Uca Şifreli
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--color-success)' }}>
              <Cloud size={11} />
              <span>{timeSince < 5 ? 'Kaydedildi' : `${timeSince}s önce kaydedildi`}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button className="btn-ghost btn-sm" style={{ gap: '5px' }}>
            <Upload size={13} /> CSV İçe Aktar
          </button>
          <button className="btn-ghost btn-sm" style={{ gap: '5px' }}>
            <Download size={13} /> Excel Dışa Aktar
          </button>
          <button className="btn-primary btn-sm" style={{ gap: '5px' }}>
            <Save size={13} /> Notları Yayınla
          </button>
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '12px', maxWidth: '300px' }}>
        <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
        <input
          className="input-field"
          style={{ paddingLeft: '32px', fontSize: '0.8rem', padding: '8px 12px 8px 32px' }}
          placeholder="Öğrenci ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', minWidth: '700px' }}>
          <thead>
            <tr style={{ background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '10px 12px', textAlign: 'left', width: '36px' }}>
                <input type="checkbox" checked={selectedRows.size === filteredGrades.length && filteredGrades.length > 0} onChange={toggleAll} style={{ accentColor: 'var(--accent-primary)' }} />
              </th>
              <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600, color: 'var(--text-secondary)' }}>Öğrenci No</th>
              <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600, color: 'var(--text-secondary)' }}>Ad Soyad</th>
              <th style={{ padding: '10px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)' }}>Vize</th>
              <th style={{ padding: '10px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)' }}>Final</th>
              <th style={{ padding: '10px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)' }}>Proje</th>
              <th style={{ padding: '10px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)' }}>Devam %</th>
              <th style={{ padding: '10px 12px', textAlign: 'center', fontWeight: 600, color: 'var(--text-secondary)' }}>Not</th>
            </tr>
          </thead>
          <tbody>
            {filteredGrades.map((student, i) => (
              <tr
                key={student.id}
                style={{
                  borderBottom: '1px solid var(--border-light)',
                  background: selectedRows.has(student.id) ? 'var(--color-info-bg)' : i % 2 === 0 ? 'transparent' : 'var(--bg-tertiary)',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-info-bg)'}
                onMouseLeave={(e) => e.currentTarget.style.background = selectedRows.has(student.id) ? 'var(--color-info-bg)' : i % 2 === 0 ? 'transparent' : 'var(--bg-tertiary)'}
              >
                <td style={{ padding: '10px 12px' }}>
                  <input type="checkbox" checked={selectedRows.has(student.id)} onChange={() => toggleRow(student.id)} style={{ accentColor: 'var(--accent-primary)' }} />
                </td>
                <td style={{ padding: '10px 12px', fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{student.id}</td>
                <td style={{ padding: '10px 12px', fontWeight: 500 }}>{student.name}</td>
                {editableFields.map(field => (
                  <td key={field} style={{ padding: '6px 8px', textAlign: 'center' }}>
                    {editingCell === `${student.id}-${field}` ? (
                      <input
                        type="number"
                        min="0"
                        max="100"
                        autoFocus
                        defaultValue={student[field] ?? ''}
                        onBlur={(e) => { handleCellEdit(student.id, field, e.target.value); setEditingCell(null); }}
                        onKeyDown={(e) => { if (e.key === 'Enter') { handleCellEdit(student.id, field, e.target.value); setEditingCell(null); } if (e.key === 'Tab') { e.preventDefault(); handleCellEdit(student.id, field, e.target.value); setEditingCell(null); } }}
                        style={{
                          width: '48px', padding: '4px', textAlign: 'center',
                          border: '2px solid var(--accent-primary)', borderRadius: '6px',
                          background: 'var(--bg-secondary)', color: 'var(--text-primary)',
                          fontFamily: 'inherit', fontSize: '0.8rem', outline: 'none',
                        }}
                      />
                    ) : (
                      <span
                        onClick={() => setEditingCell(`${student.id}-${field}`)}
                        style={{
                          ...getCellStyle(student[field], field),
                          cursor: 'pointer', padding: '4px 8px',
                          borderRadius: '4px', display: 'inline-block', minWidth: '36px',
                          transition: 'background 0.15s ease',
                        }}
                        onMouseEnter={(e) => e.target.style.background = 'var(--border-color)'}
                        onMouseLeave={(e) => e.target.style.background = 'transparent'}
                      >
                        {student[field] !== null && student[field] !== undefined ? (field === 'attendance' ? `%${student[field]}` : student[field]) : '—'}
                      </span>
                    )}
                  </td>
                ))}
                <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: '6px', fontWeight: 600,
                    fontSize: '0.75rem',
                    color: getGradeBadgeColor(student.grade),
                    background: student.grade ? `${getGradeBadgeColor(student.grade)}15` : 'transparent',
                  }}>
                    {student.grade || '—'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
        <span>{filteredGrades.length} öğrenci · {selectedRows.size} seçili</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <ShieldCheck size={11} />
          <span>Değişiklikler otomatik kaydedilir</span>
        </div>
      </div>
    </motion.div>
  );
}
