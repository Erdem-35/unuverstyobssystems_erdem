import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BookOpen, GraduationCap, Calendar, FileText, Layers,
  LogOut, Bell, Search, Users, Sun, Moon, Shield, ShieldCheck, Map, Server,
  ChevronRight, X, Check, Lock, User, Settings, Sparkles, Command, Activity,
  Globe, Cpu, TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useRealtimeStore } from '../lib/realtimeEngine';
import { notifications } from '../lib/mockData';
import CommandPalette from '../components/ui/CommandPalette';
import ToastSystem from '../components/ui/ToastSystem';
import AiAssistantWidget from '../components/ai/AiAssistantWidget';
import './DashboardLayout.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { activeUsers, startEngine, toggleAi } = useRealtimeStore();

  useEffect(() => { startEngine(); }, [startEngine]);

  const handleLogout = (e) => { e.preventDefault(); logout(); navigate('/'); };

  const studentNav = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Genel Bakış', end: true },
    { to: '/dashboard/courses', icon: BookOpen, label: 'Derslerim' },
    { to: '/dashboard/grades', icon: GraduationCap, label: 'Notlar & Transkript' },
    { to: '/dashboard/lms', icon: Layers, label: 'Öğrenme Platformu' },
    { to: '/dashboard/calendar', icon: Calendar, label: 'Akademik Takvim' },
    { to: '/dashboard/documents', icon: FileText, label: 'Belge Merkezi' },
    { to: '/dashboard/campus', icon: Map, label: 'Akıllı Kampüs' },
  ];

  const academicianNav = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Genel Bakış', end: true },
    { to: '/dashboard/courses', icon: Users, label: 'Derslerim & Öğrenciler' },
    { to: '/dashboard/campus', icon: Map, label: 'Akıllı Kampüs' },
  ];

  const adminNav = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Genel Bakış', end: true },
    { to: '/dashboard/admin', icon: Server, label: 'Kontrol Merkezi' },
    { to: '/dashboard/campus', icon: Map, label: 'Akıllı Kampüs' },
    { to: '/dashboard/courses', icon: BookOpen, label: 'Dersler' },
  ];

  const navItems = user?.role === 'ADMIN' ? adminNav : user?.role === 'ACADEMICIAN' ? academicianNav : studentNav;

  return (
    <aside className="sidebar glass-panel" aria-label="Ana Navigasyon">
      <div className="sidebar-logo">
        <div className="logo-mark">
          <ShieldCheck size={18} />
        </div>
        <div>
          <h2 className="text-gradient" style={{ fontSize: '1rem', lineHeight: 1 }}>OBS Cloud</h2>
          <span style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>Enterprise v5.0</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* AI Button */}
      {user?.role !== 'ADMIN' && (
        <button className="nav-item ai-nav-btn" onClick={() => toggleAi()} style={{ margin: '4px 0', border: 'none', cursor: 'pointer', fontFamily: 'inherit', width: '100%', textAlign: 'left' }}>
          <Sparkles size={18} />
          <span>AI Asistan</span>
          <span className="ai-badge-pulse" />
        </button>
      )}

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <div className="status-dot-live" />
          <span>{activeUsers.toLocaleString()} aktif kullanıcı</span>
        </div>
        <a href="#" onClick={handleLogout} className="nav-item logout-item">
          <LogOut size={18} />
          <span>Çıkış Yap</span>
        </a>
      </div>
    </aside>
  );
};

