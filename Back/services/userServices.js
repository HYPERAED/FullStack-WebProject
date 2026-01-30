const User = require("../models/userModel");
const bcrypt = require("bcryptjs");


async function createUser(newUser) {
  const hashedPassword = bcrypt.hashSync(newUser.password, 10);
  const user = new User({ ...newUser, password: hashedPassword });
  return await user.save();
}

async function deleteUser(email) {
  return await User.findOneAndDelete({ email });
}

async function findUserByEmail(email) {
  return await User.findOne({ email });
}

async function updateUserArrays(email, updates) {// updates is an object: { favorites?, cart? }
  return await User.findOneAndUpdate(
    { email },
    { $set: updates }, // <-- must use $set
    { new: true }
  );
}



module.exports = { createUser, deleteUser, findUserByEmail, updateUserArrays };