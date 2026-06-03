// ═══════════════════════════════════════════
// OBS Cloud Platform — Extended Mock Data v2
// AI-Native · Cloud-Native · Enterprise-Grade
// ═══════════════════════════════════════════

export const UNIVERSITY = {
  name: 'Anadolu Teknoloji Üniversitesi',
  shortName: 'ATÜ',
  slogan: 'Geleceği Şekillendiren Bilim',
  semester: '2026-2027 Güz Dönemi',
  version: 'v5.0.0',
  securityCerts: ['ISO 27001', 'KVKK', 'SOC 2 Type II'],
  uptime: '99.97%',
  encryptionLevel: 'AES-256',
  tlsVersion: 'TLS 1.3',
  totalStudents: 12847,
  totalFaculty: 485,
  totalCourses: 1243,
  activeSessions: 3421,
};

export const academicians = [
  { id: 1, name: 'Dr. Öğr. Üyesi Ahmet Yılmaz', title: 'Dr. Öğr. Üyesi', department: 'Bilgisayar Mühendisliği', email: 'ahmet.yilmaz@atu.edu.tr', office: 'B-304', officeHours: 'Salı 14:00-16:00', avatar: 'AY' },
  { id: 2, name: 'Doç. Dr. Ayşe Kaya', title: 'Doç. Dr.', department: 'Bilgisayar Mühendisliği', email: 'ayse.kaya@atu.edu.tr', office: 'B-312', officeHours: 'Perşembe 10:00-12:00', avatar: 'AK' },
  { id: 3, name: 'Prof. Dr. Mehmet Demir', title: 'Prof. Dr.', department: 'Matematik', email: 'mehmet.demir@atu.edu.tr', office: 'C-201', officeHours: 'Çarşamba 13:00-15:00', avatar: 'MD' },
  { id: 4, name: 'Dr. Öğr. Üyesi Zeynep Arslan', title: 'Dr. Öğr. Üyesi', department: 'Bilgisayar Mühendisliği', email: 'zeynep.arslan@atu.edu.tr', office: 'B-318', officeHours: 'Pazartesi 11:00-13:00', avatar: 'ZA' },
];

export const courses = [
  { id: 1, code: 'CENG301', name: 'İşletim Sistemleri', credits: 4, ects: 6, instructor: academicians[0], day: 'Pazartesi', time: '09:00-11:50', room: 'B-201', capacity: 60, enrolled: 48, color: '#2563EB', announcement: null },
  { id: 2, code: 'CENG305', name: 'Veritabanı Yönetim Sistemleri', credits: 4, ects: 6, instructor: academicians[1], day: 'Salı', time: '13:00-15:50', room: 'B-Lab3', capacity: 40, enrolled: 38, color: '#7C3AED', announcement: 'Lab ödevi teslim tarihi uzatıldı' },
  { id: 3, code: 'MATH205', name: 'Olasılık ve İstatistik', credits: 3, ects: 5, instructor: academicians[2], day: 'Çarşamba', time: '10:00-12:50', room: 'C-101', capacity: 120, enrolled: 105, color: '#D97706', announcement: null },
  { id: 4, code: 'CENG307', name: 'Bilgisayar Ağları', credits: 3, ects: 5, instructor: academicians[3], day: 'Perşembe', time: '09:00-11:50', room: 'B-205', capacity: 50, enrolled: 42, color: '#059669', announcement: 'Vize sonuçları açıklandı' },
  { id: 5, code: 'CENG201', name: 'Veri Yapıları', credits: 4, ects: 6, instructor: academicians[0], day: 'Cuma', time: '13:00-15:50', room: 'B-201', capacity: 55, enrolled: 52, color: '#DC2626', announcement: null },
];

export const weeklySchedule = [
  { day: 'Pazartesi', slots: [{ time: '09:00', endTime: '11:50', course: courses[0] }] },
  { day: 'Salı', slots: [{ time: '13:00', endTime: '15:50', course: courses[1] }] },
  { day: 'Çarşamba', slots: [{ time: '10:00', endTime: '12:50', course: courses[2] }] },
  { day: 'Perşembe', slots: [{ time: '09:00', endTime: '11:50', course: courses[3] }] },
  { day: 'Cuma', slots: [{ time: '13:00', endTime: '15:50', course: courses[4] }] },
];

