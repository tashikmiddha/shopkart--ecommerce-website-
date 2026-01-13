const Errorhandler=require("../utils/errorhandler")

module.exports=(err,req,res,next)=>{
    err.statusCode=err.statusCode ||500
    err.message=err.message || "internal server error"

    if(process.env.NODE_ENV==="DEVELOPMENT")
    {
        //wrong mongoose id
        if(err.name=='CastError')
        {
            const message=`resource not found .invalid: ${err.path}`

            err=new Errorhandler(message,400)

        }
        //handling mongoose validation error
        if(err.name=="ValidationError")
        {
            const message=Object.values(err.errors).map(value=>value.message)
            err=new Errorhandler(message,400)
        }

        res.status(err.statusCode).json({
            success:false,
            error:err,
            errmessage:err.message,
            stack:err.stack
        })
    }
    if(process.env.NODE_ENV==="PRODUCTION")
    {
        
        let error={...err}
        error.message=err.message

        if(err.name=='CastError')
        {
            const message=`resource not found .invalid: ${err.path}`

            error=new Errorhandler(message,400)
            
        }
        //handling mongoose validation error
        if(err.name=="ValidationError")
        {
            const message=Object.values(err.errors).map(value=>value.message)
            err=new Errorhandler(message,400)
        }
        res.status(err.statusCode).json({
            success:false,
            error:error.message || " internal server error"

        })
    }
}