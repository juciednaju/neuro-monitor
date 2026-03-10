const { getDb } = require('../_db');
const { requireAluno } = require('../_auth');

module.exports = async (req, res) => {
  const user = requireAluno(req, res); if (!user) return;
  const sql = getDb();
  const fichas = await sql`SELECT * FROM fichas WHERE aluno_id = ${user.id} ORDER BY semana_inicio ASC`;
  if (!fichas.length) return res.json({ fichas: [], stats: null });

  const avg = k => fichas.reduce((s, f) => s + Number(f[k]), 0) / fichas.length;
  const stats = {
    total_fichas: fichas.length,
    media_geral: avg('total'),
    melhor: Math.max(...fichas.map(f => Number(f.total))),
    menor: Math.min(...fichas.map(f => Number(f.total))),
    consistencia: Math.round(fichas.filter(f => Number(f.total) >= 70).length / fichas.length * 100),
    media_cats: {
      planej: avg('pts_planej'), discip: avg('pts_discip'),
      esforco: avg('pts_esforco'), consol: avg('pts_consol'), mindset: avg('pts_mindset')
    },
    evolucao: fichas.map(f => ({
      semana: f.semana_inicio, total: Number(f.total),
      pts_planej: Number(f.pts_planej), pts_discip: Number(f.pts_discip),
      pts_esforco: Number(f.pts_esforco), pts_consol: Number(f.pts_consol), pts_mindset: Number(f.pts_mindset)
    }))
  };
  res.json({ fichas, stats });
};