export const transcript = [
  { term: '2026-2027 Güz', year: 2026, gpa: 3.42, totalCredits: 18, totalEcts: 28, courses: [
    { code: 'CENG301', name: 'İşletim Sistemleri', credits: 4, midterm: 78, final: 85, grade: 'BA', points: 3.5 },
    { code: 'CENG305', name: 'Veritabanı Yönetim Sistemleri', credits: 4, midterm: 92, final: 88, grade: 'AA', points: 4.0 },
    { code: 'MATH205', name: 'Olasılık ve İstatistik', credits: 3, midterm: 55, final: 62, grade: 'CB', points: 2.5 },
    { code: 'CENG307', name: 'Bilgisayar Ağları', credits: 3, midterm: 70, final: 75, grade: 'BB', points: 3.0 },
    { code: 'CENG201', name: 'Veri Yapıları', credits: 4, midterm: 88, final: 95, grade: 'AA', points: 4.0 },
  ]},
  { term: '2025-2026 Bahar', year: 2025, gpa: 3.50, totalCredits: 16, courses: [
    { code: 'CENG202', name: 'Algoritmalar', credits: 4, midterm: 82, final: 90, grade: 'BA', points: 3.5 },
    { code: 'CENG204', name: 'Bilgisayar Mimarisi', credits: 4, midterm: 90, final: 92, grade: 'AA', points: 4.0 },
    { code: 'MATH201', name: 'Lineer Cebir', credits: 4, midterm: 65, final: 70, grade: 'CB', points: 2.5 },
    { code: 'EE201', name: 'Devre Analizi', credits: 4, midterm: 88, final: 85, grade: 'BA', points: 3.5 },
  ]},
  { term: '2025-2026 Güz', year: 2025, gpa: 3.35, totalCredits: 18, courses: [
    { code: 'CENG101', name: 'Programlamaya Giriş', credits: 4, midterm: 95, final: 98, grade: 'AA', points: 4.0 },
    { code: 'MATH101', name: 'Matematik I', credits: 4, midterm: 60, final: 68, grade: 'CC', points: 2.0 },
    { code: 'PHYS101', name: 'Fizik I', credits: 4, midterm: 72, final: 80, grade: 'BB', points: 3.0 },
    { code: 'ENG101', name: 'İngilizce I', credits: 3, midterm: 85, final: 90, grade: 'BA', points: 3.5 },
    { code: 'TURK101', name: 'Türk Dili I', credits: 3, midterm: 90, final: 88, grade: 'AA', points: 4.0 },
  ]},
];

export const notifications = [
  { id: 1, type: 'academic', category: 'grade', title: 'Not Girişi Yapıldı', message: 'CENG301 vize notunuz girildi.', time: '2 saat önce', read: false, icon: 'grade' },
  { id: 2, type: 'academic', category: 'announcement', title: 'Ders İptali', message: 'MATH205 dersi 15 Kasım tarihinde yapılmayacak.', time: '5 saat önce', read: false, icon: 'announce' },
  { id: 3, type: 'administrative', category: 'document', title: 'Belge Hazır', message: 'Öğrenci belgeniz hazırlandı.', time: '1 gün önce', read: true, icon: 'doc' },
  { id: 4, type: 'academic', category: 'assignment', title: 'Yeni Ödev', message: 'CENG305 için yeni ödev yayınlandı.', time: '1 gün önce', read: false, icon: 'assignment' },
  { id: 5, type: 'administrative', category: 'registration', title: 'Ders Kaydı Açıldı', message: 'Güz dönemi kayıtları başladı.', time: '2 gün önce', read: true, icon: 'register' },
  { id: 6, type: 'security', category: 'security', title: 'Yeni Oturum', message: 'Yeni bir cihazdan giriş yapıldı — Chrome/Win11.', time: '3 gün önce', read: true, icon: 'shield' },
  { id: 7, type: 'academic', category: 'quiz', title: 'Quiz Hatırlatma', message: 'CENG307 quiz yarın 09:00\'da başlayacak.', time: '4 saat önce', read: false, icon: 'quiz' },
  { id: 8, type: 'security', category: 'security', title: 'MFA Güncellendi', message: 'İki faktörlü doğrulama başarıyla güncellendi.', time: '5 gün önce', read: true, icon: 'shield' },
];