const Topbar = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { setCmdOpen } = useRealtimeStore();
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifTab, setNotifTab] = useState('academic');
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (!user) return null;

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const breadcrumbLabels = {
    dashboard: 'Panel', courses: 'Dersler', grades: 'Notlar', calendar: 'Takvim',
    documents: 'Belgeler', lms: 'Öğrenme', campus: 'Kampüs', admin: 'Yönetim',
  };

  const academicNotifs = notifications.filter(n => n.type === 'academic');
  const adminNotifs = notifications.filter(n => n.type === 'administrative');
  const securityNotifs = notifications.filter(n => n.type === 'security');
  const unreadCount = notifications.filter(n => !n.read).length;
  const activeNotifs = notifTab === 'academic' ? academicNotifs : notifTab === 'security' ? securityNotifs : adminNotifs;

  return (
    <header className="topbar glass-panel" role="banner">
      <div className="topbar-left">
        <nav className="breadcrumbs" aria-label="Navigasyon Yolu">
          {pathSegments.map((seg, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight size={12} className="breadcrumb-sep" />}
              <span className={i === pathSegments.length - 1 ? 'breadcrumb-active' : 'breadcrumb-item'}>
                {breadcrumbLabels[seg] || seg}
              </span>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="topbar-actions">
        {/* CMD+K Search Trigger */}
        <button className="search-bar" onClick={() => setCmdOpen(true)} style={{ cursor: 'pointer' }}>
          <Search size={15} />
          <span style={{ flex: 1, textAlign: 'left', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Ara...</span>
          <kbd className="search-kbd"><Command size={10} />K</kbd>
        </button>

        {/* Theme Toggle */}
        <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Aydınlık moda geç' : 'Karanlık moda geç'}>
          <AnimatePresence mode="wait">
            <motion.div key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} style={{ display: 'flex' }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Notifications */}
        <div className="notification-wrapper" ref={notifRef}>
          <button className="icon-btn" onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }} aria-label="Bildirimler">
            <Bell size={18} />
            {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div className="notif-dropdown glass-panel" initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }} transition={{ duration: 0.15 }}>
                <div className="notif-header"><h4>Bildirimler</h4><button className="mark-read-btn">Tümünü Okundu</button></div>
                <div className="notif-tabs">
                  <button className={`notif-tab ${notifTab === 'academic' ? 'active' : ''}`} onClick={() => setNotifTab('academic')}>Akademik</button>
                  <button className={`notif-tab ${notifTab === 'administrative' ? 'active' : ''}`} onClick={() => setNotifTab('administrative')}>İdari</button>
                  <button className={`notif-tab ${notifTab === 'security' ? 'active' : ''}`} onClick={() => setNotifTab('security')}>Güvenlik</button>
                </div>
                <div className="notif-list">
                  {activeNotifs.map(n => (
                    <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                      <div className={`notif-dot ${n.read ? '' : 'active'}`} />
                      <div className="notif-content">
                        <span className="notif-title">{n.title}</span>
                        <span className="notif-message">{n.message}</span>
                        <span className="notif-time">{n.time}</span>
                      </div>
                    </div>
                  ))}
                  {activeNotifs.length === 0 && <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Bildirim yok</div>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="profile-wrapper" ref={profileRef}>
          <button className="profile-btn" onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}>
            <div className="avatar">{user.avatar || user.name?.split(' ').map(n => n[0]).join('')}</div>
            <div className="user-info hide-mobile">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.title || user.role}</span>
            </div>
          </button>
          <AnimatePresence>
            {profileOpen && (
              <motion.div className="profile-dropdown glass-panel" initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.95 }} transition={{ duration: 0.15 }}>
                <div className="profile-menu-item"><User size={14} /> Profilim</div>
                <div className="profile-menu-item"><Settings size={14} /> Güvenlik Ayarları</div>
                <div className="profile-menu-item verified"><ShieldCheck size={14} /> Sıfır Güven Doğrulanmış</div>
                <div className="profile-divider" />
                <div className="profile-menu-item" onClick={() => { logout(); navigate('/'); }}><LogOut size={14} /> Çıkış Yap</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const DashboardLayout = () => {
  const location = useLocation();
  return (
    <div className="dashboard-container">
      <div className="bg-mesh" />
      <Sidebar />
      <div className="main-content-area">
        <Topbar />
        <AnimatePresence mode="wait">
          <motion.main key={location.pathname} className="page-content" variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.25 }}>
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
      <CommandPalette />
      <ToastSystem />
      <AiAssistantWidget />
    </div>
  );
};

export default DashboardLayout;
