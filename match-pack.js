function authOK(req) {
  const a = req.headers.authorization || "";
  const t = a.startsWith("Bearer ") ? a.slice(7) : "";
  return t && t === process.env.FB_API_KEY;
}

module.exports = async (req, res) => {
  if (!authOK(req)) return res.status(401).json({ error: "No autorizado" });
  const { match_id } = req.query;
  if (!match_id) return res.status(400).json({ error: "match_id requerido" });

  const fixture = { match_id, local: "Equipo A", visitante: "Equipo B", fecha: "2025-11-03" };
  const referee = { nombre: "Árbitro X", tarjetas_promedio: 4.9, corners_promedio: 10.1 };
  const lineups = { probables: true };
  const odds = { moneyline: { "1": 1.95, "X": 3.40, "2": 3.90 } };

  res.status(200).json({ fixture, referee, lineups, odds });
};
