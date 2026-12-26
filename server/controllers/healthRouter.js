const healthRouter = require("express").Router();
const config = require("../utils/config");
healthRouter.get("/", (req, res) => {
  res.json({
    status: "ok",
    mapsAPI: config.gmapsAPI ? "configured" : "missing",
    cencusAPI: config.gmapsAPI ? "configured" : "missing",
    grokAPI: config.gmapsAPI ? "configured" : "missing",
  });
});
module.exports = healthRouter;
