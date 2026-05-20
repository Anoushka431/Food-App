const express = require('express')

const authMiddleware = require('../middlewares/authMiddleware');
const { createResturantController, getAllResturantController, getResturantByIdController, deleteResturantController } = require('../controllers/resturantController');


const router = express.Router()

//routes
//Create resturant || POST
router.post('/create', authMiddleware, createResturantController);

//Get all resturants || GET
router.get('/getAll', getAllResturantController);

//Get resturant by ID || GET
router.get('/get/:id', getResturantByIdController);

//Delete Resturant || DELETE
router.delete('/delete/:id',authMiddleware, deleteResturantController);

module.exports = router;