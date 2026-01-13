const sendtoken=(user,statuscode,res)=>{

    //create jwt token
    const token=user.getJwtToken()

    //options for cookie
    const options={
        expires:new Date(
            Date.now() +process.env.COOKIE_EXPIRE_TIME*24*60*60*1000
        ),
        httpOnly:true
    }

    res.status(statuscode).cookie('token',token,options).json({
        success:true,
        token,
        user
    })
}

module.exports=sendtoken