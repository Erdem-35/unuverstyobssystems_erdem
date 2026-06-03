import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, UtensilsCrossed, Bus, Car, Clock, Users, MapPin } from 'lucide-react';
import { campusBuildings, campusShuttles, parkingLots } from '../../lib/mockData';

const fadeUp = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

/* ─── Progress Ring (inline, compact) ─── */
const MiniProgressRing = ({ value, size = 72, stroke = 5, color }) => {
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ;
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border-color)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)',
      }}>
        %{Math.round(value)}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════
   LIBRARY WIDGET
   ═══════════════════════════════════════ */
const LibraryWidget = () => {
  const lib = campusBuildings.find(b => b.type === 'library');
  if (!lib) return null;
  const occupancyPct = Math.round(((lib.totalSeats - lib.availableSeats) / lib.totalSeats) * 100);
  const ringColor = occupancyPct > 80 ? '#ef4444' : occupancyPct > 60 ? '#f59e0b' : '#10b981';

  return (
    <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <BookOpen size={16} style={{ color: 'var(--accent-primary)' }} />
        <h4 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>Kütüphane Doluluk</h4>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <MiniProgressRing value={occupancyPct} color={ringColor} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {lib.availableSeats}
            <span style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-tertiary)', marginLeft: '4px' }}>boş koltuk</span>
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Toplam {lib.totalSeats} koltuk · {lib.floors} kat
          </div>
          {/* Mini bar */}
          <div style={{
            marginTop: '8px', height: '5px', borderRadius: '3px',
            background: 'var(--border-color)', overflow: 'hidden',
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${occupancyPct}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ height: '100%', borderRadius: '3px', background: ringColor }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ═══════════════════════════════════════
   CAFETERIA WIDGET
   ═══════════════════════════════════════ */
const CafeteriaWidget = () => {
  const caf = campusBuildings.find(b => b.type === 'cafeteria');
  if (!caf) return null;

  const densityMap = {
    low: { label: 'Düşük', color: '#10b981', bg: 'rgba(16,185,129,0.1)', icon: '🟢', desc: 'Rahat oturabilirsiniz' },
    medium: { label: 'Orta', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', icon: '🟡', desc: 'Biraz kalabalık' },
    high: { label: 'Yüksek', color: '#ef4444', bg: 'rgba(239,68,68,0.1)', icon: '🔴', desc: 'Çok kalabalık' },
  };
  const d = densityMap[caf.density] || densityMap.medium;

  return (
    <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <UtensilsCrossed size={16} style={{ color: '#f59e0b' }} />
        <h4 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>Yemekhane Yoğunluğu</h4>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        padding: '14px', borderRadius: 'var(--radius-md)',
        background: d.bg, border: `1px solid ${d.color}22`,
      }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '50%',
          background: d.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.3rem', flexShrink: 0,
          boxShadow: `0 0 12px ${d.color}44`,
        }}>
          {d.icon}
        </div>
        <div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: d.color }}>{d.label}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{d.desc}</div>
        </div>
      </div>

      {/* Density gauge bar */}
      <div style={{ marginTop: '12px', display: 'flex', gap: '3px' }}>
        {['low', 'medium', 'high'].map((level) => (
          <div key={level} style={{
            flex: 1, height: '6px', borderRadius: '3px',
            background: densityMap[level].color,
            opacity: level === caf.density ? 1 : 0.15,
            transition: 'opacity 0.3s',
          }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>
        <span>Düşük</span><span>Orta</span><span>Yüksek</span>
      </div>
    </motion.div>
  );
};

/* ═══════════════════════════════════════
   SHUTTLE TRACKER WIDGET
   ═══════════════════════════════════════ */
const ShuttleWidget = () => {
  const statusColors = {
    active: { bg: 'rgba(16,185,129,0.1)', color: '#10b981', label: 'Aktif' },
    idle: { bg: 'rgba(107,114,128,0.1)', color: '#6b7280', label: 'Bekliyor' },
  };

  return (
    <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <Bus size={16} style={{ color: '#8b5cf6' }} />
        <h4 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>Servis Takibi</h4>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {campusShuttles.map((shuttle) => {
          const st = statusColors[shuttle.status] || statusColors.idle;
          return (
            <div key={shuttle.id} style={{
              padding: '12px', borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
              display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              {/* Icon */}
              <div style={{
                width: '34px', height: '34px', borderRadius: 'var(--radius-md)',
                background: st.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Bus size={16} style={{ color: st.color }} />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {shuttle.route}
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '3px', fontSize: '0.66rem', color: 'var(--text-tertiary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Clock size={10} /> {shuttle.nextArrival}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <Users size={10} /> {shuttle.passengers}/{shuttle.capacity}
                  </span>
                </div>
              </div>

              {/* Status badge */}
              <span style={{
                padding: '3px 8px', borderRadius: '99px',
                background: st.bg, color: st.color,
                fontSize: '0.62rem', fontWeight: 600, flexShrink: 0,
              }}>
                {st.label}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

/* ═══════════════════════════════════════
   PARKING WIDGET
   ═══════════════════════════════════════ */
const ParkingWidget = () => {
  return (
    <motion.div variants={fadeUp} className="glass-panel" style={{ padding: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <Car size={16} style={{ color: '#10b981' }} />
        <h4 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>Otopark Durumu</h4>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {parkingLots.map((lot) => {
          const pct = Math.round((lot.occupied / lot.total) * 100);
          const free = lot.total - lot.occupied;
          const barColor = pct > 85 ? '#ef4444' : pct > 65 ? '#f59e0b' : '#10b981';

          return (
            <div key={lot.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={12} style={{ color: 'var(--text-tertiary)' }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{lot.name}</span>
                </div>
                <span style={{
                  fontSize: '0.68rem', fontWeight: 600,
                  color: free < 10 ? '#ef4444' : 'var(--text-secondary)',
                }}>
                  {free} boş
                </span>
              </div>
              {/* Horizontal bar */}
              <div style={{
                height: '8px', borderRadius: '4px',
                background: 'var(--border-color)', overflow: 'hidden',
                position: 'relative',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                  style={{
                    height: '100%', borderRadius: '4px',
                    background: `linear-gradient(90deg, ${barColor}cc, ${barColor})`,
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3px', fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>
                <span>{lot.occupied} dolu</span>
                <span>{lot.total} toplam</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

/* ═══════════════════════════════════════
   MAIN FACILITY WIDGETS COMPONENT
   ═══════════════════════════════════════ */
const FacilityWidgets = () => {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      <LibraryWidget />
      <CafeteriaWidget />
      <ShuttleWidget />
      <ParkingWidget />
    </motion.div>
  );
};

export default FacilityWidgets;
