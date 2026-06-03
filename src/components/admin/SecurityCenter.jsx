import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, ShieldAlert, ShieldCheck, ShieldX,
  LogIn, LogOut, AlertTriangle, Key, Download,
  User, Globe, Monitor, MapPin, Clock, ChevronDown,
  ChevronUp, Filter, Eye, Flame, Bug, Radio
} from 'lucide-react';
import { securityEvents } from '../../lib/mockData';

// ═══════════════════════════════════════════
// Severity Config
// ═══════════════════════════════════════════
const severityConfig = {
  critical: {
    color: '#DC2626',
    bg: 'rgba(220, 38, 38, 0.08)',
    border: 'rgba(220, 38, 38, 0.25)',
    label: 'Kritik',
    icon: ShieldX,
  },
  warning: {
    color: '#D97706',
    bg: 'rgba(217, 119, 6, 0.08)',
    border: 'rgba(217, 119, 6, 0.25)',
    label: 'Uyarı',
    icon: ShieldAlert,
  },
  info: {
    color: '#2563EB',
    bg: 'rgba(37, 99, 235, 0.08)',
    border: 'rgba(37, 99, 235, 0.25)',
    label: 'Bilgi',
    icon: ShieldCheck,
  },
};

// ═══════════════════════════════════════════
// Event Type Icons
// ═══════════════════════════════════════════
const getEventIcon = (type) => {
  switch (type) {
    case 'login_success': return LogIn;
    case 'login_failed': return LogOut;
    case 'brute_force': return Flame;
    case 'permission_change': return Key;
    case 'data_export': return Download;
    case 'api_anomaly': return Bug;
    case 'firewall_block': return ShieldX;
    default: return AlertTriangle;
  }
};

const getEventLabel = (type) => {
  switch (type) {
    case 'login_success': return 'Başarılı Giriş';
    case 'login_failed': return 'Başarısız Giriş';
    case 'brute_force': return 'Brute Force';
    case 'permission_change': return 'Yetki Değişikliği';
    case 'data_export': return 'Veri Dışa Aktarımı';
    case 'api_anomaly': return 'API Anomalisi';
    case 'firewall_block': return 'Güvenlik Duvarı';
    default: return 'Bilinmeyen';
  }
};

// ═══════════════════════════════════════════
// Relative Time Formatter
// ═══════════════════════════════════════════
const formatRelativeTime = (timestamp) => {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return `${seconds} sn önce`;
  if (minutes < 60) return `${minutes} dk önce`;
  if (hours < 24) return `${hours} saat önce`;
  return `${days} gün önce`;
};

// ═══════════════════════════════════════════
// Filter Tabs
// ═══════════════════════════════════════════
const FILTER_TABS = [
  { key: 'all', label: 'Tümü', icon: Filter },
  { key: 'critical', label: 'Kritik', icon: ShieldX },
  { key: 'warning', label: 'Uyarı', icon: ShieldAlert },
  { key: 'info', label: 'Bilgi', icon: ShieldCheck },
];

