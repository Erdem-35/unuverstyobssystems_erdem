import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Map, Building2, BookOpen, Car, Bus } from 'lucide-react';
import CampusMap from '../../components/campus/CampusMap';
import FacilityWidgets from '../../components/campus/FacilityWidgets';
import { campusBuildings, campusShuttles, parkingLots } from '../../lib/mockData';
import './Dashboard.css';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } } };

const CampusDashboard = () => {
  const stats = useMemo(() => {
    const avgOccupancy = Math.round(campusBuildings.reduce((s, b) => s + b.occupancy, 0) / campusBuildings.length);
    const library = campusBuildings.find(b => b.type === 'library');
    const totalParkingFree = parkingLots.reduce((s, p) => s + (p.total - p.occupied), 0);
    const totalParking = parkingLots.reduce((s, p) => s + p.total, 0);
    const activeShuttles = campusShuttles.filter(s => s.status === 'active').length;

    return [
      {
        icon: Building2,
        label: 'Bina Doluluk Ortalaması',
        value: `%${avgOccupancy}`,
        color: avgOccupancy > 75 ? 'var(--color-warning)' : 'var(--color-success)',
        bg: avgOccupancy > 75 ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
      },
      {
        icon: BookOpen,
        label: 'Kütüphane Boş Koltuk',
        value: library?.availableSeats ?? 0,
        color: 'var(--accent-primary)',
        bg: 'rgba(59,130,246,0.1)',
        suffix: ` / ${library?.totalSeats ?? 0}`,
      },
      {
        icon: Car,
        label: 'Otopark Durumu',
        value: totalParkingFree,
        color: totalParkingFree < 30 ? 'var(--color-danger)' : 'var(--color-success)',
        bg: totalParkingFree < 30 ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
        suffix: ` boş / ${totalParking}`,
      },
      {
        icon: Bus,
        label: 'Aktif Servis',
        value: activeShuttles,
        color: '#8b5cf6',
        bg: 'rgba(139,92,246,0.1)',
        suffix: ` / ${campusShuttles.length}`,
      },
    ];
  }, []);

  return (
    <div className="dashboard-grid">
      {/* ─── Header ─── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex', alignItems: 'center', gap: '14px',
          marginBottom: '4px',
        }}
      >
        <div style={{
          width: '48px', height: '48px', borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(59,130,246,0.35)',
        }}>
          <Map size={24} color="#fff" />
        </div>
        <div>
          <h1 style={{
            fontSize: '1.55rem', fontWeight: 700,
            background: 'linear-gradient(135deg, var(--text-primary), var(--accent-primary))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            lineHeight: 1.2,
          }}>
            Akıllı Kampüs Ekosistemi
          </h1>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
            IoT &amp; Gerçek Zamanlı İzleme
          </p>
        </div>
      </motion.div>

      {/* ─── Quick Stats Row ─── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}
      >
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={i}
              variants={fadeUp}
              className="glass-panel"
              style={{
                padding: '20px', display: 'flex', alignItems: 'center', gap: '14px',
                cursor: 'default', transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              whileHover={{ y: -3, boxShadow: 'var(--shadow-md)' }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={22} style={{ color: s.color }} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                  {s.value}
                  {s.suffix && (
                    <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-tertiary)', marginLeft: '4px' }}>
                      {s.suffix}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px', whiteSpace: 'nowrap' }}>
                  {s.label}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ─── Main Content: Map + Widgets ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '20px' }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <CampusMap />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <FacilityWidgets />
        </motion.div>
      </div>
    </div>
  );
};

export default CampusDashboard;
