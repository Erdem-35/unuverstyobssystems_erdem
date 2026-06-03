import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Clock, Video, FileText } from 'lucide-react';
import './Dashboard.css';

const activeCourses = [
  { code: 'CENG301', name: 'İşletim Sistemleri', time: 'Pazartesi 09:00', instructor: 'Dr. Ahmet Yılmaz', progress: 75 },
  { code: 'CENG305', name: 'Veritabanı Yönetim Sistemleri', time: 'Salı 13:00', instructor: 'Doç. Dr. Ayşe Kaya', progress: 60 },
  { code: 'MATH205', name: 'Olasılık ve İstatistik', time: 'Çarşamba 10:00', instructor: 'Prof. Dr. Mehmet Demir', progress: 40 },
];

const Courses = () => {
  return (
    <div className="dashboard-grid">
      <motion.div 
        className="glass-panel" 
        style={{ padding: '30px' }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-gradient" style={{ marginBottom: '10px' }}>Aktif Derslerim</h2>
        <p className="text-secondary">2026-2027 Güz dönemi ders programınız ve materyalleriniz.</p>
      </motion.div>

      <div className="dashboard-columns">
        <div className="column" style={{ flex: 2 }}>
          {activeCourses.map((course, idx) => (
            <motion.div 
              key={idx} 
              className="glass-panel content-card"
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: 0.1 * idx }}
            >
              <div className="card-header" style={{ marginBottom: '15px' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{course.name}</h3>
                  <span className="text-secondary" style={{ fontSize: '0.9rem' }}>{course.code} • {course.instructor}</span>
                </div>
                <div className="grade-badge success" style={{ padding: '8px 16px' }}>% {course.progress} Tamamlandı</div>
              </div>
              
              <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.9rem' }}>
                  <Video size={16} /> Canlı Ders
                </button>
                <button className="btn-primary" style={{ background: 'rgba(255,255,255,0.1)', color: 'inherit', boxShadow: 'none', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.9rem' }}>
                  <FileText size={16} /> Ders Materyalleri
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="column" style={{ flex: 1 }}>
          <motion.div className="glass-panel content-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <div className="card-header">
              <h3>Yaklaşan Sınavlar</h3>
              <Calendar size={18} className="text-secondary" />
            </div>
            <div className="grades-list">
              <div className="grade-item">
                <div className="grade-course">
                  <span className="course-name">CENG301 Vize</span>
                  <span className="course-code text-secondary">12 Kasım 2026 • 10:00</span>
                </div>
                <Clock size={16} className="text-warning" />
              </div>
              <div className="grade-item">
                <div className="grade-course">
                  <span className="course-name">MATH205 Vize</span>
                  <span className="course-code text-secondary">15 Kasım 2026 • 14:00</span>
                </div>
                <Clock size={16} className="text-warning" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
