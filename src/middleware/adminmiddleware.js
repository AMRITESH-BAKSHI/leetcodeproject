const User = require("../models/user");
const Client = require("../config/redis");
const jwt=require("jsonwebtoken");
const adminMiddleware= async(req,res,next)=>{
    try{
        const {token}=req.cookies;
        if(!token){
            throw new Error("Token is not present ");

        }

       const payload= jwt.verify(token,process.env.JWTKEY);
    const {_id}=payload;
    if(!_id){
        throw new Error("id is missing");
    }
    const result=await User.findById(_id);
    if(payload.role!='admin'){
        throw new Error("not authorized")
    }

    if(!result){
        throw new Error("user doesnt exists");
    }
    
    // redis ke blocklist mein present toh nhi h?
    const isblocked=await Client.exists(`token:${token}`);
    if(isblocked){
        throw new Error("invalid token");

    }
    req.result=result;


    next();





}


    catch(err){
res.status(401).send(err.message);
    }


}
module.exports=adminMiddleware;