export const studentProfile = {
  id: '20210101042', name: 'Ahmet Demir', email: 'ahmet.demir@stu.atu.edu.tr',
  title: 'Lisans Öğrencisi', faculty: 'Mühendislik Fakültesi', department: 'Bilgisayar Mühendisliği',
  currentSemester: 5, gpa: 3.42, totalCredits: 98, requiredCredits: 160,
  status: 'Aktif', standing: 'good', advisor: academicians[0], avatar: 'AD',
  gpaHistory: [3.35, 3.50, 3.42], zeroTrustVerified: true,
  attendanceRate: 87, completedAssignments: 12, pendingAssignments: 3,
  upcomingExams: 2, unreadMessages: 4,
};

export const academicianProfile = {
  id: 'AKD-001', name: 'Dr. Öğr. Üyesi Ahmet Yılmaz', title: 'Dr. Öğr. Üyesi',
  email: 'ahmet.yilmaz@atu.edu.tr', department: 'Bilgisayar Mühendisliği',
  faculty: 'Mühendislik Fakültesi', office: 'B-304',
  totalStudents: 165, activeCourses: 3, pendingGrades: 15, avatar: 'AY', zeroTrustVerified: true,
};

export const adminProfile = {
  id: 'ADM-001', name: 'Sistem Yöneticisi', title: 'Süper Admin',
  email: 'admin@atu.edu.tr', avatar: 'SY', zeroTrustVerified: true,
};

export const financialData = {
  tuitionTotal: 12500, tuitionPaid: 12500, tuitionStatus: 'paid', dueDate: '2026-10-15',
  scholarships: [
    { name: 'Başarı Bursu', amount: 3000, status: 'disbursed', date: '2026-09-01' },
    { name: 'İhtiyaç Bursu', amount: 1500, status: 'pending', date: '2026-12-01' },
  ],
  paymentHistory: [
    { date: '2026-09-01', amount: 6250, method: 'Kredi Kartı', ref: 'PAY-2026-001', status: 'completed' },
    { date: '2026-10-01', amount: 6250, method: 'Havale', ref: 'PAY-2026-002', status: 'completed' },
  ],
  installments: [
    { id: 1, amount: 3125, dueDate: '2026-09-01', status: 'paid', paidDate: '2026-09-01' },
    { id: 2, amount: 3125, dueDate: '2026-10-01', status: 'paid', paidDate: '2026-10-01' },
    { id: 3, amount: 3125, dueDate: '2026-11-01', status: 'paid', paidDate: '2026-10-28' },
    { id: 4, amount: 3125, dueDate: '2026-12-01', status: 'upcoming', paidDate: null },
  ],
};

export const cloudStorage = { used: 3.2, total: 15, unit: 'GB' };

export const availableCourses = [
  { id: 10, code: 'CENG401', name: 'Yapay Zeka', credits: 3, ects: 5, instructor: 'Prof. Dr. Hasan Çelik', quota: { current: 35, max: 40 }, prerequisite: 'CENG301', day: 'Pazartesi', time: '13:00-15:50' },
  { id: 11, code: 'CENG403', name: 'Derin Öğrenme', credits: 3, ects: 5, instructor: 'Doç. Dr. Ayşe Kaya', quota: { current: 23, max: 35 }, prerequisite: 'CENG401', day: 'Salı', time: '09:00-11:50' },
  { id: 12, code: 'CENG405', name: 'Siber Güvenlik', credits: 3, ects: 5, instructor: 'Dr. Öğr. Üyesi Zeynep Arslan', quota: { current: 45, max: 45 }, prerequisite: null, day: 'Çarşamba', time: '14:00-16:50' },
  { id: 13, code: 'CENG407', name: 'Mobil Uygulama Geliştirme', credits: 3, ects: 5, instructor: 'Dr. Öğr. Üyesi Ahmet Yılmaz', quota: { current: 32, max: 40 }, prerequisite: 'CENG201', day: 'Perşembe', time: '13:00-15:50' },
  { id: 14, code: 'CENG409', name: 'Bulut Bilişim', credits: 3, ects: 5, instructor: 'Prof. Dr. Hasan Çelik', quota: { current: 18, max: 40 }, prerequisite: 'CENG307', day: 'Cuma', time: '09:00-11:50' },
];

