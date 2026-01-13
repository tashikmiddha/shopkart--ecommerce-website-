const User=require('../models/user')
const Errorhandler=require("../utils/errorhandler")
const catchasyncerror=require("../middleware/catchassyncerror")
const jwt=require('jsonwebtoken')


//check if user is authehticate or not
exports.isauthenticateuser=catchasyncerror(
    async (req,res,next)=>{
        const {token}=req.cookies


        //if no token is provided
        if(!token){
            return next(new Errorhandler("login first to access this resource"))
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        req.user=await User.findById(decoded.id)

        next()
    }
)

//handling user routes
exports.authorizeroles=(...roles)=>{
    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return next (new Errorhandler(`Role ${req.user.role} is not allowed to access this resource`,403))
        }
        next()
    }


}