const {
  createCategoryController,
  getAllCategoryController,
  updateCategoryController,
  deleteCategoryController,
  getCategoryController,
} = require("../controllers/categoryController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require('../middleware/multer');

const express = require("express");
const router = express.Router();

//create category - post
router.post(
  "/create",
  authMiddleware,
  adminMiddleware,
  upload.single("image"),
  createCategoryController,
);

//get all - get
router.get("/getAll", getAllCategoryController);

//get by id - get
router.get("/get/:id", getCategoryController);

//update category - put
router.put(
  "/update/:id",
  authMiddleware,
  adminMiddleware,
  updateCategoryController,
);

//delete ctegory - delete
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteCategoryController,
);

module.exports = router;