export const riskStudents = [
  { id: '20210101055', name: 'Elif Koç', gpa: 1.85, attendance: 62, missingAssignments: 4, riskLevel: 'red', trend: 'down', courses: ['CENG301', 'MATH205'] },
  { id: '20210101067', name: 'Burak Şahin', gpa: 2.15, attendance: 71, missingAssignments: 2, riskLevel: 'yellow', trend: 'stable', courses: ['MATH205'] },
  { id: '20210101078', name: 'Merve Aydın', gpa: 2.30, attendance: 75, missingAssignments: 1, riskLevel: 'yellow', trend: 'up', courses: ['CENG305'] },
  { id: '20210101023', name: 'Can Türk', gpa: 1.60, attendance: 55, missingAssignments: 5, riskLevel: 'red', trend: 'down', courses: ['CENG301', 'CENG307', 'MATH205'] },
  { id: '20210101089', name: 'Selin Yıldız', gpa: 3.10, attendance: 92, missingAssignments: 0, riskLevel: 'green', trend: 'up', courses: [] },
  { id: '20210101091', name: 'Oğuz Kara', gpa: 3.45, attendance: 95, missingAssignments: 0, riskLevel: 'green', trend: 'stable', courses: [] },
  { id: '20210101034', name: 'Zehra Aksoy', gpa: 2.05, attendance: 68, missingAssignments: 3, riskLevel: 'yellow', trend: 'down', courses: ['CENG301'] },
];

export const gradebookStudents = [
  { id: '20210101042', name: 'Ahmet Demir', midterm: 78, final: 85, project: 90, attendance: 86, grade: 'BA' },
  { id: '20210101055', name: 'Elif Koç', midterm: 45, final: null, project: 60, attendance: 62, grade: null },
  { id: '20210101023', name: 'Can Türk', midterm: 38, final: null, project: null, attendance: 55, grade: null },
  { id: '20210101067', name: 'Burak Şahin', midterm: 62, final: null, project: 75, attendance: 71, grade: null },
  { id: '20210101078', name: 'Merve Aydın', midterm: 70, final: null, project: 80, attendance: 75, grade: null },
  { id: '20210101089', name: 'Selin Yıldız', midterm: 88, final: 92, project: 95, attendance: 92, grade: 'AA' },
  { id: '20210101091', name: 'Oğuz Kara', midterm: 90, final: 88, project: 92, attendance: 95, grade: 'AA' },
  { id: '20210101034', name: 'Zehra Aksoy', midterm: 55, final: null, project: 65, attendance: 68, grade: null },
];

export const secureMessages = [
  { id: 1, studentId: '20210101055', studentName: 'Elif Koç', subject: 'Akademik Danışmanlık Görüşmesi', body: 'Devamsızlık durumunuz hakkında görüşmemiz gerekiyor.', date: '2026-11-02T14:30:00', read: true, readAt: '2026-11-02T15:10:00', isOfficial: true, direction: 'sent' },
  { id: 2, studentId: '20210101023', studentName: 'Can Türk', subject: 'Acil: Akademik Risk Uyarısı', body: 'Notlarınız ve devamsızlık durumunuz endişe verici.', date: '2026-11-01T10:00:00', read: false, readAt: null, isOfficial: true, direction: 'sent' },
  { id: 3, studentId: '20210101042', studentName: 'Ahmet Demir', subject: 'Proje Teslim Tarihi', body: 'Hocam, proje teslim tarihi hakkında bilgi almak istiyorum.', date: '2026-10-30T16:45:00', read: true, readAt: '2026-10-30T17:00:00', isOfficial: false, direction: 'received' },
];

// ═══ LMS DATA ═══
export const assignments = [
  { id: 1, courseCode: 'CENG305', courseName: 'Veritabanı Yönetim Sistemleri', title: 'SQL Sorgu Optimizasyonu', description: 'Verilen veritabanı şemasında sorgu optimizasyonu yapınız.', dueDate: '2026-11-15T23:59:00', status: 'pending', maxGrade: 100, submittedAt: null, grade: null, type: 'project' },
  { id: 2, courseCode: 'CENG301', courseName: 'İşletim Sistemleri', title: 'Process Scheduling Simülasyonu', description: 'FCFS, SJF ve Round Robin algoritmalarını implement ediniz.', dueDate: '2026-11-10T23:59:00', status: 'submitted', maxGrade: 100, submittedAt: '2026-11-08T14:22:00', grade: 88, type: 'homework' },
  { id: 3, courseCode: 'CENG307', courseName: 'Bilgisayar Ağları', title: 'TCP/IP Paket Analizi', description: 'Wireshark ile ağ trafiğini analiz ediniz.', dueDate: '2026-11-20T23:59:00', status: 'pending', maxGrade: 100, submittedAt: null, grade: null, type: 'lab' },
  { id: 4, courseCode: 'CENG201', courseName: 'Veri Yapıları', title: 'AVL Ağacı Uygulaması', description: 'AVL ağacı veri yapısını C++ ile implement ediniz.', dueDate: '2026-11-05T23:59:00', status: 'graded', maxGrade: 100, submittedAt: '2026-11-04T20:15:00', grade: 95, type: 'project' },
  { id: 5, courseCode: 'MATH205', courseName: 'Olasılık ve İstatistik', title: 'Hipotez Testi Ödevi', description: 'İstatistiksel hipotez testlerini uygulayınız.', dueDate: '2026-11-18T23:59:00', status: 'pending', maxGrade: 100, submittedAt: null, grade: null, type: 'homework' },
];

