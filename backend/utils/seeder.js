const Product =require("../models/product")
const dotenv=require('dotenv')
const connectdatabase=require("../config/database")


//importing to dummy data
const productdata=require("../data/product.json")


dotenv.config({
    path:"backend/config/config.env"
})

connectdatabase()


const insertproducts= async ()=>{
    try{
        await Product.deleteMany()
        console.log("products are deleted");

        await Product.insertMany(productdata)
        console.log("all products added")
        process.exit(1)
 
    }catch(error){
        console.log("error.message");
        process.exit(1)

    }
}

insertproducts()
