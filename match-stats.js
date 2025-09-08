function authOK(req) {
  const a = req.headers.authorization || "";
  const t = a.startsWith("Bearer ") ? a.slice(7) : "";
  return t && t === process.env.FB_API_KEY;
}

module.exports = async (req, res) => {
  if (!authOK(req)) return res.status(401).json({ error: "No autorizado" });
  const { team_id } = req.query;
  if (!team_id) return res.status(400).json({ error: "team_id requerido" });

  const stats = {
    last5_matches: [
      { rival: "R1", resultado: "2-1" },
      { rival: "R2", resultado: "1-1" },
      { rival: "R3", resultado: "0-2" },
      { rival: "R4", resultado: "3-0" },
      { rival: "R5", resultado: "2-2" }
    ]
  };
  res.status(200).json(stats);
};
