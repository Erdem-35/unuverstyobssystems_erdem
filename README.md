<div align="center">

# 🎓 OBS Cloud — Üniversite Bilgi Sistemi

### Yapay Zeka Destekli, Kurumsal Güvenlik Sertifikalı Akademik Yönetim Platformu

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/Lisans-MIT-green?style=for-the-badge)](LICENSE)

**[🌐 Canlı Demo](https://erdem-35.github.io/unuverstyobssystems_erdem/)** · **[🐛 Hata Bildir](https://github.com/Erdem-35/unuverstyobssystems_erdem/issues)** · **[💡 Özellik Öner](https://github.com/Erdem-35/unuverstyobssystems_erdem/issues)**

</div>

---

## 📋 Proje Hakkında

**OBS Cloud**, modern üniversiteler için tasarlanmış, bulut yerel (cloud-native) bir öğrenci bilgi sistemidir. Stripe Dashboard, Azure Portal ve Notion'dan ilham alarak tasarlanan bu platform; OBS, LMS, ERP, AI Akademik Asistan, Güvenlik Operasyonları ve Akıllı Kampüs modüllerini tek bir çatı altında birleştirir.

### ✨ Öne Çıkan Özellikler

| Modül | Açıklama |
|-------|----------|
| 🔐 **Sıfır Güven Giriş Portalı** | MFA doğrulama, SSO entegrasyonu, biyometrik simülasyon, siber güvenlik animasyonları |
| 📊 **Öğrenci Hub Paneli** | AI destekli akademik ekosistem, GANO grafikleri, ders programı, finansal takip |
| 👨‍🏫 **Akademisyen Komuta Merkezi** | Risk analizi, not defteri, toplu işlemler, güvenli mesajlaşma |
| 🛡️ **Süper Admin Kontrol Merkezi** | SIEM güvenlik merkezi, sunucu metrikleri, API izleme, denetim kaydı |
| 📚 **Öğrenme Yönetim Sistemi (LMS)** | Ödevler, ders materyalleri, quiz modülü, teslim takibi |
| 🏫 **Akıllı Kampüs Ekosistemi** | İnteraktif SVG harita, IoT sensörleri, kütüphane/yemekhane doluluk, servis takibi |
| 🤖 **AI Akademik Asistan** | GANO tahmini, tükenmişlik analizi, ders önerisi, mezuniyet planı |
| ⌘ **Produktivite Katmanı** | CMD+K komut paleti, global arama, klavye kısayolları |
| 📡 **Gerçek Zamanlı Deneyim** | Canlı sayaçlar, anlık bildirimler, WebSocket simülasyonu |

---

## 🛠️ Teknoloji Yığını

| Kategori | Teknoloji |
|----------|-----------|
| **Frontend** | React 19, React Router 7 |
| **Build** | Vite 8 (Rolldown) |
| **Stil** | Tailwind CSS 4, Vanilla CSS, Glassmorphism |
| **Animasyon** | Framer Motion 12 |
| **Durum Yönetimi** | Zustand 5, React Context API |
| **Grafikler** | Recharts 3 |
| **İkonlar** | Lucide React |
| **Deploy** | GitHub Pages |

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler

- **Node.js** 18 veya üstü — [İndir](https://nodejs.org)
- **npm** 9 veya üstü (Node.js ile birlikte gelir)
- **Git** — [İndir](https://git-scm.com)

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/Erdem-35/unuverstyobssystems_erdem.git
cd unuverstyobssystems_erdem
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Tarayıcınızda **http://localhost:5173** adresini açın.

### 4. Production Build (Opsiyonel)

```bash
npm run build
npm run preview
```

---

## 🔑 Demo Giriş Bilgileri

Sisteme giriş yapmak için aşağıdaki demo hesapları kullanabilirsiniz:

| Rol | Kullanıcı Adı | Şifre | Erişebildiği Modüller |
|-----|---------------|-------|-----------------------|
| 🎓 **Öğrenci** | `ogrenci` | `123` | Panel, Dersler, Notlar, LMS, Kampüs, AI Asistan |
| 👨‍🏫 **Akademisyen** | `hoca` | `123` | Panel, Dersler & Öğrenciler, Kampüs, AI Asistan |
| 🛡️ **Admin** | `admin` | `123` | Kontrol Merkezi, SIEM, Kampüs, Dersler |

> **Not:** Giriş yaptıktan sonra MFA (Çok Faktörlü Doğrulama) ekranı gelecektir. Demo modda herhangi bir **6 haneli sayı** girerek devam edebilirsiniz.

---

## 📁 Proje Yapısı

```
src/
├── components/
│   ├── admin/           # Süper Admin bileşenleri
│   │   ├── SecurityCenter.jsx    # SIEM güvenlik merkezi
│   │   └── SystemHealth.jsx      # Sunucu sağlık izleme
│   ├── ai/              # AI Asistan bileşenleri
│   │   ├── AiAssistantWidget.jsx # Floating AI sohbet
│   │   └── AiAssistantWidget.css
│   ├── campus/          # Akıllı Kampüs bileşenleri
│   │   ├── CampusMap.jsx         # İnteraktif SVG harita
│   │   └── FacilityWidgets.jsx   # Tesis durumu widget'ları
│   ├── dashboard/       # Dashboard widget'ları
│   │   ├── AcademicStandingCard.jsx
│   │   ├── CourseRegistration.jsx
│   │   ├── FinancialWidget.jsx
│   │   └── WeeklyCalendar.jsx
│   ├── faculty/         # Akademisyen bileşenleri
│   │   ├── Gradebook.jsx         # Not defteri
│   │   ├── RiskAssessment.jsx    # Risk değerlendirme
│   │   └── SecureMessaging.jsx   # Güvenli mesajlaşma
│   └── ui/              # Ortak UI bileşenleri
│       ├── CommandPalette.jsx    # ⌘K komut paleti
│       ├── ToastSystem.jsx       # Bildirim sistemi
│       ├── SkeletonLoader.jsx    # Yükleme iskeletleri
│       └── ...
├── context/
│   ├── AuthContext.jsx  # Kimlik doğrulama
│   └── ThemeContext.jsx # Tema yönetimi (Karanlık/Aydınlık)
├── layouts/
│   ├── DashboardLayout.jsx  # Ana layout (sidebar + topbar)
│   └── DashboardLayout.css
├── lib/
│   ├── mockData.js      # Simülasyon verileri
│   └── realtimeEngine.js # Zustand gerçek zamanlı motor
├── pages/
│   ├── Login.jsx        # Giriş portalı
│   └── Dashboard/
│       ├── StudentDashboard.jsx
│       ├── AcademicianDashboard.jsx
│       ├── AdminDashboard.jsx
│       ├── LmsDashboard.jsx
│       └── CampusDashboard.jsx
├── App.jsx              # Routing ve uygulama kabuğu
├── index.css            # Global tasarım sistemi
└── main.jsx             # Uygulama giriş noktası
```

---

## ⌨️ Klavye Kısayolları

| Kısayol | İşlev |
|---------|-------|
| `Ctrl + K` | Komut paleti aç |
| `↑ ↓` | Komut paletinde gezin |
| `Enter` | Seçili öğeyi çalıştır |
| `Esc` | Paleti / paneli kapat |

---

## 🎨 Tasarım Sistemi

Proje, kurumsal SaaS estetiğinde özel bir tasarım sistemi kullanır:

- **Renk Paleti:** Deep Navy / Slate / Electric Blue
- **Glassmorphism:** Katmanlı blur, ambient glow efektleri
- **Tipografi:** Inter font ailesi (300–800 ağırlık)
- **Erişilebilirlik:** WCAG 2.1 AA uyumlu
- **Temalar:** Karanlık ve Aydınlık mod desteği
- **Animasyonlar:** Framer Motion ile fizik tabanlı geçişler

---

## 📦 Kullanılabilir Komutlar

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Geliştirme sunucusunu başlatır (HMR aktif) |
| `npm run build` | Production build oluşturur (`dist/` klasörüne) |
| `npm run preview` | Production build'i yerel olarak önizler |
| `npm run deploy` | GitHub Pages'e otomatik deploy eder |
| `npm run lint` | ESLint ile kod kalitesini kontrol eder |

---

## 🌐 Deploy (Yayınlama)

### GitHub Pages

```bash
# Otomatik build + deploy
npm run deploy
```

Bu komut:
1. `npm run build` çalıştırarak production build oluşturur
2. `dist/` klasörünü `gh-pages` branch'ine push eder
3. GitHub Pages üzerinden otomatik yayınlar

### Diğer Platformlar

Production build (`dist/` klasörü) herhangi bir statik hosting servisinde çalışır:

- **Vercel:** `vercel --prod`
- **Netlify:** `dist/` klasörünü sürükle-bırak
- **Firebase Hosting:** `firebase deploy`

---

## 🔒 Güvenlik Özellikleri (Simülasyon)

Bu proje eğitim amaçlı güvenlik simülasyonları içerir:

- ✅ Sıfır Güven (Zero Trust) mimarisi görselleştirmesi
- ✅ MFA (Çok Faktörlü Doğrulama) akışı
- ✅ AES-256 şifreleme göstergeleri
- ✅ TLS 1.3 bağlantı simülasyonu
- ✅ ISO 27001, SOC 2, KVKK sertifika rozetleri
- ✅ SIEM tarzı güvenlik olay izleme
- ✅ Brute force / DDoS saldırı tespiti gösterimi

> ⚠️ **Önemli:** Tüm veriler simülasyon amaçlıdır. Gerçek bir backend veya veritabanı bağlantısı bulunmamaktadır.

---

## 🤝 Katkıda Bulunma

1. Bu projeyi **Fork** edin
2. Yeni bir branch oluşturun: `git checkout -b ozellik/yeni-ozellik`
3. Değişikliklerinizi commit edin: `git commit -m 'Yeni özellik eklendi'`
4. Branch'inizi push edin: `git push origin ozellik/yeni-ozellik`
5. **Pull Request** açın

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır. Özgürce kullanabilir, değiştirebilir ve dağıtabilirsiniz.

---

<div align="center">

**OBS Cloud** — Geleceğin Üniversite Yönetim Platformu 🚀

Geliştirici: [Erdem](https://github.com/Erdem-35)

</div>
