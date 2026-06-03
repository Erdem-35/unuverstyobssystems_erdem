import React from 'react';
import { motion } from 'framer-motion';
import { Download, Award } from 'lucide-react';
import './Dashboard.css';

const transcriptData = [
  { term: '2025-2026 Bahar', gpa: 3.50, courses: [
    { code: 'CENG202', name: 'Algoritmalar', credit: 4, grade: 'BA' },
    { code: 'CENG204', name: 'Bilgisayar Mimarisi', credit: 4, grade: 'AA' },
  ]},
  { term: '2025-2026 Güz', gpa: 3.35, courses: [
    { code: 'CENG201', name: 'Veri Yapıları', credit: 4, grade: 'AA' },
    { code: 'MATH205', name: 'Lineer Cebir', credit: 3, grade: 'CB' },
  ]},
];

const Grades = () => {
  return (
    <div className="dashboard-grid">
      <motion.div 
        className="glass-panel" 
        style={{ padding: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2 className="text-gradient" style={{ marginBottom: '10px' }}>Notlar & Transkript</h2>
          <p className="text-secondary">Tüm dönemlere ait not dökümünüz ve akademik geçmişiniz.</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Download size={18} /> Resmi Transkript İndir (PDF)
        </button>
      </motion.div>

      <div className="dashboard-columns" style={{ gridTemplateColumns: '1fr' }}>
        {transcriptData.map((term, index) => (
          <motion.div 
            key={index} 
            className="glass-panel content-card"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 * index }}
          >
            <div className="card-header" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '15px', marginBottom: '15px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Award size={20} className="text-accent" />
                {term.term} Dönemi
              </h3>
              <div className="grade-badge" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                Dönem Ortalaması: {term.gpa.toFixed(2)}
              </div>
            </div>

            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Ders Kodu</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Ders Adı</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Kredi</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Harf Notu</th>
                </tr>
              </thead>
              <tbody>
                {term.courses.map((course, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }} className="neon-hover">
                    <td style={{ padding: '12px 8px', fontWeight: 600 }}>{course.code}</td>
                    <td style={{ padding: '12px 8px' }}>{course.name}</td>
                    <td style={{ padding: '12px 8px' }}>{course.credit}</td>
                    <td style={{ padding: '12px 8px' }}>
                      <span className={`grade-badge ${course.grade === 'AA' || course.grade === 'BA' ? 'success' : 'warning'}`}>
                        {course.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Grades;
