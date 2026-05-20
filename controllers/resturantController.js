//Create Resturant
const resturantModel = require("../models/resturantModel");
const createResturantController = async(req,res) => {
    try {
        const {title,imageUrl,foods,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords} = req.body; 
        //validation
        if(!title || !coords) {
            return res.status(400).send({
                success : false,
                message : "Please provide title and address",
            });
        }
        const newResturant = new resturantModel({title,imageUrl,foods,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords}) 

        await newResturant.save();

        res.status(201).send({
            success : true,
            message: "New Resturant Created successfully",
        });
    } catch (error) {
        console.log("ERROR 👉", error.message);
        res.status(400).send({
            success: false,
            message: 'Error in Create Resturant api',
            error: error.message   // ✅ show real issue
        });
    }
};


//Get all resturants
const getAllResturantController = async(req,res) => {
    try {
        const resturants = await resturantModel.find({})
        if(!resturants){
            return  res.status(404).send({
                success : false,
                message : 'No resturant available'
            })
        }
        res.status(200).send({
            success : true,
            totalCount : resturants.length,
            resturants
        })
    } catch (error) {
        console.log("ERROR 👉", error.message);
        res.status(400).send({
            success: false,
            message: 'Error in get all Resturant api',
            error: error.message   // ✅ show real issue
        });
}
}


//GET RESTURANT BY ID
const getResturantByIdController = async(req,res) => {
    try {
        const resturantId = req.params.id;
        if(!resturantId) {
            return res.status(404).send({
                success: false,
                message : "please provide resturant ID",
            });
        }
        //find resturant
        const resturant = await resturantModel.findById(resturantId);
        if(!resturant) {
            return res.status(404).send({
                success: false,
                message : "no resturant found",
            });
        }
        res.status(200).send({
            success:true,
            resturant,
        });
    } catch (error) {
        console.log("ERROR 👉", error.message);
        res.status(400).send({
            success: false,
            message: 'Error in get all Resturant api',
            error: error.message   // ✅ show real issue
        });
    }
};


//DELETE RESTURANT
const deleteResturantController = async(req,res) => {
    try {
        const resturantId = req.params.id
        if(!resturantId){
            return res.status(404).send({
                success: false,
                message:'Please provide Resturant ID'
            })
        }
        if(!resturantId){
            return res.status(404).send({
                success: false,
                message:'No Resturant Found'
            })
        }
        await resturantModel.findByIdAndDelete(resturantId)
        res.status(200).send({
            success:true,
            message:'Resturant Deleted Successfully',
        });
    } catch (error) {
        console.log("ERROR 👉", error.message);
        res.status(400).send({
            success: false,
            message: 'Error in delete Resturant api',
            error: error.message   // ✅ show real issue
        });
    }
};
module.exports = {createResturantController , getAllResturantController
,getResturantByIdController , deleteResturantController};