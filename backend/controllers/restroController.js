const { configDotenv } = require("dotenv");
const foodModel = require("../models/foodModel");
const restroModel = require("../models/restroModel");
const userModel = require("../models/userModel");

const createRestroController = async (req, res) => {
  try {
    const {
      title,
      time,
      pickup,
      delivery,
      isOpen,
      rating,
      ratingCount,
      code,
    } = req.body;
    const coords = JSON.parse(req.body.coords);
    const imageUrl = req.files?.imageUrl?.[0]?.path;
    const logoUrl = req.files?.logoUrl?.[0]?.path;

    if (!title || !coords || !code) {
      return res.status(500).send({
        success: false,
        message: "please provide title and address code",
      });
    }

    const exsisting = await restroModel.findOne({ code });
    if (exsisting) {
      return res.status(500).send({
        success: false,
        message: "resturant code already exsist",
      });
    }

    const newRestraaunt = new restroModel({
      title,
      imageUrl,
      time,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    });

    await newRestraaunt.save();
    res.status(200).send({
      success: true,
      message: "new restro created successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in create restro api",
      error,
    });
  }
};

const getAllRestroController = async (req, res) => {
  try {
    const resturants = await restroModel.find();
    if (!resturants) {
      return res.status(404).send({
        success: false,
        message: "No resturants available",
      });
    }

    res.status(200).send({
      success: true,
      totalCount: resturants.length,
      resturants,
    });
  } catch (error) {
    console.loog(error);
    res.status(500).send({
      success: false,
      message: "error in get all API",
      error,
    });
  }
};

const getRestroByIdController = async (req, res) => {
  try {
    const restroID = req.params.id;
    if (!restroID) {
      return res.status(404).send({
        success: false,
        message: "please provide restro Id",
      });
    }
    const resturant = await restroModel.findById(restroID);
    if (!resturant) {
      return res.status(404).send({
        success: false,
        message: "Resturant not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "resturant found successfully",
      resturant,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in get restro by id API",
      error,
    });
  }
};

//delete restro controller
const deleteRestroController = async (req, res) => {
  try {
    const restroID = req.params.id;
    if (!restroID) {
      return res.status(404).send({
        success: false,
        message: "please provide restro Id",
      });
    }
    const restro = await restroModel.findById(restroID);
    if (!restro) {
      return res.status(404).send({
        success: false,
        message: "restro not found",
      });
    }
    await userModel.deleteMany({
      userType: "vendor",
      restaurant: restroID,
    });
    await foodModel.deleteMany({ resturant: restroID });
    await restroModel.findByIdAndDelete(restroID);

    res.status(200).send({
      success: true,
      message: "resturant deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in delete restro API",
      error,
    });
  }
};

const updateRestaurantStatusController = async (req, res) => {
  try {

    const restaurant = await restroModel.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).send({
        success: false,
        message: "Restaurant not found"
      });
    }

    restaurant.isOpen = req.body.isOpen;
    restaurant.delivery = req.body.delivery;
    restaurant.pickup = req.body.pickup;

    await restaurant.save();

    res.status(200).send({
      success: true,
      message: "Restaurant updated",
      restaurant
    });

  } catch (error) {
    console.log(error)
    res.status(500).send({
      success: false,
      message: "Error updating restaurant"
    });

  }
}

module.exports = {
  createRestroController,
  getAllRestroController,
  getRestroByIdController,
  deleteRestroController,
  updateRestaurantStatusController,
};
