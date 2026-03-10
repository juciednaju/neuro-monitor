const { clearCookie } = require('../_auth');

module.exports = async (req, res) => {
  clearCookie(res);
  res.json({ ok: true });
};
