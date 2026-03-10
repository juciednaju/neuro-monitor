const { signToken, setCookie } = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { senha } = req.body;
  const ADMIN_SENHA = process.env.ADMIN_SENHA || 'admin2024';
  if (senha !== ADMIN_SENHA) return res.json({ ok: false, erro: 'Senha incorreta.' });
  const token = signToken({ id: 0, role: 'admin' });
  setCookie(res, token);
  res.json({ ok: true });
};
