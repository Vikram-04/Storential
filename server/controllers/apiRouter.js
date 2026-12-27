const apiRouter = require("express").Router();
const BUSINESS_TYPES = require("../helpers/BUSINESS_TYPES.json");

// GET /api/business-types/{q=}
apiRouter.get("/business-types", (req, res) => {
  const query = (req.query.q || "").toLowerCase().trim();

  // Return all types grouped by category when no query is provided
  if (!query) {
    const grouped = {};
    for (const t of BUSINESS_TYPES) {
      if (!grouped[t.category]) grouped[t.category] = [];
      grouped[t.category].push(t);
    }
    return res.json({
      total: BUSINESS_TYPES.length,
      results: BUSINESS_TYPES.map((t) => ({
        id: t.id,
        label: t.label,
        icon: t.icon,
        category: t.category,
      })),
      grouped,
    });
  }

  // Return all types that contain query - match label, category and keywords
  const results = BUSINESS_TYPES.filter((t) => {
    if (
      t.label.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query)
    )
      return true;
    for (const k in t.keywords)
      if (k.toLowerCase().includes(query)) return true;
  }).map((t) => ({
    id: t.id,
    label: t.label,
    icon: t.icon,
    category: t.category,
  }));
  res.json({ total: results.length, query, results });
});

module.exports = apiRouter;
