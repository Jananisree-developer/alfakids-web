const MasterOptions = require("./routes/masterDataOptions");

function setUpRoutes(app) {
  app.use("/", MasterOptions);
}

module.exports = setUpRoutes;
