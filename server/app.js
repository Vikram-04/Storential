const express = require("express");
const app = express();
const config = require("./utils/config");
const healthRouter = require("./controllers/healthRouter");
const apiRouter = require("./controllers/apiRouter");
app.use(express.json());
app.use("/health", healthRouter);
app.use("/api", apiRouter);
module.exports = app;
