const express = require("express");
const {
  getUserController,
  updateUserController,
  resetPasswordController,
  updatePasswordContrroller,
  deleteUserController,
  getAllUserController,
} = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");
const router = express.Router();

//get user - get
router.get("/getUser", authMiddleware, getUserController);

//get all - get
router.get("/getAll", authMiddleware, adminMiddleware, getAllUserController);

//update user - put
router.put("/updateUser", authMiddleware, updateUserController);

//update password - post
router.post("/updatePassword", authMiddleware, updatePasswordContrroller);

//reset password - post
router.post("/resetPassword", resetPasswordController);

//delete user
router.delete("/deleteUser", authMiddleware, deleteUserController);

module.exports = router;
