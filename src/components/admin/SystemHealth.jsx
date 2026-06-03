import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Server, Database, Wifi, Shield, Cloud, Cpu,
  HardDrive, Activity, ArrowUpRight, ArrowDownRight, Minus,
  CheckCircle2, AlertTriangle, XCircle, Zap
} from 'lucide-react';
import { systemServers } from '../../lib/mockData';
import { useRealtimeStore } from '../../lib/realtimeEngine';

// ═══════════════════════════════════════════
// CPU Ring (SVG Donut)
// ═══════════════════════════════════════════
const CpuRing = ({ value, size = 48, strokeWidth = 5, color }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(circumference - (value / 100) * circumference);
    }, 100);
    return () => clearTimeout(timer);
  }, [value, circumference]);

  const ringColor = color || (value > 80 ? '#DC2626' : value > 60 ? '#D97706' : '#059669');

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-color)"
          strokeWidth={strokeWidth}
        />
        {/* Value ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s ease',
          }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.65rem', fontWeight: 700, color: ringColor,
        fontVariantNumeric: 'tabular-nums',
      }}>
        {value}%
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// Memory Bar Component
// ═══════════════════════════════════════════
const MemoryBar = ({ value }) => {
  const barColor = value > 85 ? '#DC2626' : value > 70 ? '#D97706' : '#059669';

  return (
    <div style={{ flex: 1 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '3px',
      }}>
        <span style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>RAM</span>
        <span style={{ fontSize: '0.6rem', fontWeight: 600, color: barColor, fontVariantNumeric: 'tabular-nums' }}>
          {value}%
        </span>
      </div>
      <div style={{
        width: '100%', height: '4px', borderRadius: '2px',
        background: 'var(--bg-tertiary)', overflow: 'hidden',
      }}>
        <motion.div
          style={{
            height: '100%', borderRadius: '2px',
            background: barColor,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// Server Icon Mapping
// ═══════════════════════════════════════════
const getServerIcon = (type) => {
  switch (type) {
    case 'api': return Wifi;
    case 'database': return Database;
    case 'cache': return Zap;
    case 'auth': return Shield;
    case 'cdn': return Cloud;
    case 'ai': return Cpu;
    default: return Server;
  }
};

// ═══════════════════════════════════════════
// Status Config
// ═══════════════════════════════════════════
const statusConfig = {
  healthy: { label: 'Sağlıklı', color: '#059669', bg: 'var(--color-success-bg)', icon: CheckCircle2 },
  warning: { label: 'Uyarı', color: '#D97706', bg: 'var(--color-warning-bg)', icon: AlertTriangle },
  critical: { label: 'Kritik', color: '#DC2626', bg: 'var(--color-danger-bg)', icon: XCircle },
};

// ═══════════════════════════════════════════
// Server Card Component
// ═══════════════════════════════════════════
const ServerCard = ({ server, liveData, index }) => {
  const Icon = getServerIcon(server.type);
  const cpu = liveData?.cpu ?? server.cpu;
  const memory = liveData?.memory ?? server.memory;
  const requests = liveData?.requests ?? server.requests;
  const status = liveData?.status ?? server.status;
  const config = statusConfig[status] || statusConfig.healthy;

  return (
    <motion.div
      style={{
        padding: '12px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        background: 'var(--bg-tertiary)',
        transition: 'all var(--transition-normal)',
      }}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{
        borderColor: config.color,
        boxShadow: `0 0 0 1px ${config.color}20`,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 28, height: 28, borderRadius: 'var(--radius-sm)',
            background: `${config.color}12`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon size={14} style={{ color: config.color }} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.2 }}>
              {server.name}
            </div>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>
              {server.region}
            </div>
          </div>
        </div>

        {/* Status badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '2px 7px', borderRadius: 'var(--radius-full)',
          background: config.bg,
          fontSize: '0.58rem', fontWeight: 600, color: config.color,
        }}>
          {/* Pulse dot for healthy */}
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: config.color,
            display: 'inline-block',
            animation: status === 'healthy' ? 'statusPulse 2s ease-in-out infinite' : 'none',
            boxShadow: status === 'healthy' ? `0 0 6px ${config.color}60` : 'none',
          }} />
          {config.label}
        </div>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <CpuRing value={cpu} size={42} strokeWidth={4} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <MemoryBar value={memory} />

          {/* Requests */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{ fontSize: '0.58rem', color: 'var(--text-tertiary)' }}>İstek</span>
            <span style={{
              fontSize: '0.62rem', fontWeight: 600, color: 'var(--accent-primary)',
              fontVariantNumeric: 'tabular-nums',
            }}>
              {requests.toLocaleString('tr-TR')}
            </span>
          </div>
        </div>
      </div>

      {/* Uptime footer */}
      <div style={{
        marginTop: '8px', paddingTop: '6px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: '0.56rem', color: 'var(--text-tertiary)' }}>Çalışma Süresi</span>
        <span style={{ fontSize: '0.58rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {server.uptime}
        </span>
      </div>
    </motion.div>
  );
};

// ═══════════════════════════════════════════
// SYSTEM HEALTH — Main Component
// ═══════════════════════════════════════════
const SystemHealth = () => {
  const servers = useRealtimeStore((state) => state.servers);

  // Calculate overall system health
  const serverIds = Object.keys(servers);
  const healthyCount = serverIds.filter(id => servers[id]?.status === 'healthy').length;
  const warningCount = serverIds.filter(id => servers[id]?.status === 'warning').length;
  const criticalCount = serverIds.filter(id => servers[id]?.status === 'critical').length;
  const overallHealth = Math.round((healthyCount / serverIds.length) * 100);

  const avgCpu = Math.round(serverIds.reduce((acc, id) => acc + (servers[id]?.cpu || 0), 0) / serverIds.length);
  const avgMemory = Math.round(serverIds.reduce((acc, id) => acc + (servers[id]?.memory || 0), 0) / serverIds.length);

  return (
    <motion.div
      className="glass-panel"
      style={{
        padding: '20px',
        maxWidth: '350px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(5,150,105,0.12), rgba(5,150,105,0.05))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Server size={16} style={{ color: 'var(--color-success)' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.2 }}>Sistem Sağlığı</h3>
              <span style={{ fontSize: '0.62rem', color: 'var(--text-tertiary)' }}>
                {systemServers.length} sunucu izleniyor
              </span>
            </div>
          </div>

          {/* Live indicator */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            padding: '3px 8px', borderRadius: 'var(--radius-full)',
            background: 'var(--color-success-bg)',
            fontSize: '0.58rem', fontWeight: 600, color: 'var(--color-success)',
          }}>
            <span className="status-dot online" style={{ width: 5, height: 5 }} />
            Canlı
          </div>
        </div>

        {/* Overall Health Ring */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '16px',
          padding: '12px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border-color)',
        }}>
          <CpuRing
            value={overallHealth}
            size={56}
            strokeWidth={5}
            color={overallHealth > 80 ? '#059669' : overallHealth > 60 ? '#D97706' : '#DC2626'}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginBottom: '6px' }}>Genel Durum</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '0.6rem', fontWeight: 600,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#059669', display: 'inline-block' }} />
                <span style={{ color: 'var(--text-secondary)' }}>{healthyCount} Sağlıklı</span>
              </div>
              {warningCount > 0 && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  fontSize: '0.6rem', fontWeight: 600,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D97706', display: 'inline-block' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{warningCount} Uyarı</span>
                </div>
              )}
              {criticalCount > 0 && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  fontSize: '0.6rem', fontWeight: 600,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#DC2626', display: 'inline-block' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{criticalCount} Kritik</span>
                </div>
              )}
            </div>

            {/* Avg metrics */}
            <div style={{
              display: 'flex', gap: '12px', marginTop: '8px',
              paddingTop: '6px', borderTop: '1px solid var(--border-color)',
            }}>
              <div style={{ fontSize: '0.58rem', color: 'var(--text-tertiary)' }}>
                Ort. CPU: <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{avgCpu}%</span>
              </div>
              <div style={{ fontSize: '0.58rem', color: 'var(--text-tertiary)' }}>
                Ort. RAM: <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{avgMemory}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Server Cards */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: '8px',
        maxHeight: '420px', overflowY: 'auto',
        paddingRight: '4px',
      }}>
        {systemServers.map((server, index) => (
          <ServerCard
            key={server.id}
            server={server}
            liveData={servers[server.id]}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default SystemHealth;
