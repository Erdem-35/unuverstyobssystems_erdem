import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
const HOURS = Array.from({ length: 13 }, (_, i) => `${String(8 + i).padStart(2, '0')}:00`);

export default function WeeklyCalendar({ schedule = [] }) {
  const [selectedSlot, setSelectedSlot] = useState(null);

  const getSlotPosition = (timeStr) => {
    const [h, m] = timeStr.split(':').map(Number);
    return ((h - 8) * 60 + m) / 60;
  };

  const getSlotHeight = (start, end) => {
    const s = getSlotPosition(start);
    const e = getSlotPosition(end);
    return e - s;
  };

  const now = new Date();
  const currentDay = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'][now.getDay()];
  const currentHour = now.getHours() + now.getMinutes() / 60;

  return (
    <motion.div
      className="glass-panel"
      style={{ padding: '24px', gridColumn: '1 / -1' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={18} style={{ color: 'var(--accent-primary)' }} />
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Haftalık Ders Programı</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex' }}>
            <ChevronLeft size={16} />
          </button>
          <span style={{ fontSize: '0.8rem', fontWeight: 500, minWidth: '120px', textAlign: 'center' }}>Bu Hafta</span>
          <button style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex' }}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(5, 1fr)', minWidth: '700px', gap: '0', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {/* Header Row */}
          <div style={{ padding: '10px', background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)', fontSize: '0.7rem', color: 'var(--text-tertiary)' }} />
          {DAYS.map(day => (
            <div key={day} style={{
              padding: '10px 8px', background: 'var(--bg-tertiary)',
              borderBottom: '1px solid var(--border-color)', borderLeft: '1px solid var(--border-color)',
              fontSize: '0.78rem', fontWeight: 600, textAlign: 'center',
              color: day === currentDay ? 'var(--accent-primary)' : 'var(--text-primary)',
            }}>
              {day}
            </div>
          ))}

          {/* Time Grid */}
          <div style={{ position: 'relative' }}>
            {HOURS.map(h => (
              <div key={h} style={{
                height: '48px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
                fontSize: '0.65rem', color: 'var(--text-tertiary)', paddingTop: '2px',
                borderBottom: '1px solid var(--border-light)',
              }}>
                {h}
              </div>
            ))}
          </div>

          {DAYS.map(day => {
            const daySchedule = schedule.find(s => s.day === day);
            return (
              <div key={day} style={{ position: 'relative', borderLeft: '1px solid var(--border-color)' }}>
                {HOURS.map(h => (
                  <div key={h} style={{ height: '48px', borderBottom: '1px solid var(--border-light)' }} />
                ))}

                {/* Current Time Line */}
                {day === currentDay && currentHour >= 8 && currentHour <= 20 && (
                  <div style={{
                    position: 'absolute', left: 0, right: 0,
                    top: `${((currentHour - 8) / 12) * 100}%`,
                    height: '2px', background: 'var(--color-danger)',
                    zIndex: 3,
                  }}>
                    <div style={{
                      position: 'absolute', left: -3, top: -3,
                      width: 8, height: 8, borderRadius: '50%',
                      background: 'var(--color-danger)',
                    }} />
                  </div>
                )}

                {/* Course Blocks */}
                {daySchedule?.slots?.map((slot, i) => {
                  const top = (getSlotPosition(slot.time) / 12) * 100;
                  const height = (getSlotHeight(slot.time, slot.endTime) / 12) * 100;
                  return (
                    <motion.div
                      key={i}
                      onClick={() => setSelectedSlot(selectedSlot?.id === slot.course.id ? null : slot.course)}
                      whileHover={{ scale: 1.02 }}
                      style={{
                        position: 'absolute', left: '3px', right: '3px',
                        top: `${top}%`, height: `${height}%`,
                        background: slot.course.color + '18',
                        border: `1px solid ${slot.course.color}40`,
                        borderLeft: `3px solid ${slot.course.color}`,
                        borderRadius: '6px', padding: '6px 8px',
                        cursor: 'pointer', zIndex: 2, overflow: 'hidden',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', fontWeight: 600, color: slot.course.color, lineHeight: 1.2 }}>
                        {slot.course.code}
                      </div>
                      <div style={{ fontSize: '0.62rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.2 }}>
                        {slot.course.name}
                      </div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <MapPin size={9} /> {slot.course.room}
                      </div>
                      {slot.course.announcement && (
                        <div style={{
                          position: 'absolute', top: '4px', right: '4px',
                          width: '7px', height: '7px', borderRadius: '50%',
                          background: '#D97706',
                        }} title={slot.course.announcement} />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Course Detail */}
      {selectedSlot && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            marginTop: '12px', padding: '14px',
            background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.8rem' }}>
            <span style={{ fontWeight: 600 }}>{selectedSlot.code} — {selectedSlot.name}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>
              <User size={13} /> {selectedSlot.instructor?.name || 'N/A'}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>
              <MapPin size={13} /> {selectedSlot.room}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)' }}>
              <Clock size={13} /> {selectedSlot.day}
            </span>
            {selectedSlot.announcement && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-warning)' }}>
                <MessageCircle size={13} /> {selectedSlot.announcement}
              </span>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