export const courseMaterials = [
  { id: 1, courseCode: 'CENG301', title: 'Hafta 8 — Bellek Yönetimi', type: 'pdf', size: '2.4 MB', uploadedAt: '2026-11-01', downloads: 42 },
  { id: 2, courseCode: 'CENG301', title: 'Lab 6 — Virtual Memory Simülasyonu', type: 'zip', size: '5.1 MB', uploadedAt: '2026-11-03', downloads: 38 },
  { id: 3, courseCode: 'CENG305', title: 'Hafta 7 — İndeksleme ve Hashing', type: 'pdf', size: '3.2 MB', uploadedAt: '2026-10-28', downloads: 35 },
  { id: 4, courseCode: 'CENG307', title: 'Hafta 8 — Transport Layer', type: 'pptx', size: '8.7 MB', uploadedAt: '2026-11-02', downloads: 40 },
  { id: 5, courseCode: 'MATH205', title: 'Hafta 9 — Regresyon Analizi', type: 'pdf', size: '1.8 MB', uploadedAt: '2026-11-04', downloads: 28 },
];

// ═══ ADMIN / SYSTEM DATA ═══
export const systemServers = [
  { id: 'api-prod-01', name: 'API Gateway', type: 'api', status: 'healthy', cpu: 34, memory: 62, disk: 45, uptime: '45d 12h', region: 'TR-Istanbul', requests: 12450 },
  { id: 'db-primary', name: 'PostgreSQL Primary', type: 'database', status: 'healthy', cpu: 28, memory: 71, disk: 58, uptime: '90d 4h', region: 'TR-Istanbul', requests: 8920 },
  { id: 'cache-redis-01', name: 'Redis Cache', type: 'cache', status: 'healthy', cpu: 12, memory: 45, disk: 22, uptime: '30d 8h', region: 'TR-Istanbul', requests: 45200 },
  { id: 'auth-service', name: 'Auth Service', type: 'auth', status: 'warning', cpu: 67, memory: 78, disk: 34, uptime: '15d 2h', region: 'TR-Istanbul', requests: 6780 },
  { id: 'cdn-edge-01', name: 'CDN Edge', type: 'cdn', status: 'healthy', cpu: 8, memory: 22, disk: 15, uptime: '60d 0h', region: 'EU-Frankfurt', requests: 34500 },
  { id: 'ml-inference', name: 'ML Inference', type: 'ai', status: 'healthy', cpu: 45, memory: 82, disk: 60, uptime: '7d 6h', region: 'TR-Istanbul', requests: 2340 },
];

