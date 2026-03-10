const { getDb } = require('../_db');
const { requireAluno, getSemanaAtual, getSemanaFim } = require('../_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const user = requireAluno(req, res); if (!user) return;
  const d = req.body;
  const semanaInicio = getSemanaAtual();
  const semanaFim = getSemanaFim(semanaInicio);
  const sql = getDb();

  const existe = await sql`SELECT id FROM fichas WHERE aluno_id = ${user.id} AND semana_inicio = ${semanaInicio}`;
  if (existe.length) return res.json({ ok: false, erro: 'Você já enviou uma ficha esta semana!' });

  const pts_planej = (d.assunto && d.objetivo && d.recompensa) ? 20 : 0;
  const pts_discip = (d.ambiente ? 10 : 0) + (d.ritual ? 10 : 0);
  const pts_esforco = (d.janela1 ? 10 : 0) + (d.janela2 ? 10 : 0) + (d.janela3 ? 10 : 0);
  const pts_consol = (d.recuperacao && d.ideias) ? 20 : 0;
  const pts_mindset = (d.gentileza && d.gentileza_frase) ? 10 : 0;
  const total = pts_planej + pts_discip + pts_esforco + pts_consol + pts_mindset;

  await sql`INSERT INTO fichas (
    aluno_id, semana_inicio, semana_fim, assunto, objetivo, recompensa, recompensa_outro,
    ambiente, ritual, janela1, janela2, janela3, recuperacao, ideias,
    gentileza, gentileza_frase, obs,
    pts_planej, pts_discip, pts_esforco, pts_consol, pts_mindset, total
  ) VALUES (
    ${user.id}, ${semanaInicio}, ${semanaFim},
    ${d.assunto||null}, ${d.objetivo||null}, ${d.recompensa||null}, ${d.recompensa_outro||null},
    ${!!d.ambiente}, ${!!d.ritual}, ${!!d.janela1}, ${!!d.janela2}, ${!!d.janela3},
    ${!!d.recuperacao}, ${d.ideias||null}, ${!!d.gentileza}, ${d.gentileza_frase||null}, ${d.obs||null},
    ${pts_planej}, ${pts_discip}, ${pts_esforco}, ${pts_consol}, ${pts_mindset}, ${total}
  )`;

  res.json({ ok: true, pontuacao: { pts_planej, pts_discip, pts_esforco, pts_consol, pts_mindset, total } });
};
