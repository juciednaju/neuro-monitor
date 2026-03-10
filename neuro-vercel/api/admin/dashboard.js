const { getDb } = require('../_db');
const { requireAdmin, getSemanaAtual } = require('../_auth');

module.exports = async (req, res) => {
  const user = requireAdmin(req, res); if (!user) return;
  const sql = getDb();

  const alunos = await sql`SELECT * FROM alunos ORDER BY nome`;
  const fichas = await sql`
    SELECT f.*, a.nome as aluno_nome, a.turma
    FROM fichas f JOIN alunos a ON f.aluno_id = a.id
    ORDER BY f.semana_inicio ASC`;

  const semAtual = getSemanaAtual();
  const comFicha = new Set(fichas.filter(f => f.semana_inicio === semAtual).map(f => f.aluno_id));
  const sem_ficha = alunos.filter(a => !comFicha.has(a.id));

  const ranking = await sql`
    SELECT a.id, a.nome, a.matricula, a.turma, a.curso,
      COUNT(f.id) as total_fichas,
      COALESCE(AVG(f.total),0) as media,
      COALESCE(MAX(f.total),0) as melhor,
      MAX(f.semana_inicio) as ultima_ficha
    FROM alunos a LEFT JOIN fichas f ON a.id = f.aluno_id
    GROUP BY a.id ORDER BY media DESC`;

  const porSemana = {};
  fichas.forEach(f => {
    if (!porSemana[f.semana_inicio]) porSemana[f.semana_inicio] = { count: 0, sum: 0 };
    porSemana[f.semana_inicio].count++;
    porSemana[f.semana_inicio].sum += Number(f.total);
  });

  res.json({
    resumo: {
      total_alunos: alunos.length,
      total_fichas: fichas.length,
      media_geral: fichas.length ? fichas.reduce((s, f) => s + Number(f.total), 0) / fichas.length : 0,
      sem_ficha_semana: sem_ficha.length
    },
    ranking: ranking.map(a => ({ ...a, media: Number(a.media), melhor: Number(a.melhor), total_fichas: Number(a.total_fichas) })),
    fichas: fichas.map(f => ({ ...f, total: Number(f.total), pts_planej: Number(f.pts_planej), pts_discip: Number(f.pts_discip), pts_esforco: Number(f.pts_esforco), pts_consol: Number(f.pts_consol), pts_mindset: Number(f.pts_mindset) })),
    alunos,
    sem_ficha,
    por_semana: Object.entries(porSemana).map(([s, v]) => ({ semana: s, count: v.count, media: v.sum / v.count })).sort((a, b) => a.semana.localeCompare(b.semana))
  });
};
