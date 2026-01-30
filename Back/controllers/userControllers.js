const userService = require("../services/userServices");
const bcrypt = require("bcryptjs");

async function testedGetUserByEmail(req, res) {
  try {
    const { email } = req.query; // get email from query params
    if (!email) return res.status(400).json({ error: "Email is required" });

    const user = await userService.findUserByEmail(email);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Return user data (cart and favorites included)
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      favorites: user.favorites || [],
      cart: user.cart || []
    });
  } catch (e) {
    res.status(500).json({ error: "Failed to get user" });
  }
}

async function testedCreateUser(req, res) {
  try {
    const { name, email, password } = req.body;

    const user = await userService.createUser({ name, email, password });
    res.json(user);
  } catch (e) {
    if (e.code === 11000) {// Duplicate key error (email already exists)
      return res.status(400).json({ error: "Account already exists" });
    }
    res.status(500).json({ error: "Failed to create user" });
  }
}

async function testedDeleteUser(req, res) {
  const deleted = await userService.deleteUser(req.params.email);
  if (!deleted) return res.status(404).json({ error: "User not found" });
  res.json({ message: "User deleted", user: deleted });
}

async function testedSignInUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "All fields required" });
    }

    const user = await userService.findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      favorites : user.favorites || [],
      cart : user.cart || []
    });
  } catch (e) {
    res.status(500).json({ error: "Sign in failed" });
  }
}

async function updateUserArrays(req, res) {
  try {
    const { email, favorites, cart } = req.body;

    const updates = {};
    if (Array.isArray(favorites)) updates.favorites = favorites;
    if (Array.isArray(cart)) updates.cart = cart;

    const updatedUser = await userService.updateUserArrays(email, updates);
    if (!updatedUser) return res.status(404).json({ error: "User not found" });

    res.json({ message: "User updated", user: updatedUser });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to update user" });
  }
}



module.exports = {
  testedCreateUser,
  testedDeleteUser,
  testedSignInUser,
  updateUserArrays,
  testedGetUserByEmail
};
