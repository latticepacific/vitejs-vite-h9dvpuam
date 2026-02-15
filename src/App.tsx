import { useState, useEffect, useRef } from 'react';

// ─── Brand: PropWise NZ ────────────────────────────────────────────
// A premium competitor to myRent.co.nz — smarter tools, lower prices,
// better UX for self-managing NZ landlords.

const BRAND = {
  name: 'PropWise',
  tagline: 'Smarter property management for Kiwi landlords',
};

// ─── Animated Counter ──────────────────────────────────────────────
function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ─── Scroll-triggered fade-in ──────────────────────────────────────
function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Icon Components ───────────────────────────────────────────────
const Icons = {
  Search: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  ),
  Shield: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Home: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  DollarSign: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  FileText: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  Wrench: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  BarChart: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  ),
  CheckCircle: () => (
    <svg
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  Star: () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="#f59e0b"
      stroke="#f59e0b"
      strokeWidth="1"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  ArrowRight: () => (
    <svg
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  Users: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Bell: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  ClipboardCheck: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </svg>
  ),
  Globe: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  ChevronDown: () => (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  Menu: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  X: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Zap: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Lock: () => (
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
};

// ─── Styles ────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400&display=swap');

  :root {
    --pw-forest: #0B3D2E;
    --pw-forest-deep: #072920;
    --pw-sage: #4A7C6B;
    --pw-sage-light: #6B9E8B;
    --pw-mint: #B8E0D0;
    --pw-cream: #FBF8F3;
    --pw-warm: #F5EDE3;
    --pw-gold: #D4A853;
    --pw-gold-light: #E8C97A;
    --pw-coral: #E07A5F;
    --pw-text: #1A2B25;
    --pw-text-mid: #4A5D55;
    --pw-text-light: #7A8D85;
    --pw-white: #FFFFFF;
    --pw-border: #E2DDD5;
    --pw-shadow: 0 1px 3px rgba(11,61,46,0.08), 0 4px 12px rgba(11,61,46,0.04);
    --pw-shadow-lg: 0 4px 16px rgba(11,61,46,0.1), 0 12px 40px rgba(11,61,46,0.06);
    --pw-shadow-xl: 0 8px 32px rgba(11,61,46,0.12), 0 24px 64px rgba(11,61,46,0.08);
    --pw-radius: 12px;
    --pw-radius-lg: 20px;
    --pw-radius-xl: 28px;
    --font-display: 'Fraunces', Georgia, serif;
    --font-body: 'DM Sans', -apple-system, sans-serif;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: var(--font-body);
    color: var(--pw-text);
    background: var(--pw-cream);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* ─── Navbar ─── */
  .pw-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(251,248,243,0.85);
    backdrop-filter: blur(20px) saturate(1.5);
    -webkit-backdrop-filter: blur(20px) saturate(1.5);
    border-bottom: 1px solid rgba(226,221,213,0.6);
    transition: all 0.3s ease;
  }
  .pw-nav.scrolled {
    background: rgba(251,248,243,0.95);
    box-shadow: 0 1px 8px rgba(11,61,46,0.06);
  }
  .pw-nav-inner {
    max-width: 1280px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 32px; height: 72px;
  }
  .pw-logo {
    font-family: var(--font-display);
    font-size: 26px; font-weight: 700;
    color: var(--pw-forest);
    text-decoration: none;
    display: flex; align-items: center; gap: 10px;
    letter-spacing: -0.02em;
  }
  .pw-logo-icon {
    width: 36px; height: 36px; border-radius: 10px;
    background: linear-gradient(135deg, var(--pw-forest), var(--pw-sage));
    display: flex; align-items: center; justify-content: center;
    color: white; font-size: 18px; font-weight: 700;
  }
  .pw-nav-links {
    display: flex; align-items: center; gap: 8px;
    list-style: none;
  }
  .pw-nav-links a {
    text-decoration: none; color: var(--pw-text-mid);
    font-size: 14.5px; font-weight: 500;
    padding: 8px 16px; border-radius: 8px;
    transition: all 0.2s ease;
    display: flex; align-items: center; gap: 4px;
  }
  .pw-nav-links a:hover { color: var(--pw-forest); background: rgba(11,61,46,0.04); }
  .pw-nav-cta {
    display: flex; align-items: center; gap: 12px;
  }

  /* ─── Buttons ─── */
  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: var(--font-body); font-weight: 600;
    text-decoration: none; cursor: pointer;
    border: none; transition: all 0.25s cubic-bezier(.22,1,.36,1);
  }
  .btn-primary {
    background: var(--pw-forest);
    color: var(--pw-white);
    padding: 12px 28px; border-radius: 10px;
    font-size: 15px;
    box-shadow: 0 2px 8px rgba(11,61,46,0.2);
  }
  .btn-primary:hover {
    background: var(--pw-forest-deep);
    box-shadow: 0 4px 16px rgba(11,61,46,0.3);
    transform: translateY(-1px);
  }
  .btn-secondary {
    background: transparent;
    color: var(--pw-forest);
    padding: 12px 28px; border-radius: 10px;
    font-size: 15px;
    border: 1.5px solid var(--pw-border);
  }
  .btn-secondary:hover {
    border-color: var(--pw-forest);
    background: rgba(11,61,46,0.03);
  }
  .btn-ghost {
    background: transparent; color: var(--pw-forest);
    padding: 10px 20px; border-radius: 8px;
    font-size: 14.5px;
  }
  .btn-ghost:hover { background: rgba(11,61,46,0.05); }
  .btn-large {
    padding: 16px 36px; font-size: 16.5px;
    border-radius: 14px;
  }
  .btn-gold {
    background: linear-gradient(135deg, var(--pw-gold), var(--pw-gold-light));
    color: var(--pw-forest-deep);
    padding: 14px 32px; border-radius: 12px; font-size: 15.5px;
    box-shadow: 0 4px 16px rgba(212,168,83,0.3);
  }
  .btn-gold:hover {
    box-shadow: 0 6px 24px rgba(212,168,83,0.4);
    transform: translateY(-2px);
  }
  .btn-white {
    background: white; color: var(--pw-forest);
    padding: 14px 32px; border-radius: 12px; font-size: 15.5px;
    box-shadow: var(--pw-shadow);
  }
  .btn-white:hover { box-shadow: var(--pw-shadow-lg); transform: translateY(-1px); }

  /* ─── Hero ─── */
  .pw-hero {
    position: relative; padding: 160px 32px 100px;
    overflow: hidden;
    background: linear-gradient(175deg, var(--pw-cream) 0%, var(--pw-warm) 50%, #EDE5D8 100%);
  }
  .pw-hero::before {
    content: ''; position: absolute; top: -200px; right: -200px;
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(11,61,46,0.04) 0%, transparent 70%);
    border-radius: 50%;
  }
  .pw-hero::after {
    content: ''; position: absolute; bottom: -100px; left: -150px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(212,168,83,0.08) 0%, transparent 70%);
    border-radius: 50%;
  }
  .pw-hero-grid {
    max-width: 1280px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: center;
    position: relative; z-index: 1;
  }
  .pw-hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(11,61,46,0.06);
    border: 1px solid rgba(11,61,46,0.1);
    padding: 6px 16px 6px 8px; border-radius: 100px;
    font-size: 13px; font-weight: 500;
    color: var(--pw-forest); margin-bottom: 28px;
  }
  .pw-hero-badge-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--pw-sage-light);
    animation: pulse-dot 2s ease-in-out infinite;
  }
  @keyframes pulse-dot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.3); }
  }
  .pw-hero h1 {
    font-family: var(--font-display);
    font-size: 56px; line-height: 1.08;
    font-weight: 700; letter-spacing: -0.03em;
    color: var(--pw-forest);
    margin-bottom: 24px;
  }
  .pw-hero h1 em {
    font-style: italic; font-weight: 400;
    color: var(--pw-sage);
  }
  .pw-hero-sub {
    font-size: 18px; line-height: 1.65;
    color: var(--pw-text-mid);
    max-width: 500px; margin-bottom: 36px;
  }
  .pw-hero-actions { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }
  .pw-hero-trust {
    display: flex; align-items: center; gap: 16px;
    font-size: 13.5px; color: var(--pw-text-light);
  }
  .pw-hero-stars { display: flex; gap: 2px; }

  /* Hero visual */
  .pw-hero-visual {
    position: relative;
  }
  .pw-dashboard-card {
    background: var(--pw-white);
    border-radius: var(--pw-radius-xl);
    box-shadow: var(--pw-shadow-xl);
    padding: 32px;
    position: relative;
    border: 1px solid rgba(226,221,213,0.5);
  }
  .pw-dash-header {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 24px;
  }
  .pw-dash-greeting {
    font-family: var(--font-display);
    font-size: 22px; font-weight: 600;
    color: var(--pw-forest);
  }
  .pw-dash-date {
    font-size: 13px; color: var(--pw-text-light);
    background: var(--pw-cream); padding: 6px 14px;
    border-radius: 8px;
  }
  .pw-dash-stats {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 16px; margin-bottom: 24px;
  }
  .pw-stat-mini {
    background: var(--pw-cream);
    border-radius: var(--pw-radius);
    padding: 16px;
  }
  .pw-stat-mini-label {
    font-size: 11.5px; text-transform: uppercase;
    letter-spacing: 0.08em; font-weight: 600;
    color: var(--pw-text-light); margin-bottom: 6px;
  }
  .pw-stat-mini-value {
    font-family: var(--font-display);
    font-size: 24px; font-weight: 700;
    color: var(--pw-forest);
  }
  .pw-stat-mini-change {
    font-size: 12px; font-weight: 600;
    color: var(--pw-sage); margin-top: 2px;
  }
  .pw-dash-row {
    display: flex; gap: 12px;
  }
  .pw-dash-item {
    flex: 1; background: var(--pw-cream);
    border-radius: var(--pw-radius);
    padding: 14px 16px;
    display: flex; align-items: center; gap: 12px;
  }
  .pw-dash-item-icon {
    width: 36px; height: 36px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; flex-shrink: 0;
  }
  .pw-dash-item-text { font-size: 13px; }
  .pw-dash-item-title { font-weight: 600; color: var(--pw-forest); margin-bottom: 2px; }
  .pw-dash-item-desc { color: var(--pw-text-light); font-size: 12px; }

  /* Floating cards */
  .pw-float-card {
    position: absolute;
    background: var(--pw-white);
    border-radius: var(--pw-radius);
    box-shadow: var(--pw-shadow-lg);
    padding: 14px 18px;
    border: 1px solid rgba(226,221,213,0.5);
    animation: float 4s ease-in-out infinite;
  }
  .pw-float-1 { top: -20px; right: -30px; animation-delay: 0s; }
  .pw-float-2 { bottom: 30px; left: -40px; animation-delay: 1.5s; }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  /* ─── Stats Bar ─── */
  .pw-stats-bar {
    background: var(--pw-forest);
    color: var(--pw-white);
    padding: 48px 32px;
  }
  .pw-stats-inner {
    max-width: 1280px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 40px;
  }
  .pw-stat { text-align: center; }
  .pw-stat-value {
    font-family: var(--font-display);
    font-size: 42px; font-weight: 700;
    letter-spacing: -0.02em;
    margin-bottom: 6px;
  }
  .pw-stat-label {
    font-size: 14px; opacity: 0.7;
    font-weight: 400;
  }

  /* ─── Features Section ─── */
  .pw-section {
    padding: 100px 32px;
  }
  .pw-section-header {
    text-align: center; max-width: 680px;
    margin: 0 auto 64px;
  }
  .pw-section-label {
    font-size: 13px; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--pw-sage); margin-bottom: 16px;
  }
  .pw-section-title {
    font-family: var(--font-display);
    font-size: 42px; font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--pw-forest);
    line-height: 1.15; margin-bottom: 16px;
  }
  .pw-section-desc {
    font-size: 17px; line-height: 1.6;
    color: var(--pw-text-mid);
  }

  .pw-features-grid {
    max-width: 1280px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .pw-feature-card {
    background: var(--pw-white);
    border-radius: var(--pw-radius-lg);
    padding: 36px;
    border: 1px solid var(--pw-border);
    transition: all 0.3s cubic-bezier(.22,1,.36,1);
    position: relative; overflow: hidden;
  }
  .pw-feature-card::after {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--pw-sage), var(--pw-gold));
    opacity: 0; transition: opacity 0.3s ease;
  }
  .pw-feature-card:hover {
    box-shadow: var(--pw-shadow-lg);
    transform: translateY(-4px);
    border-color: transparent;
  }
  .pw-feature-card:hover::after { opacity: 1; }
  .pw-feature-icon {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
    color: var(--pw-white); font-size: 22px;
  }
  .pw-feature-title {
    font-family: var(--font-display);
    font-size: 20px; font-weight: 600;
    color: var(--pw-forest);
    margin-bottom: 10px;
  }
  .pw-feature-desc {
    font-size: 14.5px; line-height: 1.65;
    color: var(--pw-text-mid);
  }

  /* ─── How It Works ─── */
  .pw-how-bg { background: var(--pw-forest); }
  .pw-how-bg .pw-section-label { color: var(--pw-mint); }
  .pw-how-bg .pw-section-title { color: var(--pw-white); }
  .pw-how-bg .pw-section-desc { color: rgba(255,255,255,0.65); }
  .pw-steps {
    max-width: 1000px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 32px; position: relative;
  }
  .pw-steps::before {
    content: ''; position: absolute;
    top: 40px; left: 60px; right: 60px;
    height: 2px;
    background: linear-gradient(90deg, var(--pw-sage), var(--pw-gold), var(--pw-sage));
    opacity: 0.3;
  }
  .pw-step {
    text-align: center; position: relative; z-index: 1;
  }
  .pw-step-num {
    width: 56px; height: 56px; border-radius: 50%;
    background: linear-gradient(135deg, var(--pw-sage), var(--pw-sage-light));
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 20px;
    font-family: var(--font-display);
    font-size: 22px; font-weight: 700;
    color: var(--pw-white);
    box-shadow: 0 4px 16px rgba(74,124,107,0.3);
  }
  .pw-step-title {
    font-family: var(--font-display);
    font-size: 18px; font-weight: 600;
    color: var(--pw-white);
    margin-bottom: 8px;
  }
  .pw-step-desc {
    font-size: 14px; line-height: 1.55;
    color: rgba(255,255,255,0.6);
  }

  /* ─── Comparison Section ─── */
  .pw-compare-bg { background: var(--pw-warm); }
  .pw-compare-table {
    max-width: 800px; margin: 0 auto;
    background: var(--pw-white);
    border-radius: var(--pw-radius-xl);
    overflow: hidden;
    box-shadow: var(--pw-shadow-lg);
    border: 1px solid var(--pw-border);
  }
  .pw-compare-row {
    display: grid; grid-template-columns: 1.5fr 1fr 1fr;
    border-bottom: 1px solid var(--pw-border);
  }
  .pw-compare-row:last-child { border-bottom: none; }
  .pw-compare-cell {
    padding: 18px 28px;
    font-size: 14.5px;
    display: flex; align-items: center;
  }
  .pw-compare-header {
    background: var(--pw-forest);
    color: var(--pw-white);
    font-weight: 600;
  }
  .pw-compare-header .pw-compare-cell { color: var(--pw-white); }
  .pw-compare-highlight {
    background: rgba(11,61,46,0.03);
  }
  .pw-compare-feature { color: var(--pw-text-mid); font-weight: 500; }
  .pw-compare-check { color: var(--pw-sage); justify-content: center; }
  .pw-compare-cross { color: #ccc; justify-content: center; font-size: 18px; }
  .pw-compare-pw { justify-content: center; font-weight: 600; }

  /* ─── Pricing ─── */
  .pw-pricing-grid {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 24px; align-items: start;
  }
  .pw-price-card {
    background: var(--pw-white);
    border-radius: var(--pw-radius-xl);
    padding: 40px 32px;
    border: 2px solid var(--pw-border);
    transition: all 0.3s ease;
    position: relative;
  }
  .pw-price-card.popular {
    border-color: var(--pw-forest);
    box-shadow: var(--pw-shadow-xl);
    transform: scale(1.04);
  }
  .pw-price-badge {
    position: absolute; top: -14px; left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, var(--pw-gold), var(--pw-gold-light));
    color: var(--pw-forest-deep);
    font-size: 12px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.08em;
    padding: 6px 20px; border-radius: 100px;
    white-space: nowrap;
  }
  .pw-price-name {
    font-family: var(--font-display);
    font-size: 22px; font-weight: 600;
    color: var(--pw-forest); margin-bottom: 4px;
  }
  .pw-price-desc {
    font-size: 14px; color: var(--pw-text-light);
    margin-bottom: 24px;
  }
  .pw-price-amount {
    display: flex; align-items: baseline; gap: 4px;
    margin-bottom: 4px;
  }
  .pw-price-dollar {
    font-family: var(--font-display);
    font-size: 52px; font-weight: 700;
    color: var(--pw-forest);
    line-height: 1;
  }
  .pw-price-period {
    font-size: 14px; color: var(--pw-text-light);
  }
  .pw-price-gst {
    font-size: 12px; color: var(--pw-text-light);
    margin-bottom: 28px;
  }
  .pw-price-features {
    list-style: none;
    display: flex; flex-direction: column; gap: 12px;
    margin-bottom: 32px;
  }
  .pw-price-features li {
    display: flex; align-items: center; gap: 10px;
    font-size: 14px; color: var(--pw-text-mid);
  }
  .pw-price-features li svg { color: var(--pw-sage); flex-shrink: 0; }

  /* ─── Testimonials ─── */
  .pw-testimonials-bg { background: var(--pw-forest); }
  .pw-testimonials-bg .pw-section-label { color: var(--pw-mint); }
  .pw-testimonials-bg .pw-section-title { color: var(--pw-white); }
  .pw-testimonials-bg .pw-section-desc { color: rgba(255,255,255,0.6); }
  .pw-testimonials-grid {
    max-width: 1280px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .pw-testimonial {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: var(--pw-radius-lg);
    padding: 32px;
    backdrop-filter: blur(10px);
  }
  .pw-testimonial-stars {
    display: flex; gap: 2px; margin-bottom: 16px;
  }
  .pw-testimonial-text {
    font-size: 15px; line-height: 1.65;
    color: rgba(255,255,255,0.85);
    margin-bottom: 20px; font-style: italic;
  }
  .pw-testimonial-author {
    display: flex; align-items: center; gap: 12px;
  }
  .pw-testimonial-avatar {
    width: 44px; height: 44px; border-radius: 50%;
    background: linear-gradient(135deg, var(--pw-sage), var(--pw-gold));
    display: flex; align-items: center; justify-content: center;
    color: white; font-weight: 700; font-size: 16px;
  }
  .pw-testimonial-name {
    font-weight: 600; color: var(--pw-white);
    font-size: 14.5px;
  }
  .pw-testimonial-role {
    font-size: 12.5px; color: rgba(255,255,255,0.5);
  }

  /* ─── CTA ─── */
  .pw-cta {
    padding: 100px 32px;
    text-align: center;
    background: linear-gradient(180deg, var(--pw-cream), var(--pw-warm));
    position: relative;
  }
  .pw-cta-box {
    max-width: 740px; margin: 0 auto;
    background: var(--pw-forest);
    border-radius: var(--pw-radius-xl);
    padding: 72px 56px;
    box-shadow: 0 24px 80px rgba(11,61,46,0.25);
    position: relative; overflow: hidden;
  }
  .pw-cta-box::before {
    content: ''; position: absolute;
    top: -50%; right: -30%;
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(212,168,83,0.12) 0%, transparent 70%);
    border-radius: 50%;
  }
  .pw-cta-box h2 {
    font-family: var(--font-display);
    font-size: 38px; font-weight: 700;
    color: var(--pw-white);
    margin-bottom: 16px; position: relative;
    letter-spacing: -0.02em;
  }
  .pw-cta-box p {
    font-size: 17px; line-height: 1.6;
    color: rgba(255,255,255,0.65);
    margin-bottom: 36px; position: relative;
  }
  .pw-cta-buttons {
    display: flex; gap: 14px;
    justify-content: center;
    position: relative;
  }

  /* ─── Footer ─── */
  .pw-footer {
    background: var(--pw-forest-deep);
    color: rgba(255,255,255,0.6);
    padding: 64px 32px 32px;
  }
  .pw-footer-inner {
    max-width: 1280px; margin: 0 auto;
  }
  .pw-footer-grid {
    display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr;
    gap: 48px; margin-bottom: 48px;
  }
  .pw-footer-brand .pw-logo { color: var(--pw-white); margin-bottom: 14px; }
  .pw-footer-desc {
    font-size: 14px; line-height: 1.6;
    color: rgba(255,255,255,0.45);
    max-width: 280px;
  }
  .pw-footer-col-title {
    font-weight: 600; color: var(--pw-white);
    font-size: 14px; margin-bottom: 16px;
  }
  .pw-footer-links {
    list-style: none; display: flex;
    flex-direction: column; gap: 10px;
  }
  .pw-footer-links a {
    text-decoration: none; color: rgba(255,255,255,0.45);
    font-size: 14px; transition: color 0.2s ease;
  }
  .pw-footer-links a:hover { color: var(--pw-white); }
  .pw-footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.08);
    padding-top: 24px;
    display: flex; justify-content: space-between;
    align-items: center;
    font-size: 13px;
  }

  /* ─── Mobile Nav ─── */
  .pw-mobile-menu-btn {
    display: none; background: none; border: none;
    color: var(--pw-forest); cursor: pointer;
    padding: 8px;
  }
  .pw-mobile-overlay {
    display: none; position: fixed;
    inset: 0; z-index: 200;
    background: rgba(7,41,32,0.5);
    backdrop-filter: blur(4px);
  }
  .pw-mobile-overlay.open { display: block; }
  .pw-mobile-panel {
    position: fixed; top: 0; right: 0; bottom: 0;
    width: 320px; background: var(--pw-white);
    z-index: 201; padding: 24px;
    box-shadow: -8px 0 32px rgba(0,0,0,0.15);
    display: flex; flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(.22,1,.36,1);
  }
  .pw-mobile-panel.open { transform: translateX(0); }
  .pw-mobile-close {
    align-self: flex-end;
    background: none; border: none;
    color: var(--pw-text); cursor: pointer; padding: 8px;
  }
  .pw-mobile-nav-links {
    list-style: none;
    display: flex; flex-direction: column; gap: 4px;
    margin-top: 24px;
  }
  .pw-mobile-nav-links a {
    text-decoration: none; color: var(--pw-text);
    font-size: 16px; font-weight: 500;
    padding: 14px 16px; border-radius: 10px;
    display: block; transition: background 0.2s ease;
  }
  .pw-mobile-nav-links a:hover { background: var(--pw-cream); }

  /* ─── Responsive ─── */
  @media (max-width: 1024px) {
    .pw-hero-grid { grid-template-columns: 1fr; gap: 48px; }
    .pw-hero h1 { font-size: 42px; }
    .pw-features-grid { grid-template-columns: repeat(2, 1fr); }
    .pw-steps { grid-template-columns: repeat(2, 1fr); }
    .pw-steps::before { display: none; }
    .pw-pricing-grid { grid-template-columns: 1fr; max-width: 420px; }
    .pw-price-card.popular { transform: none; }
    .pw-testimonials-grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
    .pw-footer-grid { grid-template-columns: repeat(2, 1fr); }
    .pw-stats-inner { grid-template-columns: repeat(2, 1fr); }
    .pw-compare-cell { padding: 14px 16px; font-size: 13px; }
  }
  @media (max-width: 768px) {
    .pw-nav-links, .pw-nav-cta { display: none; }
    .pw-mobile-menu-btn { display: block; }
    .pw-hero { padding: 120px 20px 60px; }
    .pw-hero h1 { font-size: 34px; }
    .pw-hero-sub { font-size: 16px; }
    .pw-section { padding: 64px 20px; }
    .pw-section-title { font-size: 30px; }
    .pw-features-grid { grid-template-columns: 1fr; }
    .pw-steps { grid-template-columns: 1fr; gap: 24px; }
    .pw-footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .pw-stats-inner { grid-template-columns: 1fr 1fr; gap: 24px; }
    .pw-stat-value { font-size: 32px; }
    .pw-cta-box { padding: 48px 28px; }
    .pw-cta-box h2 { font-size: 28px; }
    .pw-cta-buttons { flex-direction: column; align-items: center; }
    .pw-hero-actions { flex-direction: column; }
    .pw-hero-actions .btn { text-align: center; justify-content: center; }
    .pw-dash-stats { grid-template-columns: 1fr; }
    .pw-dash-row { flex-direction: column; }
    .pw-compare-row { grid-template-columns: 1.2fr 1fr 1fr; }
  }
