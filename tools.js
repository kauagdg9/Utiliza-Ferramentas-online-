
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-muted: #f1f5f9;
  --text: #0f172a;
  --text-muted: #475569;
  --primary: #2563eb;
  --primary-dark: #1d4ed8;
  --border: #e2e8f0;
  --success: #15803d;
  --danger: #b91c1c;
  --radius: 18px;
  --shadow: 0 14px 40px rgba(15, 23, 42, 0.08);
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
button, input, select, textarea { font: inherit; }

.container {
  width: min(1120px, calc(100% - 32px));
  margin-inline: auto;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255,255,255,.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav-wrapper {
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
}

.brand-mark {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--primary), #7c3aed);
  color: white;
}

.main-nav { display: flex; align-items: center; gap: 24px; }
.main-nav a { color: var(--text-muted); font-weight: 600; }
.main-nav a:hover { color: var(--primary); }

.menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  font-size: 1.5rem;
}

.hero {
  padding: 96px 0 72px;
  background:
    radial-gradient(circle at top left, rgba(37,99,235,.14), transparent 36%),
    radial-gradient(circle at top right, rgba(124,58,237,.14), transparent 30%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.25fr .75fr;
  gap: 48px;
  align-items: center;
}

.eyebrow {
  display: inline-flex;
  padding: 7px 12px;
  border: 1px solid #bfdbfe;
  background: #eff6ff;
  color: #1d4ed8;
  border-radius: 999px;
  font-size: .88rem;
  font-weight: 800;
}

h1, h2, h3 { line-height: 1.15; margin-top: 0; }

h1 {
  font-size: clamp(2.3rem, 6vw, 4.9rem);
  letter-spacing: -0.055em;
  margin: 20px 0;
}

h2 {
  font-size: clamp(1.8rem, 3vw, 2.8rem);
  letter-spacing: -0.035em;
}

.lead {
  font-size: 1.15rem;
  color: var(--text-muted);
  max-width: 720px;
}

.actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 12px;
  border: 1px solid transparent;
  font-weight: 800;
  cursor: pointer;
  transition: .2s ease;
}

.btn-primary { background: var(--primary); color: #fff; }
.btn-primary:hover { background: var(--primary-dark); transform: translateY(-1px); }
.btn-secondary { background: white; border-color: var(--border); }
.btn-secondary:hover { border-color: #94a3b8; }

.hero-card, .card, .tool-panel, .content-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.hero-card { padding: 26px; }
.hero-list { margin: 0; padding-left: 20px; color: var(--text-muted); }

.section { padding: 76px 0; }
.section-muted { background: var(--surface-muted); }

.section-header {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: end;
  margin-bottom: 30px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  padding: 24px;
  transition: .2s ease;
}

.card:hover {
  transform: translateY(-3px);
  border-color: #93c5fd;
}

.card-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: #eff6ff;
  color: var(--primary);
  font-size: 1.25rem;
  margin-bottom: 16px;
}

.card p { color: var(--text-muted); }

.search-box {
  display: flex;
  gap: 10px;
  margin: 24px 0 34px;
}

.search-box input {
  flex: 1;
  min-height: 50px;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 0 16px;
  background: white;
}

.page-hero { padding: 64px 0 30px; }

.breadcrumb {
  font-size: .9rem;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.tool-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 28px;
  align-items: start;
  padding-bottom: 72px;
}

.tool-panel { padding: 28px; }
.sidebar { display: grid; gap: 18px; }
.content-card { padding: 22px; }

.form-grid { display: grid; gap: 16px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

label { font-weight: 700; }

input, select, textarea {
  width: 100%;
  margin-top: 7px;
  border: 1px solid var(--border);
  border-radius: 11px;
  padding: 12px 14px;
  background: white;
  color: var(--text);
}

textarea { min-height: 160px; resize: vertical; }

.result {
  margin-top: 20px;
  padding: 18px;
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.result strong { font-size: 1.15rem; }
.success { color: var(--success); }
.danger { color: var(--danger); }

.copy-row {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 12px;
}

.copy-row input { margin: 0; }

.qr-output {
  display: grid;
  place-items: center;
  min-height: 260px;
  margin-top: 20px;
  border: 1px dashed #94a3b8;
  border-radius: 14px;
  background: white;
}

.qr-output img, .qr-output canvas { max-width: 230px; }

.site-footer {
  background: #0f172a;
  color: #cbd5e1;
  padding: 46px 0 24px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 30px;
}

.footer-grid div:last-child {
  display: flex;
  gap: 20px;
}

.footer-bottom {
  margin-top: 30px;
  padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,.1);
}

.notice {
  padding: 14px 16px;
  border-radius: 12px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e3a8a;
}

.hidden { display: none !important; }

@media (max-width: 900px) {
  .hero-grid, .tool-layout, .grid { grid-template-columns: 1fr; }
  .hero { padding-top: 72px; }
  .sidebar { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 680px) {
  .menu-toggle { display: block; }
  .main-nav {
    display: none;
    position: absolute;
    top: 70px;
    left: 16px;
    right: 16px;
    padding: 18px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: white;
    box-shadow: var(--shadow);
    flex-direction: column;
    align-items: flex-start;
  }
  .main-nav.open { display: flex; }
  .form-row, .sidebar, .footer-grid { grid-template-columns: 1fr; }
  .footer-grid div:last-child { flex-direction: column; gap: 8px; }
  h1 { font-size: 2.7rem; }
}
