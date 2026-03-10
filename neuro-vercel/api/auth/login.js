const bcrypt = require('bcryptjs');
const { getDb } = require('../_db');
const { signToken, setCookie } = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { matricula, senha } = req.body;
  if (!matricula || !senha) return res.json({ ok: false, erro: 'Preencha todos os campos.' });

  const sql = getDb();
  const rows = await sql`SELECT * FROM alunos WHERE matricula = ${matricula.trim()}`;
  const aluno = rows[0];
  if (!aluno) return res.json({ ok: false, erro: 'Matrícula não encontrada. Fale com o professor.' });

  const ok = bcrypt.compareSync(senha, aluno.senha_hash);
  if (!ok) return res.json({ ok: false, erro: 'Senha incorreta.' });

  const token = signToken({ id: aluno.id, nome: aluno.nome, role: 'aluno' });
  setCookie(res, token);
  res.json({ ok: true });
};
