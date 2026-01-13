const mongoose=require("mongoose")
const validator=require("validator")
const bcrypt=require("bcryptjs")
const jwt=require('jsonwebtoken')
const crypto=require("crypto")
const userschema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'please enter the name'],
        maxLength:[30,'your name cannot exceed 30 characters']
    },
    email:{
        type:String,
        required:[true,'please enter the email'],
        unique:true,
        validate:[validator.isEmail,"please enter a valid email"]

    },
    password:{
        type:String,
        required:[true,"please enter the password"],
        minLength:[6,"your password must be longer than 6 characters"],
        select:false
    },
    avatar:{
            public_id:{
                type:String,
                required:true
            },
            url:{
                type:String,
                required:true
            }
        },
    role:{
        type:String,
        default:'user'

    },
    createdat:{
        type:Date,
        default:Date.now
    },
    resetpasswordtoken:String,
    resetpasswordexpire:Date
})
//pawword encryption
userschema.pre('save',async function (){
    if(!this.isModified('password')){
        return ;
    }

    this.password=await bcrypt.hash(this.password,10)
})

//jsonwebtoken
userschema.methods.getJwtToken=function (){
    return jwt.sign({id:this.id},process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPRESS_TIME
    })
}

//compare user password
userschema.methods.comparepassword=async function(enteredpassword){
    return await bcrypt.compare(enteredpassword,this.password)
}

//generate password reset token
userschema.methods.getresetpasswordtoken=async function(){
    const resettoken=crypto.randomBytes(20).toString('hex')

    //hash and set to resetpasswordtoken
    this.resetpasswordtoken=crypto.createHash('sha256').update(resettoken).digest('hex')

    this.resetpasswordexpire=Date.now()+30*60*1000
    return resettoken
}

module.exports =mongoose.model('user',userschema)

