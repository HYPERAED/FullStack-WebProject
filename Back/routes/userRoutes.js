const express = require("express");
const router = express.Router();
const userController = require("../controllers/userControllers");

router.get("/get", userController.testedGetUserByEmail);
router.post("/", userController.testedCreateUser);
router.post("/signin", userController.testedSignInUser);
router.delete("/:email", userController.testedDeleteUser);
router.put("/update", userController.updateUserArrays);

module.exports = router;
