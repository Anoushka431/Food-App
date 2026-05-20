// const JWT = require('jsonwebtoken')

// module.exports = async(req,res,next)=>{
//     try {
//         // get token
//         const token = req.headers["authorization"].split(" ")[1]
//         JWT.verify(token, process.env.JWT_SECRET,(err,decode) =>{
//             if(err){
//                 return res.status(401).send({
//                     success:false,
//                     message:'Un-Authorize User'
//                 })
//             }else{
//                 req.userId = decode.id;
//                 next();
//             }
//         })
    
//     } catch (error) {
//         console.log((error));
//         res.status(500).send({
//             success : false,
//             message : 'Please provide Auth Token',
//             error
//         })
        
//     }
// }
const JWT = require('jsonwebtoken')

module.exports = async(req,res,next) => {
    try {

        const token = req.headers.authorization

        if(!token){
            return res.status(401).send({
                success:false,
                message:"Unauthorized Access"
            })
        }

        JWT.verify(token.split(" ")[1], process.env.JWT_SECRET, (err,decode) => {

            if(err){
                return res.status(401).send({
                    success:false,
                    message:"Auth Failed"
                })
            }

            req.user = decode
            next()
        })

    } catch (error) {
        console.log(error)

        res.status(500).send({
            success:false,
            message:"Error in auth middleware",
            error
        })
    }
}