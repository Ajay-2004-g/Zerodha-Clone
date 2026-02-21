const { model } = require("mongoose");
const { HoldingSchemas } = require("../schemas/HoldingSchemas");

const HoldingModel = model("holding", HoldingSchemas);

module.exports = HoldingModel;