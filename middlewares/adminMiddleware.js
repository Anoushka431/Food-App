// const userModel = require('../models/userModel')

// module.exports = async(req,res,next)=>{
//     try {
//         const user = await userModel.findById(req.body.id);
//         if(user.usertype !== "admin") {
//             return res.status(401).send({
//                 success:false,
//                 message:"Only Admin Access",
//             });
//         } else {
//             next();
//         }
    
//     } catch (error) {
//         console.log((error));
//         res.status(500).send({
//             success : false,
//             message : 'Un-Authorized ACCESS',
//             error
//         })
        
//     }
// }

const userModel = require("../models/userModel");

module.exports = async (req, res, next) => {
    try {

        // check if req.user exists
        if (!req.user || !req.user.id) {
            return res.status(401).send({
                success: false,
                message: "Unauthorized Access"
            });
        }

        const user = await userModel.findById(req.user.id);

        // check if user exists
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        // check admin
        if (user.usertype !== "admin") {
            return res.status(401).send({
                success: false,
                message: "Admin access only"
            });
        }

        next();

    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            message: "Error in admin middleware",
            error,
        });
    }
};