export const securityEvents = [
  { id: 1, type: 'login_success', severity: 'info', user: 'ahmet.demir@stu.atu.edu.tr', ip: '85.105.22.14', location: 'İstanbul, TR', device: 'Chrome 120 / Win11', timestamp: Date.now() - 120000, details: 'MFA ile başarılı giriş' },
  { id: 2, type: 'login_failed', severity: 'warning', user: 'unknown@atu.edu.tr', ip: '192.168.1.105', location: 'Ankara, TR', device: 'Firefox 119 / Linux', timestamp: Date.now() - 300000, details: '3 başarısız giriş denemesi' },
  { id: 3, type: 'brute_force', severity: 'critical', user: 'admin@atu.edu.tr', ip: '45.33.32.156', location: 'Unknown', device: 'curl/7.81.0', timestamp: Date.now() - 600000, details: 'Brute force saldırısı tespit edildi — IP engellendi' },
  { id: 4, type: 'permission_change', severity: 'warning', user: 'admin@atu.edu.tr', ip: '10.0.0.1', location: 'İstanbul, TR', device: 'Chrome 120 / macOS', timestamp: Date.now() - 900000, details: 'Kullanıcı rol değişikliği: Student → Admin' },
  { id: 5, type: 'data_export', severity: 'info', user: 'ayse.kaya@atu.edu.tr', ip: '85.105.33.21', location: 'İstanbul, TR', device: 'Chrome 120 / Win11', timestamp: Date.now() - 1200000, details: 'Not defteri CSV dışa aktarımı' },
  { id: 6, type: 'login_success', severity: 'info', user: 'mehmet.demir@atu.edu.tr', ip: '176.42.15.88', location: 'Ankara, TR', device: 'Safari 17 / macOS', timestamp: Date.now() - 1800000, details: 'Standart giriş' },
  { id: 7, type: 'api_anomaly', severity: 'warning', user: 'system', ip: '10.0.0.5', location: 'Internal', device: 'api-gateway', timestamp: Date.now() - 2400000, details: 'Yüksek API istek oranı: 450 req/s' },
  { id: 8, type: 'firewall_block', severity: 'critical', user: 'external', ip: '103.45.67.89', location: 'CN-Beijing', device: 'Unknown', timestamp: Date.now() - 3600000, details: 'DDoS saldırısı engellendi — 12,000 istek/dk' },
];

export const auditTrail = [
  { id: 1, action: 'NOT_GIRISI', user: 'Dr. Ahmet Yılmaz', target: 'CENG301 Vize', timestamp: Date.now() - 3600000, status: 'success' },
  { id: 2, action: 'BELGE_OLUSTURMA', user: 'Sistem', target: 'Öğrenci Belgesi #4521', timestamp: Date.now() - 7200000, status: 'success' },
  { id: 3, action: 'DERS_KAYDI', user: 'Ahmet Demir', target: 'CENG401 Yapay Zeka', timestamp: Date.now() - 10800000, status: 'success' },
  { id: 4, action: 'ROL_DEGISIKLIGI', user: 'Admin', target: 'Kullanıcı #2045', timestamp: Date.now() - 14400000, status: 'warning' },
  { id: 5, action: 'YEDEKLEME', user: 'Sistem', target: 'Tam Yedek', timestamp: Date.now() - 86400000, status: 'success' },
];

// ═══ CAMPUS DATA ═══
export const campusBuildings = [
  { id: 'eng', name: 'Mühendislik Fakültesi', code: 'B', floors: 4, rooms: 48, occupancy: 72, status: 'open', type: 'academic', lat: 40.2085, lng: 28.9553 },
  { id: 'sci', name: 'Fen Edebiyat Fakültesi', code: 'C', floors: 3, rooms: 36, occupancy: 58, status: 'open', type: 'academic', lat: 40.2090, lng: 28.9560 },
  { id: 'lib', name: 'Merkez Kütüphane', code: 'K', floors: 3, rooms: 12, occupancy: 85, status: 'open', type: 'library', lat: 40.2078, lng: 28.9548, totalSeats: 450, availableSeats: 67 },
  { id: 'caf', name: 'Merkez Yemekhane', code: 'Y', floors: 2, rooms: 4, occupancy: 64, status: 'open', type: 'cafeteria', lat: 40.2075, lng: 28.9555, density: 'medium' },
  { id: 'sport', name: 'Spor Merkezi', code: 'S', floors: 2, rooms: 8, occupancy: 35, status: 'open', type: 'sports', lat: 40.2070, lng: 28.9545 },
  { id: 'admin', name: 'Rektörlük Binası', code: 'R', floors: 5, rooms: 60, occupancy: 45, status: 'open', type: 'admin', lat: 40.2095, lng: 28.9565 },
  { id: 'dorm', name: 'Öğrenci Yurdu', code: 'D', floors: 8, rooms: 200, occupancy: 92, status: 'open', type: 'residential', lat: 40.2065, lng: 28.9540 },
  { id: 'tech', name: 'Teknoloji Merkezi', code: 'T', floors: 3, rooms: 20, occupancy: 55, status: 'open', type: 'lab', lat: 40.2082, lng: 28.9570 },
];