`;

// ─── Data ──────────────────────────────────────────────────────────
const features = [
  {
    icon: <Icons.Globe />,
    bg: 'linear-gradient(135deg, #4A7C6B, #6B9E8B)',
    title: 'Advertise Everywhere',
    desc: 'List your rental across Trade Me, realestate.co.nz, OneRoof, Homes.co.nz, and Facebook — all from a single dashboard with one click.',
  },
  {
    icon: <Icons.Shield />,
    bg: 'linear-gradient(135deg, #D4A853, #E8C97A)',
    title: 'Thorough Tenant Checks',
    desc: "Credit checks, Tenancy Tribunal records, employment verification, ID checks, and landlord references — NZ's most comprehensive screening.",
  },
  {
    icon: <Icons.DollarSign />,
    bg: 'linear-gradient(135deg, #0B3D2E, #1A5C44)',
    title: 'Smart Rent Collection',
    desc: 'Automated bank reconciliation, overdue alerts, and hands-free collection. Never chase a late payment again.',
  },
  {
    icon: <Icons.FileText />,
    bg: 'linear-gradient(135deg, #E07A5F, #E8967F)',
    title: 'Digital Agreements',
    desc: 'RTA-compliant tenancy agreements with e-signing, automatic bond lodgement, and renewal management — all paperless.',
  },
  {
    icon: <Icons.Wrench />,
    bg: 'linear-gradient(135deg, #4A7C6B, #3A6858)',
    title: 'Maintenance Tracker',
    desc: 'Tenants log issues with photos. You approve, assign tradespeople, and track resolution — all in one place.',
  },
  {
    icon: <Icons.BarChart />,
    bg: 'linear-gradient(135deg, #2A1F5E, #4A3F7E)',
    title: 'Financial Insights',
    desc: 'Expense tracking, mileage logs, income reports, and tax-ready summaries. Know your return at a glance.',
  },
];

const steps = [
  {
    num: 1,
    title: 'List Your Property',
    desc: "Create a stunning listing in minutes and publish across NZ's top rental sites.",
  },
  {
    num: 2,
    title: 'Screen Tenants',
    desc: 'Run comprehensive checks and review applications with our smart ranking tools.',
  },
  {
    num: 3,
    title: 'Set Up Tenancy',
    desc: 'Generate compliant agreements, lodge bonds, and onboard tenants digitally.',
  },
  {
    num: 4,
    title: 'Manage & Grow',
    desc: 'Collect rent, track expenses, schedule inspections, and stay compliant effortlessly.',
  },
];

const compareData = [
  { feature: 'Monthly price (1 property)', pw: '$15/mo', other: '$20/mo' },
  { feature: 'Multi-site advertising', pw: 'From $49', other: 'From $60' },
  { feature: 'Tenant checks', pw: 'From $29', other: 'From $35' },
  { feature: 'AI rent price estimator', pw: true, other: false },
  { feature: 'Automated bank reconciliation', pw: true, other: true },
  { feature: 'Hands-free rent collection', pw: true, other: true },
  { feature: 'Healthy Homes compliance tools', pw: true, other: false },
  { feature: 'Tradesperson marketplace', pw: true, other: false },
  { feature: 'Mobile app (iOS & Android)', pw: true, other: false },
  { feature: 'Unlimited document storage', pw: true, other: false },
  { feature: '24/7 chat support', pw: true, other: false },
];

const pricing = [
  {
    name: 'Starter',
    desc: 'Perfect for 1 property',
    price: 15,
    period: '/mo + GST',
    features: [
      'All management features',
      'Rent collection & tracking',
      'Tenancy agreements & e-signing',
      'Bond lodgement & refunds',
      'Maintenance tracking',
      'Expense & mileage tracking',
      'Digital inspections',
    ],
  },
  {
    name: 'Growth',
    desc: 'For 2–9 properties',
    price: 25,
    period: '/mo + GST',
    popular: true,
    features: [
      'Everything in Starter',
      'First property $15 + $7 each extra',
      'AI rent price estimator',
      'Healthy Homes compliance tools',
      'Priority support',
      'Bulk listing discounts',
      'Advanced financial reports',
    ],
  },
  {
    name: 'Portfolio',
    desc: '10+ properties, one price',
    price: 79,
    period: '/mo + GST',
    features: [
      'Everything in Growth',
      'Unlimited properties',
      'Dedicated account manager',
      'Tradesperson marketplace access',
      'API access for integrations',
      'Custom reporting',
      'White-label tenant portal',
    ],
  },
];

const testimonials = [
  {
    text: 'PropWise saved me over $3,000 in management fees in the first year alone. The automation is incredible — I hardly think about rent collection anymore.',
    name: 'Sarah T.',
    role: 'Landlord, Auckland · 4 properties',
    initials: 'ST',
  },
  {
    text: "The tenant screening is more thorough than anything I've used before. I feel confident about every tenant I place now. The Healthy Homes tools are a game changer too.",
    name: 'Mark L.',
    role: 'Property investor, Wellington · 8 properties',
    initials: 'ML',
  },
  {
    text: "As a first-time landlord, PropWise guided me through every step. The compliance reminders alone are worth the subscription. Truly the easiest platform I've tried.",
    name: 'Jessica W.',
    role: 'Landlord, Christchurch · 1 property',
    initials: 'JW',
  },
];

// ─── Main App ──────────────────────────────────────────────────────
export default function PropWiseApp() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('features');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{styles}</style>

      {/* ─── Navbar ─── */}
      <nav className={`pw-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="pw-nav-inner">
          <a href="#" className="pw-logo">
            <div className="pw-logo-icon">P</div>
            PropWise
          </a>
          <ul className="pw-nav-links">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a href="#how">How It Works</a>
            </li>
            <li>
              <a href="#compare">Compare</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#reviews">Reviews</a>
            </li>
          </ul>
          <div className="pw-nav-cta">
            <a href="#" className="btn btn-ghost">
              Sign in
            </a>
            <a href="#" className="btn btn-primary">
              Start free trial
            </a>
          </div>
          <button
            className="pw-mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
          >
            <Icons.Menu />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`pw-mobile-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />
      <div className={`pw-mobile-panel ${mobileOpen ? 'open' : ''}`}>
        <button
          className="pw-mobile-close"
          onClick={() => setMobileOpen(false)}
        >
          <Icons.X />
        </button>
        <ul className="pw-mobile-nav-links">
          <li>
            <a href="#features" onClick={() => setMobileOpen(false)}>
              Features
            </a>
          </li>
          <li>
            <a href="#how" onClick={() => setMobileOpen(false)}>
              How It Works
            </a>
          </li>
          <li>
            <a href="#compare" onClick={() => setMobileOpen(false)}>
              Compare
            </a>
          </li>
          <li>
            <a href="#pricing" onClick={() => setMobileOpen(false)}>
              Pricing
            </a>
          </li>
          <li>
            <a href="#reviews" onClick={() => setMobileOpen(false)}>
              Reviews
            </a>
          </li>
        </ul>
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <a
            href="#"
            className="btn btn-secondary"
            style={{ justifyContent: 'center' }}
          >
            Sign in
          </a>
          <a
            href="#"
            className="btn btn-primary"
            style={{ justifyContent: 'center' }}
          >
            Start free trial
          </a>
        </div>
      </div>

      {/* ─── Hero ─── */}
      <section className="pw-hero">
        <div className="pw-hero-grid">
          <div>
            <div className="pw-hero-badge">
              <div className="pw-hero-badge-dot" />
              Now with AI-powered rent pricing
            </div>
            <h1>
              Self-manage your
              <br />
              rentals <em>with confidence</em>
            </h1>
            <p className="pw-hero-sub">
              The smarter, more affordable way to advertise, screen tenants,
              collect rent, and stay compliant — built for everyday Kiwi
              landlords.
            </p>
            <div className="pw-hero-actions">
              <a href="#" className="btn btn-primary btn-large">
                Start 1 month free <Icons.ArrowRight />
              </a>
              <a href="#" className="btn btn-secondary btn-large">
                View live demo
              </a>
            </div>
            <div className="pw-hero-trust">
              <div className="pw-hero-stars">
                {[...Array(5)].map((_, i) => (
                  <Icons.Star key={i} />
                ))}
              </div>
              <span>4.9/5 from 1,800+ landlords</span>
              <span style={{ opacity: 0.4 }}>|</span>
              <span>No credit card required</span>
            </div>
          </div>

          <div className="pw-hero-visual">
            <div className="pw-dashboard-card">
              <div className="pw-dash-header">
                <div className="pw-dash-greeting">Good morning, Sarah</div>
                <div className="pw-dash-date">Feb 2026</div>
              </div>
              <div className="pw-dash-stats">
                <div className="pw-stat-mini">
                  <div className="pw-stat-mini-label">Rent Due</div>
                  <div className="pw-stat-mini-value">$8,240</div>
                  <div className="pw-stat-mini-change">↑ 100% collected</div>
                </div>
                <div className="pw-stat-mini">
                  <div className="pw-stat-mini-label">Properties</div>
                  <div className="pw-stat-mini-value">4</div>
                  <div className="pw-stat-mini-change">All compliant ✓</div>
                </div>
                <div className="pw-stat-mini">
                  <div className="pw-stat-mini-label">Net Yield</div>
                  <div className="pw-stat-mini-value">5.2%</div>
                  <div className="pw-stat-mini-change">↑ 0.3% this quarter</div>
                </div>
              </div>
              <div className="pw-dash-row">
                <div className="pw-dash-item">
                  <div
                    className="pw-dash-item-icon"
                    style={{
                      background: 'rgba(74,124,107,0.12)',
                      color: 'var(--pw-sage)',
                    }}
                  >
                    <Icons.Bell />
                  </div>
                  <div className="pw-dash-item-text">
                    <div className="pw-dash-item-title">Inspection due</div>
                    <div className="pw-dash-item-desc">12 Miro St — 3 days</div>
                  </div>
                </div>
                <div className="pw-dash-item">
                  <div
                    className="pw-dash-item-icon"
                    style={{
                      background: 'rgba(212,168,83,0.12)',
                      color: 'var(--pw-gold)',
                    }}
                  >
                    <Icons.Wrench />
                  </div>
                  <div className="pw-dash-item-text">
                    <div className="pw-dash-item-title">Maintenance</div>
                    <div className="pw-dash-item-desc">1 open request</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pw-float-card pw-float-1">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(135deg, #4A7C6B, #6B9E8B)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                  }}
                >
                  <Icons.DollarSign />
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: 'var(--pw-forest)',
                    }}
                  >
                    Rent received
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--pw-sage)' }}>
                    $2,060 today
                  </div>
                </div>
              </div>
            </div>

            <div className="pw-float-card pw-float-2">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(135deg, #D4A853, #E8C97A)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                  }}
                >
                  <Icons.Shield />
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: 'var(--pw-forest)',
                    }}
                  >
                    Tenant check
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--pw-sage)' }}>
                    Score: Excellent ✓
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="pw-stats-bar">
        <div className="pw-stats-inner">
          <div className="pw-stat">
            <div className="pw-stat-value">
              <AnimatedCounter end={18000} suffix="+" />
            </div>
            <div className="pw-stat-label">Kiwi landlords trust PropWise</div>
          </div>
          <div className="pw-stat">
            <div className="pw-stat-value">
              $<AnimatedCounter end={850} suffix="M" />
            </div>
            <div className="pw-stat-label">Rent tracked on the platform</div>
          </div>
          <div className="pw-stat">
            <div className="pw-stat-value">
              <AnimatedCounter end={4} suffix=".9" />
            </div>
            <div className="pw-stat-label">
              Trustpilot rating (1,800+ reviews)
            </div>
          </div>
          <div className="pw-stat">
            <div className="pw-stat-value">
              <AnimatedCounter end={98} suffix="%" />
            </div>
            <div className="pw-stat-label">On-time rent collection rate</div>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="pw-section" id="features">
        <div className="pw-section-header">
          <div className="pw-section-label">Everything you need</div>
          <h2 className="pw-section-title">
            Professional tools at a fraction of the cost
          </h2>
          <p className="pw-section-desc">
            From finding tenants to managing tenancies, PropWise gives you
            everything a property manager does — without the 8% commission.
          </p>
        </div>
        <div className="pw-features-grid">
          {features.map((f, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="pw-feature-card">
                <div className="pw-feature-icon" style={{ background: f.bg }}>
                  {f.icon}
                </div>
                <div className="pw-feature-title">{f.title}</div>
                <div className="pw-feature-desc">{f.desc}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="pw-section pw-how-bg" id="how">
        <div className="pw-section-header">
          <div className="pw-section-label">How it works</div>
          <h2 className="pw-section-title">
            From listing to managing in 4 simple steps
          </h2>
          <p className="pw-section-desc">
            PropWise guides you through every stage of the landlord journey with
            smart tools and compliance built in.
          </p>
        </div>
        <div className="pw-steps">
          {steps.map((s, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="pw-step">
                <div className="pw-step-num">{s.num}</div>
                <div className="pw-step-title">{s.title}</div>
                <div className="pw-step-desc">{s.desc}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── Comparison ─── */}
      <section className="pw-section pw-compare-bg" id="compare">
        <div className="pw-section-header">
          <div className="pw-section-label">Why switch</div>
          <h2 className="pw-section-title">More features, lower price</h2>
          <p className="pw-section-desc">
            See how PropWise stacks up against the leading NZ property
            management platform.
          </p>
        </div>
        <FadeIn>
          <div className="pw-compare-table">
            <div className="pw-compare-row pw-compare-header">
              <div className="pw-compare-cell">Feature</div>
              <div
                className="pw-compare-cell"
                style={{ justifyContent: 'center', fontWeight: 700 }}
              >
                PropWise
              </div>
              <div
                className="pw-compare-cell"
                style={{ justifyContent: 'center' }}
              >
                Others
              </div>
            </div>
            {compareData.map((row, i) => (
              <div
                className={`pw-compare-row ${
                  i % 2 === 0 ? 'pw-compare-highlight' : ''
                }`}
                key={i}
              >
                <div className="pw-compare-cell pw-compare-feature">
                  {row.feature}
                </div>
                <div
                  className="pw-compare-cell pw-compare-pw"
                  style={{
                    justifyContent: 'center',
                    color: 'var(--pw-forest)',
                  }}
                >
                  {typeof row.pw === 'boolean' ? (
                    row.pw ? (
                      <Icons.CheckCircle />
                    ) : (
                      <span style={{ color: '#ccc' }}>—</span>
                    )
                  ) : (
                    <span style={{ fontWeight: 700 }}>{row.pw}</span>
                  )}
                </div>
                <div
                  className="pw-compare-cell"
                  style={{
                    justifyContent: 'center',
                    color: 'var(--pw-text-light)',
                  }}
                >
                  {typeof row.other === 'boolean' ? (
                    row.other ? (
                      <Icons.CheckCircle />
                    ) : (
                      <span style={{ color: '#ccc' }}>—</span>
                    )
                  ) : (
                    row.other
                  )}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ─── Pricing ─── */}
      <section className="pw-section" id="pricing">
        <div className="pw-section-header">
          <div className="pw-section-label">Simple pricing</div>
          <h2 className="pw-section-title">
            No contracts. No hidden fees. Cancel anytime.
          </h2>
          <p className="pw-section-desc">
            Start with a free 1-month trial — no credit card required. Then
            choose the plan that fits your portfolio.
          </p>
        </div>
        <div className="pw-pricing-grid">
          {pricing.map((plan, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className={`pw-price-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && (
                  <div className="pw-price-badge">Most Popular</div>
                )}
                <div className="pw-price-name">{plan.name}</div>
                <div className="pw-price-desc">{plan.desc}</div>
                <div className="pw-price-amount">
                  <span className="pw-price-dollar">${plan.price}</span>
                  <span className="pw-price-period">{plan.period}</span>
                </div>
                <div className="pw-price-gst">Per month, plus GST</div>
                <ul className="pw-price-features">
                  {plan.features.map((f, j) => (
                    <li key={j}>
                      <Icons.CheckCircle />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`btn ${
                    plan.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Start free trial
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="pw-section pw-testimonials-bg" id="reviews">
        <div className="pw-section-header">
          <div className="pw-section-label">Trusted by landlords</div>
          <h2 className="pw-section-title">What Kiwi landlords are saying</h2>
          <p className="pw-section-desc">
            Join thousands of NZ property owners who switched to PropWise for a
            better, more affordable experience.
          </p>
        </div>
        <div className="pw-testimonials-grid">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className="pw-testimonial">
                <div className="pw-testimonial-stars">
                  {[...Array(5)].map((_, j) => (
                    <Icons.Star key={j} />
                  ))}
                </div>
                <div className="pw-testimonial-text">"{t.text}"</div>
                <div className="pw-testimonial-author">
                  <div className="pw-testimonial-avatar">{t.initials}</div>
                  <div>
                    <div className="pw-testimonial-name">{t.name}</div>
                    <div className="pw-testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="pw-cta">
        <FadeIn>
          <div className="pw-cta-box">
            <h2>Ready to take control of your rentals?</h2>
            <p>
              Start your free 1-month trial today. No credit card, no contract,
              no risk. Join 18,000+ Kiwi landlords who manage smarter with
              PropWise.
            </p>
            <div className="pw-cta-buttons">
              <a href="#" className="btn btn-gold btn-large">
                Start free trial <Icons.ArrowRight />
              </a>
              <a href="#" className="btn btn-white btn-large">
                Talk to our team
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ─── Footer ─── */}
      <footer className="pw-footer">
        <div className="pw-footer-inner">
          <div className="pw-footer-grid">
            <div className="pw-footer-brand">
              <a href="#" className="pw-logo">
                <div className="pw-logo-icon">P</div>
                PropWise
              </a>
              <p className="pw-footer-desc">
                The smarter, more affordable property management platform built
                for self-managing NZ landlords.
              </p>
            </div>
            <div>
              <div className="pw-footer-col-title">Find Tenants</div>
              <ul className="pw-footer-links">
                <li>
                  <a href="#">Create a listing</a>
                </li>
                <li>
                  <a href="#">Tenant checks</a>
                </li>
                <li>
                  <a href="#">Applications</a>
                </li>
                <li>
                  <a href="#">Open homes</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="pw-footer-col-title">Management</div>
              <ul className="pw-footer-links">
                <li>
                  <a href="#">Rent collection</a>
                </li>
                <li>
                  <a href="#">Agreements</a>
                </li>
                <li>
                  <a href="#">Inspections</a>
                </li>
                <li>
                  <a href="#">Maintenance</a>
                </li>
                <li>
                  <a href="#">Expenses</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="pw-footer-col-title">Resources</div>
              <ul className="pw-footer-links">
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Compliance guide</a>
                </li>
                <li>
                  <a href="#">Healthy Homes</a>
                </li>
                <li>
                  <a href="#">Rent estimator</a>
                </li>
              </ul>
            </div>
            <div>
              <div className="pw-footer-col-title">Company</div>
              <ul className="pw-footer-links">
                <li>
                  <a href="#">About us</a>
                </li>
                <li>
                  <a href="#">Pricing</a>
                </li>
                <li>
                  <a href="#">Contact</a>
                </li>
                <li>
                  <a href="#">Privacy policy</a>
                </li>
                <li>
                  <a href="#">Terms of use</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pw-footer-bottom">
            <span>© 2026 PropWise Ltd. All rights reserved.</span>
            <span>Made in New Zealand 🇳🇿</span>
          </div>
        </div>
      </footer>
    </>
  );
}
