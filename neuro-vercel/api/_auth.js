const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'neuro_secret_2024';
const COOKIE = 'neuro_token';

function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

function verifyToken(req) {
  try {
    const cookie = parseCookies(req)[COOKIE];
    if (!cookie) return null;
    return jwt.verify(cookie, SECRET);
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const list = {};
  const rc = req.headers.cookie;
  if (!rc) return list;
  rc.split(';').forEach(c => {
    const [k, ...v] = c.split('=');
    list[k.trim()] = decodeURIComponent(v.join('='));
  });
  return list;
}

function setCookie(res, token) {
  res.setHeader('Set-Cookie',
    `${COOKIE}=${token}; HttpOnly; Path=/; Max-Age=${7*24*3600}; SameSite=Lax`);
}

function clearCookie(res) {
  res.setHeader('Set-Cookie',
    `${COOKIE}=; HttpOnly; Path=/; Max-Age=0`);
}

function requireAluno(req, res) {
  const user = verifyToken(req);
  if (!user || user.role !== 'aluno') {
    res.status(401).json({ ok: false, erro: 'Não autorizado' });
    return null;
  }
  return user;
}

function requireAdmin(req, res) {
  const user = verifyToken(req);
  if (!user || user.role !== 'admin') {
    res.status(401).json({ ok: false, erro: 'Não autorizado' });
    return null;
  }
  return user;
}

function getSemanaAtual() {
  const hoje = new Date();
  const dia = hoje.getDay();
  const mon = new Date(hoje);
  mon.setDate(hoje.getDate() - (dia === 0 ? 6 : dia - 1));
  return mon.toISOString().split('T')[0];
}

function getSemanaFim(ini) {
  const d = new Date(ini + 'T12:00:00');
  d.setDate(d.getDate() + 6);
  return d.toISOString().split('T')[0];
}

module.exports = { signToken, verifyToken, setCookie, clearCookie, requireAluno, requireAdmin, getSemanaAtual, getSemanaFim };