export const campusShuttles = [
  { id: 1, route: 'Kampüs — Şehir Merkezi', status: 'active', nextArrival: '5 dk', capacity: 45, passengers: 32, driver: 'Mehmet K.' },
  { id: 2, route: 'Kampüs — Metro İstasyonu', status: 'active', nextArrival: '12 dk', capacity: 45, passengers: 18, driver: 'Ali Y.' },
  { id: 3, route: 'Kampüs — Yurt Bölgesi', status: 'idle', nextArrival: '25 dk', capacity: 30, passengers: 0, driver: 'Hasan B.' },
];

export const parkingLots = [
  { id: 1, name: 'Otopark A — Öğrenci', total: 200, occupied: 178, type: 'student' },
  { id: 2, name: 'Otopark B — Akademik', total: 80, occupied: 52, type: 'faculty' },
  { id: 3, name: 'Otopark C — Ziyaretçi', total: 50, occupied: 12, type: 'visitor' },
];

// ═══ AI ASSISTANT ═══
export const aiResponses = {
  gpa_forecast: { prediction: 3.55, confidence: 0.82, message: 'Mevcut performansınıza göre dönem sonu GANO\'nuz tahminen 3.55 olabilir. MATH205 dersindeki performansınızı artırarak 3.65\'e çıkarabilirsiniz.' },
  graduation: { remainingCredits: 62, estimatedSemesters: 3, expectedDate: '2028 Bahar', message: 'Mevcut ilerleme hızınıza göre 2028 Bahar döneminde mezun olmanız beklenmektedir. Toplam 62 kredi kaldı.' },
  burnout: { riskLevel: 'low', score: 28, message: 'Tükenmişlik riskiniz düşük seviyede. Düzenli uyku ve egzersiz alışkanlıklarınızı korumaya devam edin.' },
  study_plan: { message: 'Bu hafta öncelikli olarak MATH205 Olasılık ve İstatistik dersine odaklanmanızı öneriyorum. Vize notunuz ortalamanın altında — ek problem çözümü yaparak final performansınızı artırabilirsiniz.' },
  attendance: { riskCourses: ['MATH205'], message: 'MATH205 dersindeki devamsızlığınız %72 seviyesinde. %70 sınırına yaklaşıyorsunuz — dikkatli olun.' },
};

// ═══ COMMAND PALETTE DATA ═══
export const commandPaletteItems = [
  { id: 'nav-dashboard', category: 'Navigasyon', title: 'Genel Bakış', subtitle: 'Ana panel', icon: 'layout', path: '/dashboard' },
  { id: 'nav-courses', category: 'Navigasyon', title: 'Derslerim', subtitle: 'Ders listesi', icon: 'book', path: '/dashboard/courses' },
  { id: 'nav-grades', category: 'Navigasyon', title: 'Notlar & Transkript', subtitle: 'Akademik kayıtlar', icon: 'graduation', path: '/dashboard/grades' },
  { id: 'nav-lms', category: 'Navigasyon', title: 'Öğrenme Platformu', subtitle: 'Ödevler ve materyaller', icon: 'layers', path: '/dashboard/lms' },
  { id: 'nav-campus', category: 'Navigasyon', title: 'Akıllı Kampüs', subtitle: 'Kampüs haritası ve IoT', icon: 'map', path: '/dashboard/campus' },
  { id: 'nav-admin', category: 'Navigasyon', title: 'Kontrol Merkezi', subtitle: 'Sistem yönetimi', icon: 'shield', path: '/dashboard/admin' },
  { id: 'nav-docs', category: 'Navigasyon', title: 'Belge Merkezi', subtitle: 'Belgeler ve transkript', icon: 'file', path: '/dashboard/documents' },
  { id: 'act-theme', category: 'Hızlı İşlem', title: 'Tema Değiştir', subtitle: 'Karanlık/Aydınlık mod', icon: 'sun', action: 'toggle_theme' },
  { id: 'act-ai', category: 'Hızlı İşlem', title: 'AI Asistan Aç', subtitle: 'Akademik yapay zeka', icon: 'sparkles', action: 'open_ai' },
  { id: 'act-logout', category: 'Hızlı İşlem', title: 'Çıkış Yap', subtitle: 'Güvenli oturum kapat', icon: 'logout', action: 'logout' },
  ...courses.map(c => ({ id: `course-${c.id}`, category: 'Dersler', title: `${c.code} — ${c.name}`, subtitle: `${c.instructor.name} · ${c.day} ${c.time}`, icon: 'book', path: '/dashboard/courses' })),
];
