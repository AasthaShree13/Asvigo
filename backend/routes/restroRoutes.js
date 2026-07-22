const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { createRestroController, getAllRestroController, getRestroByIdController, deleteRestroController, updateRestaurantStatusController } = require('../controllers/restroController');
const upload = require('../middleware/multer');
const vendorMiddleware = require('../middleware/vendorMiddleware');
const router = express.Router();

//create restro - post (admin only)
router.post(
    '/createRestro',
    authMiddleware,
    adminMiddleware,
    upload.fields([
        { name: "imageUrl", maxCount: 1 },
        { name: "logoUrl", maxCount: 1 }
    ]),
    createRestroController);

//get all restro - get
router.get('/getAll', getAllRestroController);

//get restro by id -get
router.get('/get/:id', getRestroByIdController);

//delete restro - delete (admin only)
router.delete('/deleteRestro/:id', authMiddleware, adminMiddleware, deleteRestroController);

//update restro status
router.put('/updateStatus/:id', authMiddleware, vendorMiddleware, updateRestaurantStatusController);

module.exports = router;