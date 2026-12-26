require("dotenv").config();
const PORT = process.env.PORT || 5000;
const gmapsAPI = process.env.GMapsAPI;
const censusAPI = process.env.censusAPI;
const grokAPI = process.env.grokAPI;
module.exports = { PORT, gmapsAPI, censusAPI, grokAPI };
