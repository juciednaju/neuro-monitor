const { getDb } = require('../_db');
const { requireAluno } = require('../_auth');

module.exports = async (req, res) => {
  const user = requireAluno(req, res); if (!user) return;
  const sql = getDb();
  const rows = await sql`SELECT id, nome, matricula, turma, curso FROM alunos WHERE id = ${user.id}`;
  res.json(rows[0]);
};
