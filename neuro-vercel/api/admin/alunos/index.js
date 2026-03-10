const bcrypt = require('bcryptjs');
const { getDb } = require('../../_db');
const { requireAdmin } = require('../../_auth');

module.exports = async (req, res) => {
  const user = requireAdmin(req, res); if (!user) return;
  if (req.method !== 'POST') return res.status(405).end();
  const { nome, matricula, senha, turma, curso } = req.body;
  if (!nome || !matricula || !senha) return res.json({ ok: false, erro: 'Nome, matrícula e senha são obrigatórios.' });

  const sql = getDb();
  const existe = await sql`SELECT id FROM alunos WHERE matricula = ${matricula.trim()}`;
  if (existe.length) return res.json({ ok: false, erro: 'Matrícula já cadastrada.' });

  const senha_hash = bcrypt.hashSync(senha, 10);
  await sql`INSERT INTO alunos (nome, matricula, senha_hash, turma, curso) VALUES (${nome.trim()}, ${matricula.trim()}, ${senha_hash}, ${turma||null}, ${curso||null})`;
  res.json({ ok: true });
};
