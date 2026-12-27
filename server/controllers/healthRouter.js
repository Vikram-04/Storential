const healthRouter = require("express").Router();
const config = require("../utils/config");
healthRouter.get("/", (req, res) => {
  res.json({
    status: "ok",
    mapsAPI: config.gmapsAPI ? "configured" : "missing",
    cencusAPI: config.censusAPI ? "configured" : "missing",
    grokAPI: config.grokAPI ? "configured" : "missing",
  });
});
module.exports = healthRouter;
