const express = require("express");
const app = express();
const config = require("./utils/config");
const healthRouter = require("./controllers/healthRouter");
app.use(express.json());
app.use("/health", healthRouter);
module.exports = app;
