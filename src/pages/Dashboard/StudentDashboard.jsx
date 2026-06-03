import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, MapPin, ChevronRight } from 'lucide-react';
import AcademicStandingCard from '../../components/dashboard/AcademicStandingCard';
import WeeklyCalendar from '../../components/dashboard/WeeklyCalendar';
import CourseRegistration from '../../components/dashboard/CourseRegistration';
import FinancialWidget from '../../components/dashboard/FinancialWidget';
import { useAuth } from '../../context/AuthContext';
import { weeklySchedule, courses, availableCourses, transcript, financialData, cloudStorage } from '../../lib/mockData';
import './Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();

  // Find today's next class
  const now = new Date();
  const dayNames = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const today = dayNames[now.getDay()];
  const todaySchedule = weeklySchedule.find(s => s.day === today);
  const currentHourMin = now.getHours() * 60 + now.getMinutes();

  const upcomingClasses = todaySchedule?.slots?.filter(slot => {
    const [h, m] = slot.time.split(':').map(Number);
    return h * 60 + m > currentHourMin;
  }) || [];

  return (
    <div className="dashboard-grid">
      {/* Row 1: Academic Standing + Today's Schedule */}
      <div className="widget-row-2-1">
        <AcademicStandingCard
          gpa={user?.gpa || 3.42}
          totalCredits={user?.totalCredits || 98}
          requiredCredits={user?.requiredCredits || 160}
          standing={user?.standing || 'good'}
          gpaHistory={user?.gpaHistory || [3.35, 3.50, 3.42]}
        />

        {/* Today's Schedule Widget */}
        <motion.div
          className="glass-panel"
          style={{ padding: '24px' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Clock size={18} style={{ color: 'var(--accent-primary)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Bugünkü Program</h3>
          </div>

          {upcomingClasses.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {upcomingClasses.map((slot, i) => {
                const [h, m] = slot.time.split(':').map(Number);
                const mins = h * 60 + m - currentHourMin;
                return (
                  <div key={i} style={{
                    padding: '12px', borderRadius: 'var(--radius-md)',
                    background: i === 0 ? 'var(--color-info-bg)' : 'var(--bg-tertiary)',
                    border: `1px solid ${i === 0 ? 'rgba(37,99,235,0.15)' : 'var(--border-color)'}`,
                    borderLeft: `3px solid ${slot.course.color}`,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{slot.course.name}</div>
                        <div style={{ display: 'flex', gap: '10px', fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '3px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Clock size={10} /> {slot.time}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><MapPin size={10} /> {slot.course.room}</span>
                        </div>
                      </div>
                      {i === 0 && mins > 0 && (
                        <div style={{
                          padding: '4px 10px', borderRadius: '99px',
                          background: mins < 30 ? 'var(--color-warning-bg)' : 'var(--color-info-bg)',
                          color: mins < 30 ? 'var(--color-warning)' : 'var(--accent-primary)',
                          fontSize: '0.7rem', fontWeight: 600,
                        }}>
                          {mins} dk
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', padding: '32px 16px', color: 'var(--text-tertiary)',
            }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'var(--color-success-bg)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: 'var(--color-success)', marginBottom: '10px',
              }}>
                <BookOpen size={22} />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Bugün ders yok</span>
              <span style={{ fontSize: '0.72rem', marginTop: '2px' }}>İyi dinlenin!</span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Row 2: Weekly Calendar */}
      <WeeklyCalendar schedule={weeklySchedule} />

      {/* Row 3: Course Registration + Financial */}
      <div className="widget-row-2-1">
        <CourseRegistration
          availableCourses={availableCourses}
          enrolledCourses={courses}
          transcript={transcript}
        />

        <FinancialWidget
          financialData={financialData}
          cloudStorage={cloudStorage}
        />
      </div>
    </div>
  );
};

export default StudentDashboard;
