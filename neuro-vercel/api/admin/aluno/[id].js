const { getDb } = require('../../_db');
const { requireAdmin } = require('../../_auth');

module.exports = async (req, res) => {
  const user = requireAdmin(req, res); if (!user) return;
  const sql = getDb();
  const id = req.query.id;
  const rows = await sql`SELECT id, nome, matricula, turma, curso, criado_em FROM alunos WHERE id = ${id}`;
  if (!rows.length) return res.json({ ok: false, erro: 'Aluno não encontrado' });
  const fichas = await sql`SELECT * FROM fichas WHERE aluno_id = ${id} ORDER BY semana_inicio ASC`;
  res.json({
    aluno: rows[0],
    fichas: fichas.map(f => ({ ...f, total: Number(f.total), pts_planej: Number(f.pts_planej), pts_discip: Number(f.pts_discip), pts_esforco: Number(f.pts_esforco), pts_consol: Number(f.pts_consol), pts_mindset: Number(f.pts_mindset) }))
  });
};
