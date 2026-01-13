const User=require('../models/user')
const Errorhandler=require("../utils/errorhandler")
const catchasyncerror=require("../middleware/catchassyncerror")
const jwt=require('jsonwebtoken')
const sendemail=require("../utils/sendemail")
const crypto=require("crypto")
const sendtoken=require("../utils/jsttoken")
const cloudinary=require("../config/cloudinary")

// Check if Cloudinary is configured
const isCloudinaryConfigured = 
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET &&
    process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name' &&
    process.env.CLOUDINARY_API_KEY !== 'your_api_key' &&
    process.env.CLOUDINARY_API_SECRET !== 'your_api_secret';

//register a user=> api/v1/register[POST]
exports.registeruser=catchasyncerror(  
    async (req,res,next)=>{
        const {name,email,password}=req.body
        
        // Handle avatar upload to Cloudinary
        let avatarData = {
            public_id: 'avatar_default',
            url: 'https://via.placeholder.com/150'
        };
        
        if (req.file) {
            if (isCloudinaryConfigured) {
                try {
                    const result = await cloudinary.uploader.upload(req.file.buffer.toString('base64'), {
                        folder: 'avatars',
                        resource_type: 'auto'
                    });
                    avatarData = {
                        public_id: result.public_id,
                        url: result.secure_url
                    };
                } catch (error) {
                    console.error('Cloudinary upload error:', error);
                    return next(new Errorhandler('Error uploading avatar to Cloudinary', 500));
                }
            } else {
                // Use base64 data URL
                avatarData = {
                    public_id: 'local_avatar_' + Date.now(),
                    url: `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
                };
            }
        }
        
        const user=await User.create({
            name,email,password,
            avatar: avatarData
        })
        sendtoken(user,200,res)
    }
)


//login a user /api/v1/login[POST]
exports.loginuser=catchasyncerror(
    async (req,res,next)=>{
        const {email,password}=req.body

        //check if the email and password entered by user
        if(!email ||!password){
            return next(new Errorhandler("please enter email & password",400))
        }
        //finding user in database
        const user=await User.findOne({email}).select('+password')

        //if user is not existing in the database
        if(!user){
            return next(new Errorhandler("invalid email or password",401))
        }
        //check if password is correct or not
 
        const ispasswordmatched=await user.comparepassword(password)

        if(!ispasswordmatched){
            return next(new Errorhandler("invalid email or password",401))
        }

        sendtoken(user,200,res)
    }
)

//logout api/v1/logout[get]

exports.logout=catchasyncerror(
    async (req,res,next)=>{
        res.cookie('token',null,{
            expires:new Date(Date.now()),
            httpOnly:true
        })
        res.status(200).json({
            success:true,
            message:"logged out"
        })
    }
)

//get currently logged-in user details /api/v1/me[GET]
exports.getuserprofile=catchasyncerror(
    async (req,res,next)=>{
        const user=await User.findById(req.user.id)
        res.status(200).json({
            success:true,
            user
        })
    }
)


//update or change password /apt/v1/password/update[PUT]
exports.updatepassword=catchasyncerror(
    async (req,res,next)=>{
        const user=await User.findById(req.user.id).select('+password')

        //check previous user password
        const ismatched=await user.comparepassword(req.body.oldpassword)
        if(!ismatched){
            return next(new Errorhandler("old password is incorrect",401))
        }
        user.password=req.body.password

        await user.save()

        sendtoken(user,200,res)
    }
)

//update user profile /api/v1/me/update[put]
exports.updateuserprofile=catchasyncerror(
    async (req,res,next)=>{
        const newuserdata={
            name:req.body.name,
            email:req.body.email
        }
        //update avator: TODO
        const user=await User.findByIdAndUpdate(req.user.id,newuserdata,{
            useFindAndModify:false
        })

        res.status(200).json({
            success:true,
            user
        })

        
    }
)

//admin routes
//get all users /api/v1/admin/users
exports.allusers=catchasyncerror(
    async (req,res,next)=>{
        const user=await User.find()
        res.status(200).json({
            success:true,
            user
        })
    }
)

//get all users /api/v1/admin/users/:id[GET]
exports.getuserdetails=catchasyncerror(
    async (req,res,next)=>{
        const user=await User.findById(req.params.id)

        if(!user){
            return next(new Errorhandler("user does not found",404))
        }
        res.status(200).json({
            success:true,
            user
        })
    }
)


//update user profile by admin /api/v1/admin/update/:id
exports.updateuserbyadmin=catchasyncerror(
    async (req,res,next)=>{
        const newuserdata={
            name:req.body.name,
            email:req.body.email,
            role:req.body.role,

        }
        const user=await User.findByIdAndUpdate(req.params.id,newuserdata,{
            new:true,
            runValidators:true,
            useFindAndModify:false
        })
        res.status(200).json({
            success:true,
            user
        })

    }
)

//delete user by admin /api/v1/admin/update/:id
exports.deleteuserbyadmin=catchasyncerror(
    async (req,res,next)=>{
        const user=await User.findById(req.params.id)

        if(!user){
            return next(new Errorhandler("user does not found",404))
        }
        // remove avator from cloudnary
        user.remove()
        res.status(200).json({
            success:true
        })


    }
)


//forgot password  api/v1/password/forgot
exports.forgotpassword=catchasyncerror(
    async (req,res,next)=>{
        const {email}=req.body
        const user=await User.findOne({email})

        if(!user){
            return next(new Errorhandler("user not found with this email",404))
        }

        const resettoken=await user.getresetpasswordtoken()
        await user.save({validateBeforeSave:false})
        //creating reset password url
        const reseturl=`${req.protocol}://${req.get('host')}/api/password/reset/${resettoken}`

        const message=`your password resettoken is as following: \n\n${reseturl}\n\nif you have not requested this email then ignore it`


        try{
            await sendemail({
                email:user.email,
                subject:"ecommerce password recovery",
                message
            })
            res.status(200).json({
                success:true,
                message:`email sent to${user.email}`
            })


        }
        catch(error){
            user.resetpasswordexpire=undefined
            user.resetpasswordtoken=undefined
            await user.save({validateBeforeSave:false})
            return next(new Errorhandler(error.message,500))

        }



    }
)


//resetpassword api/v1/password/reset/:token
exports.resetpassword=catchasyncerror(
    async (req,res,next)=>{
        const {password,confirmpassword}=req.body
        const resetpasswordtoken=crypto.createHash("sha256").update(req.params.token).digest("hex")
        const user=await User.findOne({
            resetpasswordtoken,
            resetpasswordexpire:{
                $gt:Date.now()
            }
        })
        if(!user){
            return next(new Errorhandler("password reset token is invalid or have been expired",400))
        }
        if(password!==confirmpassword){
            return next(new Errorhandler("password does not match",400))
        }
        user.password=password
        user.resetpasswordexpire=undefined
        user.resetpasswordtoken=undefined

        await user.save()
        sendtoken(user,200,res)


    }
)
