import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Activity, Globe, ShieldAlert, TrendingUp, TrendingDown,
  Minus, Clock, Shield, Zap, Server
} from 'lucide-react';
import { useRealtimeStore } from '../../lib/realtimeEngine';
import { adminProfile, UNIVERSITY } from '../../lib/mockData';
import SystemHealth from '../../components/admin/SystemHealth';
import SecurityCenter from '../../components/admin/SecurityCenter';
import './Dashboard.css';

// ═══════════════════════════════════════════
// Animated Counter Hook
// ═══════════════════════════════════════════
const useAnimatedCounter = (target, duration = 1200) => {
  const [count, setCount] = useState(0);
  const prevTarget = useRef(target);

  useEffect(() => {
    const start = prevTarget.current !== target ? count : 0;
    prevTarget.current = target;
    const diff = target - start;
    if (diff === 0) return;

    const startTime = performance.now();
    let raf;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(start + diff * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return count;
};

// ═══════════════════════════════════════════
// Mini Sparkline SVG Component
// ═══════════════════════════════════════════
const MiniSparkline = ({ data, color, width = 80, height = 28 }) => {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);

  const points = data.map((val, i) => {
    const x = i * stepX;
    const y = height - ((val - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} style={{ overflow: 'visible', flexShrink: 0 }}>
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={areaPoints}
        fill={`url(#spark-${color.replace('#', '')})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// ═══════════════════════════════════════════
// Stat Card Component
// ═══════════════════════════════════════════
const StatCard = ({ icon: Icon, label, value, suffix, trend, trendValue, color, sparkData, delay }) => {
  const animatedValue = useAnimatedCounter(value);

  const trendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const TrendIcon = trendIcon;
  const trendColor = trend === 'up' ? 'var(--color-success)' : trend === 'down' ? 'var(--color-danger)' : 'var(--text-tertiary)';
  const trendBg = trend === 'up' ? 'var(--color-success-bg)' : trend === 'down' ? 'var(--color-danger-bg)' : 'var(--bg-tertiary)';

  return (
    <motion.div
      className="glass-panel"
      style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -2, boxShadow: 'var(--shadow-lg)' }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: `${color}10`, filter: 'blur(20px)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 'var(--radius-md)',
          background: `${color}12`, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={20} style={{ color }} />
        </div>

        {/* Trend badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '3px 8px', borderRadius: 'var(--radius-full)',
          background: trendBg, fontSize: '0.68rem', fontWeight: 600,
          color: trendColor,
        }}>
          <TrendIcon size={11} />
          {trendValue}
        </div>
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)', fontWeight: 500, marginBottom: '4px' }}>
        {label}
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span style={{
            fontSize: '1.65rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '-0.03em', lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
          }}>
            {animatedValue.toLocaleString('tr-TR')}
          </span>
          {suffix && (
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-tertiary)' }}>
              {suffix}
            </span>
          )}
        </div>

        <MiniSparkline data={sparkData} color={color} />
      </div>
    </motion.div>
  );
};

// ═══════════════════════════════════════════
// ADMIN DASHBOARD
// ═══════════════════════════════════════════
const AdminDashboard = () => {
  const { activeUsers, apiCallsToday, threatsBlocked, systemLoad, startEngine } = useRealtimeStore();
  const [liveTime, setLiveTime] = useState(new Date());
  const [sparkHistory, setSparkHistory] = useState({
    users: [3200, 3300, 3380, 3420, 3450, 3410, 3421],
    health: [88, 89, 91, 90, 92, 91, 100 - systemLoad],
    api: [780000, 800000, 815000, 825000, 835000, 842000, 847293],
    threats: [120, 125, 130, 133, 138, 142, 147],
  });

  // Start realtime engine
  useEffect(() => {
    startEngine();
  }, [startEngine]);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setLiveTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Update spark history on data changes
  useEffect(() => {
    setSparkHistory(prev => ({
      users: [...prev.users.slice(-6), activeUsers],
      health: [...prev.health.slice(-6), 100 - systemLoad],
      api: [...prev.api.slice(-6), apiCallsToday],
      threats: [...prev.threats.slice(-6), threatsBlocked],
    }));
  }, [activeUsers, apiCallsToday, threatsBlocked, systemLoad]);

  const systemHealthPercent = Math.max(0, Math.min(100, 100 - systemLoad));

  const formattedTime = liveTime.toLocaleTimeString('tr-TR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });

  const formattedDate = liveTime.toLocaleDateString('tr-TR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const statCards = [
    {
      icon: Users,
      label: 'Aktif Kullanıcı',
      value: activeUsers,
      trend: 'up',
      trendValue: '+3.2%',
      color: '#2563EB',
      sparkData: sparkHistory.users,
    },
    {
      icon: Activity,
      label: 'Sistem Sağlığı',
      value: systemHealthPercent,
      suffix: '%',
      trend: systemHealthPercent > 80 ? 'up' : systemHealthPercent > 60 ? 'stable' : 'down',
      trendValue: systemHealthPercent > 80 ? 'İyi' : systemHealthPercent > 60 ? 'Orta' : 'Düşük',
      color: '#059669',
      sparkData: sparkHistory.health,
    },
    {
      icon: Globe,
      label: 'API İstekleri',
      value: apiCallsToday,
      trend: 'up',
      trendValue: '+12.5%',
      color: '#7C3AED',
      sparkData: sparkHistory.api,
    },
    {
      icon: ShieldAlert,
      label: 'Engellenen Tehdit',
      value: threatsBlocked,
      trend: threatsBlocked > 140 ? 'up' : 'stable',
      trendValue: threatsBlocked > 140 ? '+4' : '0',
      color: '#DC2626',
      sparkData: sparkHistory.threats,
    },
  ];

  return (
    <div className="dashboard-grid">
      {/* ═══ Welcome Banner ═══ */}
      <motion.div
        className="glass-panel"
        style={{
          padding: '24px 28px',
          background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Decorative elements */}
        <div style={{
          position: 'absolute', top: -30, right: -30,
          width: 120, height: 120, borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(37,99,235,0.08), rgba(124,58,237,0.06))',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -20, right: 60,
          width: 80, height: 80, borderRadius: '50%',
          background: 'rgba(5,150,105,0.05)',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: '0.85rem', fontWeight: 700,
              }}>
                {adminProfile.avatar}
              </div>
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.2 }}>
                  Hoş geldiniz, <span className="text-gradient">{adminProfile.name}</span>
                </h2>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-tertiary)' }}>
                  {adminProfile.title} · {UNIVERSITY.shortName} Kontrol Merkezi
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Security badge */}
            <div className="security-badge encrypted" style={{ gap: '5px' }}>
              <Shield size={10} />
              <span>AES-256</span>
            </div>

            {/* Live timestamp */}
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'flex-end',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)',
                fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em',
              }}>
                <Clock size={14} style={{ color: 'var(--accent-primary)' }} />
                {formattedTime}
              </div>
              <span style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>
                {formattedDate}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ═══ Stat Cards Row ═══ */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
      }}>
        {statCards.map((card, i) => (
          <StatCard key={card.label} {...card} delay={i + 1} />
        ))}
      </div>

      {/* ═══ Main Content: Security Center + System Health ═══ */}
      <div className="widget-row-2-1">
        <SecurityCenter />
        <SystemHealth />
      </div>
    </div>
  );
};

export default AdminDashboard;
