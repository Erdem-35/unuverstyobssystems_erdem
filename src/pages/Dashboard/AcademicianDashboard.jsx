import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, FileCheck, Calendar, BookOpen, BarChart3, Shield, MessageCircle, ChevronRight } from 'lucide-react';
import Gradebook from '../../components/faculty/Gradebook';
import RiskAssessment from '../../components/faculty/RiskAssessment';
import SecureMessaging from '../../components/faculty/SecureMessaging';
import { useAuth } from '../../context/AuthContext';
import { courses, gradebookStudents, riskStudents, secureMessages } from '../../lib/mockData';
import './Dashboard.css';

const sidebarSections = [
  {
    title: 'Ders Yönetimi',
    icon: BookOpen,
    items: [
      { key: 'gradebook', label: 'Not Defteri', icon: FileCheck },
      { key: 'schedule', label: 'Ders Programı', icon: Calendar },
    ]
  },
  {
    title: 'Öğrenci Danışmanlık',
    icon: Users,
    items: [
      { key: 'risk', label: 'Risk Değerlendirme', icon: BarChart3 },
    ]
  },
  {
    title: 'İletişim',
    icon: MessageCircle,
    items: [
      { key: 'messages', label: 'Güvenli Mesajlaşma', icon: MessageCircle },
    ]
  },
  {
    title: 'Güvenlik',
    icon: Shield,
    items: [
      { key: 'security', label: 'Güvenlik Ayarları', icon: Shield },
    ]
  },
];

const AcademicianDashboard = () => {
  const [activeTab, setActiveTab] = useState('gradebook');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user } = useAuth();

  const stats = [
    { label: 'Toplam Öğrenci', value: user?.totalStudents || 165, icon: Users, color: '#2563EB' },
    { label: 'Onay Bekleyen', value: user?.pendingGrades || 15, icon: FileCheck, color: '#D97706' },
    { label: 'Aktif Ders', value: user?.activeCourses || 3, icon: BookOpen, color: '#7C3AED' },
  ];

  return (
    <div className="faculty-layout">
      {/* Faculty Sidebar */}
      <div className={`faculty-sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? 'Kenar çubuğunu daralt' : 'Kenar çubuğunu genişlet'}
        >
          <ChevronRight size={14} style={{ transform: sidebarOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
        </button>

        {sidebarSections.map((section, si) => (
          <div key={si} className="sidebar-section">
            {sidebarOpen && (
              <div className="section-title">
                <section.icon size={12} />
                <span>{section.title}</span>
              </div>
            )}
            {section.items.map(item => (
              <button
                key={item.key}
                className={`sidebar-item ${activeTab === item.key ? 'active' : ''}`}
                onClick={() => setActiveTab(item.key)}
                title={item.label}
              >
                <item.icon size={16} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="faculty-content">
        {/* Welcome Banner */}
        <motion.div
          className="glass-panel"
          style={{
            padding: '20px 24px', marginBottom: '20px',
            background: 'linear-gradient(135deg, rgba(37,99,235,0.06), rgba(124,58,237,0.04))',
          }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Hoş Geldiniz, {user?.name || 'Dr. Yılmaz'}</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Bugün {new Date().toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <div className="faculty-stats">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="glass-panel"
              style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: `${stat.color}12`, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: stat.color,
              }}>
                <stat.icon size={20} />
              </div>
              <div>
                <div style={{ fontSize: '1.3rem', fontWeight: 700, lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Active Panel */}
        <div className="glass-panel" style={{ padding: '24px', marginTop: '20px' }}>
          {activeTab === 'gradebook' && (
            <Gradebook students={gradebookStudents} courseName="CENG301 İşletim Sistemleri" />
          )}
          {activeTab === 'risk' && (
            <RiskAssessment students={riskStudents} />
          )}
          {activeTab === 'messages' && (
            <SecureMessaging messages={secureMessages} students={riskStudents} />
          )}
          {activeTab === 'schedule' && (
            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-tertiary)' }}>
              <Calendar size={48} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>Ders Programı</p>
              <p style={{ fontSize: '0.78rem', marginTop: '4px' }}>Akademisyen ders programı modülü</p>
            </div>
          )}
          {activeTab === 'security' && (
            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-tertiary)' }}>
              <Shield size={48} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>Güvenlik Ayarları</p>
              <p style={{ fontSize: '0.78rem', marginTop: '4px' }}>2FA yönetimi, oturum kontrolü, denetim logları</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AcademicianDashboard;
