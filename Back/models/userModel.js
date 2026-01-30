const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  favorites : {type: Array},
  cart : {type:Array}
});

module.exports = mongoose.model("Customers", userSchema);