// ═══════════════════════════════════════════
// Security Event Card
// ═══════════════════════════════════════════
const SecurityEventCard = ({ event, index }) => {
  const [expanded, setExpanded] = useState(false);
  const config = severityConfig[event.severity] || severityConfig.info;
  const EventIcon = getEventIcon(event.type);

  return (
    <motion.div
      style={{
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        borderLeft: `3px solid ${config.color}`,
        background: 'var(--bg-secondary)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'border-color var(--transition-normal), box-shadow var(--transition-normal)',
      }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{
        borderColor: config.color,
        boxShadow: `0 2px 12px ${config.color}15`,
      }}
      onClick={() => setExpanded(!expanded)}
      layout
    >
      {/* Main row */}
      <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
        {/* Type icon */}
        <div style={{
          width: 32, height: 32, borderRadius: 'var(--radius-sm)',
          background: config.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, marginTop: '2px',
        }}>
          <EventIcon size={15} style={{ color: config.color }} />
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Top line: event type + severity + time */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {getEventLabel(event.type)}
              </span>
              <span style={{
                padding: '1px 6px', borderRadius: 'var(--radius-full)',
                background: config.bg, color: config.color,
                fontSize: '0.56rem', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}>
                {config.label}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
              <Clock size={10} style={{ color: 'var(--text-tertiary)' }} />
              <span style={{ fontSize: '0.62rem', color: 'var(--text-tertiary)', fontVariantNumeric: 'tabular-nums' }}>
                {formatRelativeTime(event.timestamp)}
              </span>
              {expanded ? (
                <ChevronUp size={12} style={{ color: 'var(--text-tertiary)', marginLeft: '2px' }} />
              ) : (
                <ChevronDown size={12} style={{ color: 'var(--text-tertiary)', marginLeft: '2px' }} />
              )}
            </div>
          </div>

          {/* Info row */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '8px',
            fontSize: '0.65rem', color: 'var(--text-secondary)',
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <User size={10} style={{ color: 'var(--text-tertiary)' }} />
              {event.user}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <Globe size={10} style={{ color: 'var(--text-tertiary)' }} />
              {event.ip}
            </span>
          </div>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              padding: '0 14px 14px 56px',
              display: 'flex', flexDirection: 'column', gap: '8px',
            }}>
              {/* Detail grid */}
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr',
                gap: '6px', padding: '10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <MapPin size={11} style={{ color: 'var(--text-tertiary)' }} />
                  <div>
                    <div style={{ fontSize: '0.55rem', color: 'var(--text-tertiary)' }}>Konum</div>
                    <div style={{ fontSize: '0.68rem', fontWeight: 500, color: 'var(--text-primary)' }}>{event.location}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Monitor size={11} style={{ color: 'var(--text-tertiary)' }} />
                  <div>
                    <div style={{ fontSize: '0.55rem', color: 'var(--text-tertiary)' }}>Cihaz</div>
                    <div style={{ fontSize: '0.68rem', fontWeight: 500, color: 'var(--text-primary)' }}>{event.device}</div>
                  </div>
                </div>
              </div>

              {/* Details text */}
              <div style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                background: config.bg,
                borderLeft: `2px solid ${config.color}`,
                fontSize: '0.7rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
              }}>
                {event.details}
              </div>

              {/* Timestamp */}
              <div style={{
                fontSize: '0.58rem', color: 'var(--text-tertiary)',
                fontVariantNumeric: 'tabular-nums',
              }}>
                {new Date(event.timestamp).toLocaleString('tr-TR', {
                  year: 'numeric', month: 'long', day: 'numeric',
                  hour: '2-digit', minute: '2-digit', second: '2-digit',
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ═══════════════════════════════════════════
// SECURITY CENTER — Main Component
// ═══════════════════════════════════════════
const SecurityCenter = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredEvents = useMemo(() => {
    if (activeFilter === 'all') return securityEvents;
    return securityEvents.filter(e => e.severity === activeFilter);
  }, [activeFilter]);

  // Counts
  const counts = useMemo(() => ({
    all: securityEvents.length,
    critical: securityEvents.filter(e => e.severity === 'critical').length,
    warning: securityEvents.filter(e => e.severity === 'warning').length,
    info: securityEvents.filter(e => e.severity === 'info').length,
  }), []);

  return (
    <motion.div
      className="glass-panel"
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(37,99,235,0.1))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={18} className="animate-shield" style={{ color: 'var(--accent-secondary)' }} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.2 }}>
              Güvenlik Operasyon Merkezi
            </h3>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)' }}>
              SIEM · Gerçek Zamanlı İzleme
            </span>
          </div>
        </div>

        {/* Live stream indicator */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '5px 12px', borderRadius: 'var(--radius-full)',
          background: 'var(--color-success-bg)',
          border: '1px solid rgba(5, 150, 105, 0.15)',
        }}>
          <span className="status-dot online" style={{ width: 6, height: 6 }} />
          <span style={{
            fontSize: '0.65rem', fontWeight: 600, color: 'var(--color-success)',
          }}>
            Canlı İzleme
          </span>
          <Radio size={11} style={{ color: 'var(--color-success)', opacity: 0.7 }} />
        </div>
      </div>

      {/* Event Count Summary Bar */}
      <div style={{
        display: 'flex', gap: '8px',
        padding: '10px 12px',
        borderRadius: 'var(--radius-md)',
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border-color)',
      }}>
        {[
          { label: 'Toplam', count: counts.all, color: 'var(--text-primary)' },
          { label: 'Kritik', count: counts.critical, color: '#DC2626' },
          { label: 'Uyarı', count: counts.warning, color: '#D97706' },
          { label: 'Bilgi', count: counts.info, color: '#2563EB' },
        ].map((item, i) => (
          <div
            key={item.label}
            style={{
              flex: 1,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '4px 0',
              borderRight: i < 3 ? '1px solid var(--border-color)' : 'none',
            }}
          >
            <span style={{
              fontSize: '1.1rem', fontWeight: 700, color: item.color,
              lineHeight: 1, fontVariantNumeric: 'tabular-nums',
            }}>
              {item.count}
            </span>
            <span style={{ fontSize: '0.58rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex', gap: '4px',
        padding: '3px',
        borderRadius: 'var(--radius-md)',
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border-color)',
      }}>
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.key;
          const TabIcon = tab.icon;
          const tabColor = tab.key === 'critical' ? '#DC2626'
            : tab.key === 'warning' ? '#D97706'
            : tab.key === 'info' ? '#2563EB'
            : 'var(--text-primary)';

          return (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              style={{
                flex: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '5px',
                padding: '7px 10px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: isActive ? 'var(--bg-secondary)' : 'transparent',
                color: isActive ? tabColor : 'var(--text-tertiary)',
                fontSize: '0.7rem',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                fontFamily: 'inherit',
                boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <TabIcon size={12} />
              {tab.label}
              <span style={{
                padding: '0 5px',
                borderRadius: 'var(--radius-full)',
                background: isActive ? `${tabColor}15` : 'transparent',
                fontSize: '0.6rem', fontWeight: 700,
                color: isActive ? tabColor : 'var(--text-tertiary)',
              }}>
                {counts[tab.key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Event List */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: '6px',
        maxHeight: '500px', overflowY: 'auto',
        paddingRight: '4px',
      }}>
        <AnimatePresence mode="popLayout">
          {filteredEvents.map((event, index) => (
            <SecurityEventCard
              key={event.id}
              event={event}
              index={index}
            />
          ))}
        </AnimatePresence>

        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', padding: '40px 20px',
              color: 'var(--text-tertiary)',
            }}
          >
            <ShieldCheck size={32} style={{ marginBottom: '8px', opacity: 0.5 }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>Bu kategoride olay bulunamadı</span>
            <span style={{ fontSize: '0.68rem', marginTop: '4px' }}>Tüm olayları görmek için "Tümü" sekmesine tıklayın</span>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: '10px',
        borderTop: '1px solid var(--border-color)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          fontSize: '0.6rem', color: 'var(--text-tertiary)',
        }}>
          <Eye size={11} />
          <span>{filteredEvents.length} olay gösteriliyor</span>
        </div>
        <div className="security-badge encrypted" style={{ gap: '4px' }}>
          <Shield size={9} />
          <span>E2E Şifreli</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SecurityCenter;
