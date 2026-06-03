// ═══════════════════════════════════════════
// OBS Cloud — Real-Time Simulation Engine
// Zustand-powered live data store
// ═══════════════════════════════════════════
import { create } from 'zustand';

const randomBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const useRealtimeStore = create((set, get) => ({
  // ── Live Counters ──
  activeUsers: 3421,
  apiCallsToday: 847293,
  threatsBlocked: 147,
  systemLoad: 34,
  memoryUsage: 62,
  networkIO: 245,
  activeSessions: 1847,
  todayLogins: 4521,
  timestamp: Date.now(),

  // ── Server Metrics ──
  servers: {
    'api-prod-01': { cpu: 34, memory: 62, requests: 12450, status: 'healthy' },
    'db-primary': { cpu: 28, memory: 71, requests: 8920, status: 'healthy' },
    'cache-redis-01': { cpu: 12, memory: 45, requests: 45200, status: 'healthy' },
    'auth-service': { cpu: 67, memory: 78, requests: 6780, status: 'warning' },
    'cdn-edge-01': { cpu: 8, memory: 22, requests: 34500, status: 'healthy' },
    'ml-inference': { cpu: 45, memory: 82, requests: 2340, status: 'healthy' },
  },

  // ── Live Events Feed ──
  liveEvents: [],

  // ── Toast Queue ──
  toasts: [],
  addToast: (toast) => {
    const id = Date.now() + Math.random();
    set(state => ({ toasts: [...state.toasts, { ...toast, id, createdAt: Date.now() }] }));
    setTimeout(() => {
      set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
    }, toast.duration || 5000);
  },
  removeToast: (id) => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),

  // ── AI Assistant State ──
  aiOpen: false,
  aiMessages: [{ role: 'ai', text: 'Merhaba! Ben ATÜ Akademik AI Asistanınızım. Size nasıl yardımcı olabilirim?', timestamp: Date.now() }],
  toggleAi: () => set(state => ({ aiOpen: !state.aiOpen })),
  setAiOpen: (open) => set({ aiOpen: open }),
  addAiMessage: (msg) => set(state => ({ aiMessages: [...state.aiMessages, { ...msg, timestamp: Date.now() }] })),

  // ── Command Palette ──
  cmdOpen: false,
  toggleCmd: () => set(state => ({ cmdOpen: !state.cmdOpen })),
  setCmdOpen: (open) => set({ cmdOpen: open }),

  // ── Simulation Tick ──
  tick: () => {
    set(state => {
      const newServers = { ...state.servers };
      Object.keys(newServers).forEach(key => {
        newServers[key] = {
          ...newServers[key],
          cpu: Math.max(5, Math.min(95, newServers[key].cpu + randomBetween(-5, 5))),
          memory: Math.max(20, Math.min(95, newServers[key].memory + randomBetween(-3, 3))),
          requests: newServers[key].requests + randomBetween(10, 100),
        };
        newServers[key].status = newServers[key].cpu > 80 ? 'critical' : newServers[key].cpu > 60 ? 'warning' : 'healthy';
      });

      const eventTypes = [
        { type: 'login', message: 'Yeni kullanıcı girişi', severity: 'info' },
        { type: 'grade', message: 'Not girişi yapıldı', severity: 'info' },
        { type: 'security', message: 'Güvenlik taraması tamamlandı', severity: 'success' },
        { type: 'api', message: 'API isteği yoğunluğu artıyor', severity: 'warning' },
        { type: 'system', message: 'Otomatik yedekleme başlatıldı', severity: 'info' },
      ];
      const newEvent = eventTypes[randomBetween(0, eventTypes.length - 1)];

      return {
        activeUsers: Math.max(100, state.activeUsers + randomBetween(-15, 20)),
        apiCallsToday: state.apiCallsToday + randomBetween(50, 200),
        threatsBlocked: state.threatsBlocked + (Math.random() > 0.85 ? 1 : 0),
        systemLoad: Math.max(10, Math.min(90, state.systemLoad + randomBetween(-4, 4))),
        memoryUsage: Math.max(30, Math.min(90, state.memoryUsage + randomBetween(-3, 3))),
        networkIO: Math.max(50, Math.min(500, state.networkIO + randomBetween(-20, 20))),
        activeSessions: Math.max(500, state.activeSessions + randomBetween(-10, 15)),
        todayLogins: state.todayLogins + randomBetween(0, 3),
        timestamp: Date.now(),
        servers: newServers,
        liveEvents: [{ ...newEvent, id: Date.now(), timestamp: Date.now() }, ...state.liveEvents].slice(0, 50),
      };
    });
  },

  // ── Start Engine ──
  _intervalId: null,
  startEngine: () => {
    const existing = get()._intervalId;
    if (existing) return;
    const id = setInterval(() => get().tick(), 3000);
    set({ _intervalId: id });
  },
  stopEngine: () => {
    const id = get()._intervalId;
    if (id) clearInterval(id);
    set({ _intervalId: null });
  },
}));
