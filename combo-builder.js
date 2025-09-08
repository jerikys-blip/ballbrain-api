function authOK(req) {
  const a = req.headers.authorization || "";
  const t = a.startsWith("Bearer ") ? a.slice(7) : "";
  return t && t === process.env.FB_API_KEY;
}

module.exports = async (req, res) => {
  if (!authOK(req)) return res.status(401).json({ error: "No autorizado" });
  if (req.method !== "POST") return res.status(405).json({ error: "POST requerido" });

  const { selections = [] } = (req.body || {});
  if (!Array.isArray(selections) || selections.length === 0) {
    return res.status(400).json({ error: "selections requeridas" });
  }

  const cuota_total = selections.reduce((acc, s) => acc * Number(s.cuota || 1), 1);
  res.status(200).json({ cuota_total });
};
