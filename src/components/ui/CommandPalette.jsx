import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, BookOpen, GraduationCap, Layers, Map, Shield, FileText, Sun, Sparkles, LogOut, ArrowRight, Command, CornerDownLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRealtimeStore } from '../../lib/realtimeEngine';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { commandPaletteItems } from '../../lib/mockData';
import './CommandPalette.css';

const iconMap = { layout: LayoutDashboard, book: BookOpen, graduation: GraduationCap, layers: Layers, map: Map, shield: Shield, file: FileText, sun: Sun, sparkles: Sparkles, logout: LogOut };

export default function CommandPalette() {
  const { cmdOpen, setCmdOpen, setAiOpen } = useRealtimeStore();
  const { toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCmdOpen(true); }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setCmdOpen]);

  useEffect(() => {
    if (cmdOpen) { setQuery(''); setSelectedIdx(0); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [cmdOpen]);

  const filtered = useMemo(() => {
    if (!query.trim()) return commandPaletteItems.slice(0, 12);
    const q = query.toLowerCase();
    return commandPaletteItems.filter(item =>
      item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query]);

  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [filtered]);

  const flatItems = useMemo(() => filtered, [filtered]);

  useEffect(() => { setSelectedIdx(0); }, [query]);

  const executeItem = (item) => {
    setCmdOpen(false);
    if (item.path) navigate(item.path);
    else if (item.action === 'toggle_theme') toggleTheme();
    else if (item.action === 'open_ai') setAiOpen(true);
    else if (item.action === 'logout') { logout(); navigate('/'); }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIdx(i => Math.min(i + 1, flatItems.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIdx(i => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && flatItems[selectedIdx]) { executeItem(flatItems[selectedIdx]); }
  };

  useEffect(() => {
    const el = listRef.current?.children[selectedIdx];
    el?.scrollIntoView({ block: 'nearest' });
  }, [selectedIdx]);

  return (
    <AnimatePresence>
      {cmdOpen && (
        <>
          <motion.div className="cmd-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCmdOpen(false)} />
          <motion.div className="cmd-container" initial={{ opacity: 0, scale: 0.95, y: -20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ duration: 0.15 }}>
            <div className="cmd-search-row">
              <Search size={18} className="cmd-search-icon" />
              <input ref={inputRef} type="text" className="cmd-input" placeholder="Sayfa, ders veya işlem ara..." value={query} onChange={e => setQuery(e.target.value)} onKeyDown={handleKeyDown} />
              <kbd className="cmd-kbd">ESC</kbd>
            </div>

            <div className="cmd-results" ref={listRef}>
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <div className="cmd-category">{category}</div>
                  {items.map((item) => {
                    const idx = flatItems.indexOf(item);
                    const Icon = iconMap[item.icon] || ArrowRight;
                    return (
                      <div key={item.id} className={`cmd-item ${idx === selectedIdx ? 'selected' : ''}`} onClick={() => executeItem(item)} onMouseEnter={() => setSelectedIdx(idx)}>
                        <div className="cmd-item-icon"><Icon size={16} /></div>
                        <div className="cmd-item-text">
                          <span className="cmd-item-title">{item.title}</span>
                          <span className="cmd-item-subtitle">{item.subtitle}</span>
                        </div>
                        {idx === selectedIdx && <CornerDownLeft size={14} className="cmd-enter-icon" />}
                      </div>
                    );
                  })}
                </div>
              ))}
              {flatItems.length === 0 && (
                <div className="cmd-empty">
                  <Search size={24} style={{ opacity: 0.3, marginBottom: 8 }} />
                  <span>Sonuç bulunamadı</span>
                </div>
              )}
            </div>

            <div className="cmd-footer">
              <div className="cmd-hint"><kbd>↑↓</kbd> gezin</div>
              <div className="cmd-hint"><kbd>↵</kbd> seç</div>
              <div className="cmd-hint"><kbd>ESC</kbd> kapat</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
