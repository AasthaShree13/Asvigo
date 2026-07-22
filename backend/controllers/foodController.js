const categoryModel = require("../models/categoryModel");
const foodModel = require("../models/foodModel");
const orderModel = require("../models/orderModel");
const restroModel = require("../models/restroModel");


//create food
const createFoodController = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      foodTags,
      categoryName,
      code,
      isAvailable,
    } = req.body;
    let imgUrl = null;
    if (req.file) {
      imgUrl = req.file.path;
    }
    const resturant = req.vendorUser.restaurant;
    if (!title || !price) {
      return res.status(500).send({
        success: false,
        message: "please provide food title, description, and price",
      });
    }
    let category = null;
    if (categoryName) {
      category = await categoryModel.findOne({ title: categoryName });
      if (!category) {
        return res.status(404).send({
          success: false,
          message: "category not exsist, you can add food without category"
        })
      }
    }
    const newFood = new foodModel({
      title,
      description,
      price,
      imgUrl: imgUrl || null,
      foodTags,
      category: category ? category._id : null,
      code,
      isAvailable,
      resturant,

    });

    await newFood.save();
    await restroModel.findByIdAndUpdate(resturant, {
      $addToSet: { foods: newFood._id },
    },
      { new: true }
    );
    res.status(201).send({
      success: true,
      message: "new food created",
      newFood,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in create food API",
      error,
    });
  }
};

//get all food
const getAllFoodController = async (req, res) => {
  try {
    const foods = await foodModel.find({}).populate('category').populate('resturant');
    if (!foods) {
      return res.status(404).send({
        success: false,
        message: "no food found",
      });
    }

    res.status(200).send({
      success: true,
      foodCount: foods.length,
      foods,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get all food API",
      error,
    });
  }
};

//get single food by id
const getFoodByIdController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(500).send({
        success: false,
        message: "please provide food id in params",
      });
    }
    const food = await foodModel.findById(foodId).populate("category").populate("resturant");
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "food not found",
      });
    }
    res.status(200).send({
      success: true,
      message: "food found",
      food,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get food API",
      error,
    });
  }
};

//get by restro
const getFoodByRestroController = async (req, res) => {
  try {
    const restoId = req.params.id;
    if (!restoId) {
      return res.status(500).send({
        success: false,
        message: "please provide restro id in params",
      });
    }
    const foods = await foodModel.find({ resturant: restoId }).populate("resturant").populate("category");
    if (!foods) {
      return res.status(404).send({
        success: false,
        message: "food not found",
      });
    }
    res.status(200).send({
      success: true,
      foodCount: foods.length,
      message: "food based on restro found",
      foods,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get food API",
      error,
    });
  }
};

//get food by category
const getFoodByCategoryCOntroller = async (req, res) => {
  try {
    const catId = req.params.id;
    if (!catId) {
      return res.status(500).send({
        success: false,
        message: "please provide category id in params",
      });
    }
    const food = await foodModel.find({ category: catId }).populate("category", "title").populate("resturant");
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "food not found",
      });
    }
    res.status(200).send({
      success: true,
      foodCount: food.length,
      message: "food based on category found",
      food,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get food API",
      error,
    });
  }
};

//update food by id
const updateFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(500).send({
        success: false,
        message: "please provide food id in params",
      });
    }
    const food = await foodModel.findById(foodId);
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "food not found",
      });
    }
    if (String(food.resturant) !== String(req.vendorUser.restaurant)) {
      return res.status(403).send({
        success: false,
        message: "not allowed to update this food item",
      });
    }
    const data = { ...req.body };



    if (req.file) {
      data.imgUrl = req.file.path;
    }
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("FOOD ID:", foodId);

    const updatedFood = await foodModel.findByIdAndUpdate(
      foodId,
      data,
      { new: true },
    );
    await updatedFood.save();
    console.log(updatedFood);
    res.status(200).send({
      success: true,
      message: "food details updated",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get food API",
      error,
    });
  }
};

//delete food
const deleteFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(500).send({
        success: false,
        message: "please provide food is in params",
      });
    }
    const food = await foodModel.findById(foodId);
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "food not found",
      });
    }
    if (String(food.resturant) !== String(req.vendorUser.restaurant)) {
      return res.status(403).send({
        success: false,
        message: "not allowed to delete this food item",
      });
    }
    await restroModel.findByIdAndUpdate(food.resturant, {
      $pull: { foods: food._id },
    });
    await foodModel.findByIdAndDelete(foodId);
    res.status(200).send({
      success: true,
      message: "food item deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get food API",
      error,
    });
  }
};






module.exports = {
  createFoodController,
  getAllFoodController,
  getFoodByIdController,
  getFoodByRestroController,
  getFoodByCategoryCOntroller,
  updateFoodController,
  deleteFoodController,
};
