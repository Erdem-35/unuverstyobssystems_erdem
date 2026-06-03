import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, Users, DoorOpen, Activity } from 'lucide-react';
import { campusBuildings } from '../../lib/mockData';

/* ─── Building layout definitions ─── */
const buildingShapes = [
  // eng — Mühendislik Fakültesi (large, top-center-left)
  { id: 'eng', x: 220, y: 70, w: 130, h: 65, type: 'rect' },
  // sci — Fen Edebiyat Fakültesi (top-right)
  { id: 'sci', x: 420, y: 55, w: 110, h: 55, type: 'rect' },
  // admin — Rektörlük Binası (far top-right)
  { id: 'admin', x: 590, y: 40, w: 100, h: 70, type: 'rect' },
  // lib — Merkez Kütüphane (center)
  { id: 'lib', x: 310, y: 210, w: 100, h: 60, type: 'rect' },
  // caf — Merkez Yemekhane (center-left)
  { id: 'caf', x: 140, y: 230, w: 90, h: 50, type: 'rect' },
  // tech — Teknoloji Merkezi (right of center)
  { id: 'tech', x: 500, y: 190, w: 95, h: 55, type: 'rect' },
  // sport — Spor Merkezi (bottom-left)
  { id: 'sport', x: 80, y: 370, w: 120, h: 60, type: 'rect' },
  // dorm — Öğrenci Yurdu (bottom-right)
  { id: 'dorm', x: 530, y: 350, w: 85, h: 90, type: 'rect' },
];

function getOccupancyColor(occ) {
  if (occ < 50) return { fill: '#10b981', stroke: '#059669', label: 'Düşük' };
  if (occ <= 80) return { fill: '#f59e0b', stroke: '#d97706', label: 'Orta' };
  return { fill: '#ef4444', stroke: '#dc2626', label: 'Yüksek' };
}

const statusLabels = { open: 'Açık', closed: 'Kapalı', maintenance: 'Bakımda' };

