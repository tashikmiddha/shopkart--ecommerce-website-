const mongoose =require('mongoose')

const connectdatabase=()=>{
    mongoose.connect(process.env.DB_LOCAL_URL,{
    }).then(con=>{
        console.log("mongodb database connected with host");
      
    })
}

module.exports=connectdatabase