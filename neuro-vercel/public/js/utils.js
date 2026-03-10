// ── Fetch helper ─────────────────────────────────────────────
async function api(url, opts={}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  return res.json();
}

// ── Score label ───────────────────────────────────────────────
function scoreLabel(s) {
  const n = parseFloat(s);
  if (n >= 90) return { color: '#4caf50', label: 'Excelente' };
  if (n >= 70) return { color: '#8bc34a', label: 'Bom' };
  if (n >= 50) return { color: '#f5a800', label: 'Regular' };
  return { color: '#ff7043', label: 'Atenção' };
}

// ── Date fmt ──────────────────────────────────────────────────
function fmtDate(d) {
  if (!d) return '—';
  return new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

// ── Toast ─────────────────────────────────────────────────────
let _tt;
function toast(msg, type = 'ok') {
  document.querySelectorAll('.toast').forEach(e => e.remove());
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${type === 'ok' ? '✅' : '⚠️'}</span><span>${msg}</span>`;
  document.body.appendChild(el);
  clearTimeout(_tt);
  _tt = setTimeout(() => el.remove(), 3500);
}

// ── Logout ────────────────────────────────────────────────────
async function logout() {
  await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
  window.location.href = '/';
}

// ── Sidebar mobile ────────────────────────────────────────────
function toggleSidebar() {
  document.getElementById('sidebar')?.classList.toggle('open');
}

// ── Chart default options ─────────────────────────────────────
const CHART_OPTS = {
  responsive: true, maintainAspectRatio: true,
  plugins: { legend: { labels: { color: '#6b9e7a', font: { family: 'DM Sans', size: 11 } } } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,.05)' }, ticks: { color: '#6b9e7a', font: { size: 10 } } },
    y: { grid: { color: 'rgba(255,255,255,.05)' }, ticks: { color: '#6b9e7a' } }
  }
};

const _charts = {};
function dc(id) { if (_charts[id]) { _charts[id].destroy(); delete _charts[id]; } }