const CampusMap = () => {
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [hoveredBuilding, setHoveredBuilding] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const buildingData = useMemo(() => {
    const map = {};
    campusBuildings.forEach(b => { map[b.id] = b; });
    return map;
  }, []);

  const handleMouseMove = (e, id) => {
    const svg = e.currentTarget.closest('svg');
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    setTooltipPos({ x: e.clientX - rect.left + 12, y: e.clientY - rect.top - 10 });
    setHoveredBuilding(id);
  };

  const hovered = hoveredBuilding ? buildingData[hoveredBuilding] : null;
  const selected = selectedBuilding ? buildingData[selectedBuilding] : null;

  return (
    <div className="glass-panel" style={{ padding: '20px', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} style={{ color: 'var(--accent-primary)' }} />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Kampüs Haritası</h3>
        </div>
        <span style={{ fontSize: '0.68rem', color: 'var(--text-tertiary)' }}>
          {campusBuildings.length} bina · Canlı
          <span style={{
            display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%',
            background: '#10b981', marginLeft: '6px', verticalAlign: 'middle',
            boxShadow: '0 0 6px #10b981',
          }} />
        </span>
      </div>

      {/* SVG Map */}
      <div style={{
        position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden',
        background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
      }}>
        <svg viewBox="0 0 800 500" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            {/* Grid pattern */}
            <pattern id="campusGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--border-color)" strokeWidth="0.3" opacity="0.5" />
            </pattern>
            {/* Pulse animation */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Background grid */}
          <rect width="800" height="500" fill="url(#campusGrid)" />

          {/* Campus paths / walkways */}
          <g stroke="var(--text-tertiary)" strokeWidth="2" opacity="0.2" fill="none" strokeDasharray="6 3">
            {/* Main horizontal walkway */}
            <path d="M 60,180 Q 200,175 320,185 Q 450,190 700,180" />
            {/* Vertical connector left */}
            <path d="M 190,100 L 190,280 Q 190,370 150,400" />
            {/* Vertical connector center */}
            <path d="M 360,90 L 360,270" />
            {/* Vertical connector right */}
            <path d="M 540,110 L 540,350" />
            {/* Diagonal path to dorm */}
            <path d="M 400,270 Q 480,320 540,350" />
            {/* Path to sport */}
            <path d="M 190,280 Q 160,340 140,370" />
          </g>

          {/* Green areas */}
          <g opacity="0.15">
            <ellipse cx="320" cy="160" rx="55" ry="30" fill="#10b981" />
            <ellipse cx="450" cy="300" rx="40" ry="25" fill="#10b981" />
            <ellipse cx="200" cy="330" rx="35" ry="20" fill="#10b981" />
          </g>

          {/* ─── Buildings ─── */}
          {buildingShapes.map(shape => {
            const data = buildingData[shape.id];
            if (!data) return null;
            const occ = getOccupancyColor(data.occupancy);
            const isSelected = selectedBuilding === shape.id;
            const isHovered = hoveredBuilding === shape.id;

            return (
              <g
                key={shape.id}
                style={{ cursor: 'pointer' }}
                onMouseMove={(e) => handleMouseMove(e, shape.id)}
                onMouseLeave={() => setHoveredBuilding(null)}
                onClick={() => setSelectedBuilding(isSelected ? null : shape.id)}
              >
                {/* Shadow */}
                <rect
                  x={shape.x + 3} y={shape.y + 3}
                  width={shape.w} height={shape.h}
                  rx="6" fill="rgba(0,0,0,0.12)"
                />
                {/* Building body */}
                <rect
                  x={shape.x} y={shape.y}
                  width={shape.w} height={shape.h}
                  rx="6"
                  fill={occ.fill}
                  fillOpacity={isSelected ? 0.9 : isHovered ? 0.75 : 0.55}
                  stroke={isSelected ? '#fff' : occ.stroke}
                  strokeWidth={isSelected ? 2.5 : isHovered ? 2 : 1.2}
                  style={{ transition: 'fill-opacity 0.2s, stroke-width 0.2s' }}
                />
                {/* Building code label */}
                <text
                  x={shape.x + shape.w / 2}
                  y={shape.y + shape.h / 2 - 4}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="16"
                  fontWeight="700"
                  style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}
                >
                  {data.code}
                </text>
                {/* Building name (small) */}
                <text
                  x={shape.x + shape.w / 2}
                  y={shape.y + shape.h / 2 + 12}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.85)"
                  fontSize="8"
                  fontWeight="500"
                  style={{ pointerEvents: 'none' }}
                >
                  {data.name.length > 18 ? data.name.slice(0, 18) + '…' : data.name}
                </text>

                {/* Pulse dot on high-occupancy buildings */}
                {data.occupancy > 80 && (
                  <>
                    <circle
                      cx={shape.x + shape.w - 8}
                      cy={shape.y + 8}
                      r="4"
                      fill="#ef4444"
                      filter="url(#glow)"
                    >
                      <animate attributeName="r" values="3;6;3" dur="1.8s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="1;0.4;1" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                    <circle
                      cx={shape.x + shape.w - 8}
                      cy={shape.y + 8}
                      r="2.5"
                      fill="#fff"
                    />
                  </>
                )}
              </g>
            );
          })}

          {/* Compass rose */}
          <g transform="translate(740, 460)" opacity="0.4">
            <text textAnchor="middle" y="-12" fill="var(--text-secondary)" fontSize="10" fontWeight="600">K</text>
            <polygon points="0,-8 3,2 -3,2" fill="var(--text-secondary)" />
          </g>
        </svg>

        {/* Hover Tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.12 }}
              style={{
                position: 'absolute',
                left: tooltipPos.x,
                top: tooltipPos.y,
                transform: 'translateY(-100%)',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 14px',
                boxShadow: 'var(--shadow-md)',
                pointerEvents: 'none',
                zIndex: 20,
                minWidth: '160px',
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                {hovered.name}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                <span>Doluluk: <strong style={{ color: getOccupancyColor(hovered.occupancy).fill }}>%{hovered.occupancy}</strong></span>
                <span>Kat Sayısı: {hovered.floors}</span>
                <span>Durum: {statusLabels[hovered.status] || hovered.status}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '20px', marginTop: '12px',
        padding: '8px 12px', borderRadius: 'var(--radius-md)', background: 'var(--bg-tertiary)',
        fontSize: '0.7rem', color: 'var(--text-secondary)',
      }}>
        {[
          { color: '#10b981', label: '< %50 Düşük' },
          { color: '#f59e0b', label: '%50–80 Orta' },
          { color: '#ef4444', label: '> %80 Yüksek' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              width: '10px', height: '10px', borderRadius: '3px',
              background: item.color, display: 'inline-block',
            }} />
            {item.label}
          </div>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{
            width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444',
            boxShadow: '0 0 6px #ef4444', display: 'inline-block',
          }} />
          Nabız: Kritik doluluk
        </div>
      </div>

      {/* Detail Panel (on selection) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 14 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              padding: '18px', borderRadius: 'var(--radius-md)',
              background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: 'var(--radius-md)',
                    background: getOccupancyColor(selected.occupancy).fill,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontWeight: 700, fontSize: '0.9rem',
                  }}>
                    {selected.code}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{selected.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>Bina Kodu: {selected.code}</div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedBuilding(null)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--text-tertiary)', padding: '4px',
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                {[
                  { icon: Users, label: 'Doluluk', value: `%${selected.occupancy}`, color: getOccupancyColor(selected.occupancy).fill },
                  { icon: Layers, label: 'Kat Sayısı', value: selected.floors, color: 'var(--accent-primary)' },
                  { icon: DoorOpen, label: 'Oda Sayısı', value: selected.rooms, color: '#8b5cf6' },
                  { icon: Activity, label: 'Durum', value: statusLabels[selected.status] || selected.status, color: '#10b981' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} style={{
                      padding: '12px', borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-secondary)', textAlign: 'center',
                    }}>
                      <Icon size={16} style={{ color: item.color, marginBottom: '6px' }} />
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.value}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>{item.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Extra info for library */}
              {selected.type === 'library' && selected.totalSeats && (
                <div style={{
                  marginTop: '12px', padding: '10px 14px', borderRadius: 'var(--radius-md)',
                  background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)',
                  fontSize: '0.75rem', color: 'var(--accent-primary)',
                }}>
                  📚 Boş koltuk: <strong>{selected.availableSeats}</strong> / {selected.totalSeats}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CampusMap;
