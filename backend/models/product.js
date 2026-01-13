const mongoose=require('mongoose')

const productschema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"please enter product name"],
        trim:true,
        maxLength:[100,"product name can not exceed 100 characters"]
    },
    price:{
        type:Number,
        required:[true,"please enter product price"],
        maxLength:[5,"Product price cannot exceed 5 characters"],
        default:0.0
   
    },
    description:{
        type:String,
        required:[true,"please enter product description"]

    },
    ratings:{
        type:Number,
        default:0

    },
    images:[
        {
            public_id:{
                type:String,
                required:true
            },
            url:{
                type:String,
                required:true
            }
        }

    ],
    category:{
        type:String,
        required:[true,"please select category for this product"],
        enum:{
            values:[
                'Electronics',
                'Cameras',
                'Laptop',
                'Home',
                'Clothes/Shoes',
                'Accessories',
                'Headphones',
                'Food',
                'Sports',
                'Outdoor',
                'Beauty/Health'

            ],
            message:"please select correct product category"

        }

    },
    seller:{
        type:String,
        required:[true,"please enter the product seller name"]
  
    },
    stock:{
        type:Number,
        required:[true,"please enter product stock"],
        maxLength:[5,"Product price cannot exceed 5 characters"],
        default:0

    },
    numberofreviews:{
        type:Number,
        default:0

    },
    reviews:[
        {
            user:{
                type:mongoose.Schema.ObjectId,
                ref:'user',
                required:true
            },
            name:{
                type:String,
                required:true
            },
            rating:{
                type:Number,
                required:true
            },
            comment:{
                type:String,
                required:true
            }
        }
    ],
    createdat:{
        type:Date,
        dafault:Date.now
     
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:false
    }
})

module.exports =mongoose.model('product',productschema)