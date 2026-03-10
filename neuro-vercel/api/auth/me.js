const { verifyToken } = require('../_auth');

module.exports = async (req, res) => {
  const user = verifyToken(req);
  if (!user) return res.json({ logado: false });
  res.json({ logado: true, role: user.role, nome: user.nome || 'Admin', id: user.id });
};
