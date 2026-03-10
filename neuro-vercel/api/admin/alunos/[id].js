const bcrypt = require('bcryptjs');
const { getDb } = require('../../_db');
const { requireAdmin } = require('../../_auth');

module.exports = async (req, res) => {
  const user = requireAdmin(req, res); if (!user) return;
  const sql = getDb();
  const id = req.query.id;

  if (req.method === 'PUT') {
    const { nome, turma, curso, senha } = req.body;
    if (senha && senha.length >= 4) {
      const senha_hash = bcrypt.hashSync(senha, 10);
      await sql`UPDATE alunos SET nome=${nome}, turma=${turma||null}, curso=${curso||null}, senha_hash=${senha_hash} WHERE id=${id}`;
    } else {
      await sql`UPDATE alunos SET nome=${nome}, turma=${turma||null}, curso=${curso||null} WHERE id=${id}`;
    }
    return res.json({ ok: true });
  }

  if (req.method === 'DELETE') {
    await sql`DELETE FROM fichas WHERE aluno_id = ${id}`;
    await sql`DELETE FROM alunos WHERE id = ${id}`;
    return res.json({ ok: true });
  }

  res.status(405).end();
};
