const apiRouter = require("express").Router();
const BUSINESS_TYPES = require("../helpers/BUSINESS_TYPES.json");
apiRouter.get("/business-types", (req, res) => {
  const grouped = {};
  for (const t of BUSINESS_TYPES) {
    if (!grouped[t.category]) grouped[t.category] = [];
    grouped[t.category].push(t);
  }
  res.json({ BUSINESS_TYPES, grouped, total: BUSINESS_TYPES.length });
});
module.exports = apiRouter;
