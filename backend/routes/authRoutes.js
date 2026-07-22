const express = require('express')
const { registerController, loginController } = require('../controllers/authController')
const upload = require('../middleware/multer')

const router = express.Router()

//register - post
router.post(
    '/register',
    upload.single('profile'),
    registerController)

//login -post
router.post('/login', loginController)

module.exports = router