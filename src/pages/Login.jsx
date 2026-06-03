import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LogIn, User, Lock, AlertCircle, GraduationCap, BookOpen, Shield,
  Eye, EyeOff, KeyRound, ArrowLeft, CheckCircle2, Fingerprint,
  ShieldCheck, Globe, Clock, ChevronRight, Mail
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UNIVERSITY } from '../lib/mockData';
import './Login.css';

const roles = [
  { key: 'STUDENT', label: 'Öğrenci', icon: GraduationCap, hint: 'ogrenci / 123', color: '#2563EB' },
  { key: 'ACADEMICIAN', label: 'Akademisyen', icon: BookOpen, hint: 'hoca / 123', color: '#7C3AED' },
  { key: 'ADMIN', label: 'Admin', icon: Shield, hint: 'admin / 123', color: '#059669' },
];

const welcomeMessages = [
  'Güvenli Akademik Portal',
  'Sıfır Güven Mimarisi',
  'Bulut Yerel Altyapı',
];

const Login = () => {
  const [role, setRole] = useState('STUDENT');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState('credentials'); // 'credentials' | 'mfa' | 'forgot'
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [mfaTimer, setMfaTimer] = useState(30);
  const [welcomeIdx, setWelcomeIdx] = useState(0);
  const [forgotEmail, setForgotEmail] = useState('');
  const otpRefs = useRef([]);
  const { login, error, setError, verifyMfa } = useAuth();
  const navigate = useNavigate();

  const currentRole = roles.find(r => r.key === role);

  // Cycle welcome messages
  useEffect(() => {
    const interval = setInterval(() => {
      setWelcomeIdx(prev => (prev + 1) % welcomeMessages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // MFA timer
  useEffect(() => {
    if (step !== 'mfa') return;
    if (mfaTimer <= 0) return;
    const t = setTimeout(() => setMfaTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [step, mfaTimer]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(res => setTimeout(res, 600));
    const result = login(username, password, role);
    setIsLoading(false);
    if (result === 'mfa') {
      setStep('mfa');
      setMfaTimer(30);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, '').slice(0, 6).split('');
      const newOtp = [...otp];
      digits.forEach((d, i) => { if (index + i < 6) newOtp[index + i] = d; });
      setOtp(newOtp);
      const nextIdx = Math.min(index + digits.length, 5);
      otpRefs.current[nextIdx]?.focus();
      return;
    }
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyMfa = async () => {
    setIsLoading(true);
    await new Promise(res => setTimeout(res, 500));
    const code = otp.join('');
    const success = verifyMfa(code);
    setIsLoading(false);
    if (success) navigate('/dashboard');
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setError('');
    // Simulate sending reset email
    setForgotEmail('');
    setStep('credentials');
  };

  const isValidUsername = username.length >= 3;

  const now = new Date();
  const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="login-page" role="main" aria-label="Giriş Sayfası">
      {/* LEFT PANEL — Brand & Visual */}
      <motion.div
        className="login-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="login-left-bg">
          <div className="login-hero-visual" aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-orb hero-orb-3" />
          </div>
          <div className="login-left-overlay" />
        </div>

        <div className="login-left-content">
          <motion.div
            className="left-brand"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="brand-logo">
              <ShieldCheck size={28} />
            </div>
            <h1>{UNIVERSITY.name}</h1>
            <AnimatePresence mode="wait">
              <motion.p
                key={welcomeIdx}
                className="welcome-subtitle"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {welcomeMessages[welcomeIdx]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="left-features"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="feature-row">
              <ShieldCheck size={16} />
              <span>Sıfır Güven Kimlik Doğrulama</span>
            </div>
            <div className="feature-row">
              <Globe size={16} />
              <span>Bulut Yerel Altyapı</span>
            </div>
            <div className="feature-row">
              <Lock size={16} />
              <span>Uçtan Uca Şifreleme (AES-256)</span>
            </div>
          </motion.div>

          <motion.div
            className="left-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="system-status-row">
              <span className="status-dot online" />
              <span>Tüm Sistemler Aktif</span>
              <span className="uptime-badge">Çalışma Süresi: {UNIVERSITY.uptime}</span>
            </div>
            <div className="left-clock">
              <Clock size={14} />
              <span>{timeStr}</span>
              <span className="clock-date">{dateStr}</span>
            </div>
            <div className="cert-row">
              {UNIVERSITY.securityCerts.map(cert => (
                <span key={cert} className="cert-badge">{cert}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* RIGHT PANEL — Auth Form */}
      <motion.div
        className="login-right"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="login-card">
          <AnimatePresence mode="wait">
            {step === 'credentials' && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="card-header-section">
                  <h2>Sisteme Giriş</h2>
                  <p className="text-secondary">{UNIVERSITY.semester}</p>
                </div>

                {/* Role Tabs */}
                <div className="role-tabs" role="tablist" aria-label="Rol Seçimi">
                  {roles.map(r => (
                    <button
                      key={r.key}
                      role="tab"
                      aria-selected={role === r.key}
                      onClick={() => { setRole(r.key); setError(''); }}
                      className={`role-tab ${role === r.key ? 'active' : ''}`}
                      style={role === r.key ? { '--tab-color': r.color } : {}}
                    >
                      <r.icon size={15} />
                      <span>{r.label}</span>
                    </button>
                  ))}
                </div>

                {/* Demo Hint */}
                <div className="demo-hint">
                  <KeyRound size={13} />
                  <span>Demo: <strong>{currentRole.hint}</strong></span>
                </div>

                {/* SSO Buttons */}
                <div className="sso-section">
                  <button className="sso-btn" type="button">
                    <svg width="16" height="16" viewBox="0 0 21 21"><path d="M20.2 10.7c0-.7-.1-1.4-.2-2H10.5v3.8h5.5c-.2 1.3-1 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4"/><path d="M10.5 21c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H1.6v2.6C3.2 18.6 6.6 21 10.5 21z" fill="#34A853"/><path d="M4.9 12.5c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V5.9H1.6C.9 7.3.5 8.9.5 10.5s.4 3.2 1.1 4.6l3.3-2.6z" fill="#FBBC05"/><path d="M10.5 4.4c1.5 0 2.8.5 3.8 1.5l2.9-2.9C15.4 1.2 13.2 0 10.5 0 6.6 0 3.2 2.4 1.6 5.9l3.3 2.6c.8-2.3 3-4.1 5.6-4.1z" fill="#EA4335"/></svg>
                    <span>Google Workspace ile Giriş</span>
                  </button>
                  <button className="sso-btn" type="button">
                    <svg width="16" height="16" viewBox="0 0 21 21"><path d="M0 0h10v10H0z" fill="#F25022"/><path d="M11 0h10v10H11z" fill="#7FBA00"/><path d="M0 11h10v10H0z" fill="#00A4EF"/><path d="M11 11h10v10H11z" fill="#FFB900"/></svg>
                    <span>Microsoft Entra ID ile Giriş</span>
                  </button>
                </div>

                <div className="divider">
                  <span>veya kurumsal kimlik bilgilerinizle giriş yapın</span>
                </div>

                {/* Error Alert */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="error-alert"
                    role="alert"
                  >
                    <AlertCircle size={15} />
                    <span>{error}</span>
                  </motion.div>
                )}

                {/* Login Form */}
                <form onSubmit={handleLogin} className="login-form" noValidate>
                  <div className="input-group">
                    <label htmlFor="username" className="sr-only">Kurum Kimliği / E-posta</label>
                    <User size={17} className="input-icon" aria-hidden="true" />
                    <input
                      id="username"
                      type="text"
                      className={`input-field with-icon ${isValidUsername ? 'valid' : ''}`}
                      placeholder="Kurum Kimliği / E-posta"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      autoComplete="username"
                      aria-describedby="username-hint"
                    />
                    {isValidUsername && <CheckCircle2 size={15} className="input-valid-icon" />}
                    <Lock size={11} className="field-lock-icon" aria-label="Şifreli alan" />
                  </div>

                  <div className="input-group">
                    <label htmlFor="password" className="sr-only">Şifre</label>
                    <Lock size={17} className="input-icon" aria-hidden="true" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      className="input-field with-icon"
                      placeholder="Şifre"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>

                  <div className="form-options">
                    <label className="remember-check">
                      <input type="checkbox" />
                      <Fingerprint size={13} />
                      <span>Bu cihazı hatırla</span>
                    </label>
                    <button type="button" className="forgot-link" onClick={() => setStep('forgot')}>
                      Şifremi Unuttum
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={isLoading || !username || !password}
                    style={{ '--btn-color': currentRole.color }}
                  >
                    {isLoading ? (
                      <div className="spinner" />
                    ) : (
                      <>
                        <LogIn size={17} />
                        <span>Giriş Yap</span>
                        <ChevronRight size={15} />
                      </>
                    )}
                  </button>
                </form>

                <div className="card-footer-section">
                  <div className="footer-security">
                    <Lock size={11} />
                    <span>{UNIVERSITY.tlsVersion} — Uçtan Uca Şifreli</span>
                  </div>
                  <span className="version-text">{UNIVERSITY.version}</span>
                </div>
              </motion.div>
            )}

            {step === 'mfa' && (
              <motion.div
                key="mfa"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="mfa-step"
              >
                <button className="back-btn" onClick={() => { setStep('credentials'); setOtp(['','','','','','']); setError(''); }}>
                  <ArrowLeft size={16} />
                  <span>Geri Dön</span>
                </button>

                <div className="mfa-header">
                  <div className="mfa-icon">
                    <ShieldCheck size={32} />
                  </div>
                  <h2>Çok Faktörlü Doğrulama</h2>
                  <p className="text-secondary">Authenticator uygulamanızdaki 6 haneli kodu girin</p>
                </div>

                {error && (
                  <div className="error-alert" role="alert">
                    <AlertCircle size={15} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="otp-group" role="group" aria-label="OTP kodu">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={el => otpRefs.current[i] = el}
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      className="otp-input"
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      aria-label={`Digit ${i + 1}`}
                    />
                  ))}
                </div>

                <div className="mfa-timer">
                  {mfaTimer > 0 ? (
                    <span>Kod {mfaTimer}s içinde geçersiz olacak</span>
                  ) : (
                    <button className="resend-btn" onClick={() => setMfaTimer(30)}>Kodu Tekrar Gönder</button>
                  )}
                </div>

                <button
                  className="submit-btn"
                  onClick={handleVerifyMfa}
                  disabled={isLoading || otp.join('').length < 6}
                >
                  {isLoading ? <div className="spinner" /> : (
                    <>
                      <ShieldCheck size={17} />
                      <span>Doğrula ve Giriş Yap</span>
                    </>
                  )}
                </button>

                <label className="trust-device-check">
                  <input type="checkbox" />
                  <span>Bu cihaza 30 gün güven</span>
                </label>

                <div className="demo-hint mt-2">
                  <KeyRound size={13} />
                  <span>Demo: Herhangi 6 haneli kod girin</span>
                </div>
              </motion.div>
            )}

            {step === 'forgot' && (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <button className="back-btn" onClick={() => { setStep('credentials'); setError(''); }}>
                  <ArrowLeft size={16} />
                  <span>Giriş Ekranına Dön</span>
                </button>

                <div className="mfa-header">
                  <div className="mfa-icon warning">
                    <KeyRound size={32} />
                  </div>
                  <h2>Şifre Sıfırlama</h2>
                  <p className="text-secondary">Kurumsal e-posta adresinize doğrulama kodu gönderilecektir</p>
                </div>

                <form onSubmit={handleForgotSubmit} className="login-form">
                  <div className="input-group">
                    <Mail size={17} className="input-icon" />
                    <input
                      type="email"
                      className="input-field with-icon"
                      placeholder="Kurumsal E-posta"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="submit-btn" disabled={!forgotEmail}>
                    <Mail size={17} />
                    <span>Sıfırlama Bağlantısı Gönder</span>
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
