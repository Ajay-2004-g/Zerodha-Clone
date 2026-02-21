const mongoose = require("mongoose");
const registerSchema = require("../schemas/Register");

const RegisterModel = mongoose.model("Register", registerSchema);

module.exports = RegisterModel;