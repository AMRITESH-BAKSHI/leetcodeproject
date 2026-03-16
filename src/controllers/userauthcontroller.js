const User=require("../models/user");
const validate=require('../utils/validater')
const bcrypt=require('bcrypt');
const token=require('jsonwebtoken');
const client=require('../config/redis');
const jwt=require("jsonwebtoken");
require('dotenv').config();
const register= async (req,res)=>{
    try{
        const {firstName,emailId,password}=req.body;
        // validate the data 
        validate(req.body);
        //encrypt the password
        req.body.password=await bcrypt.hash(password,10);
        req.body.role='user'; 
        const user= await User.create(req.body);
        // sign the token
        const tokes=token.sign({_id:user._id,emailId:emailId,role:'user'},process.env.JWTKEY,{expiresIn:3600});
        res.cookie('token',tokes,{maxAge:3600*1000});

        res.status(201).send("user registered successfully");
    }
    catch(err){
        res.status(400).send("error " + err.message);
    }
}


const login=async (req,res)=>{
    try{
        const {emailId,password}=req.body;
        if(!emailId){
            throw new Error("invalid credentials");
        }
        if (!password){
            throw new Error("invalid credential");
        }

        const user=await User.findOne({emailId});
        
    const match=  await  bcrypt.compare(password,user.password);
        if(!match){
            throw new Error("invalid dcredentials");

        }
    
        const tokes=token.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWTKEY,{expiresIn:3600});
        res.cookie('token',tokes,{maxAge:3600*1000});

        res.send("loginc successfull")
    }
    catch(error){
        res.status(401).send("error" + error.message);
    
    }


}

const logout=async (req,res)=>{
    try{
        const {token}=req.cookies;

        const payload=jwt.decode(token);

        await client.set(`token:${token}`,`Blocked`);
        await client.expireAt(`token:${token}`,payload.exp);



        res.cookie("token",null,{expires:new Date(Date.now())});
        res.send("logged out successfully");



        // validate the token
        // redis add krdunge 
        

    }
    catch(err){
        res.status(401).send("error : " + err.message);
    }
}

const adminregister=async (req,res)=>{
    try{
        const {firstName,emailId,password}=req.body;
        // validate the data 
        validate(req.body);
        //encrypt the password
        req.body.password=await bcrypt.hash(password,10);
        req.body.role='admin'; 
        const user= await User.create(req.body);
        // sign the token
        const tokes=token.sign({_id:user._id,emailId:emailId,role:'user'},process.env.JWTKEY,{expiresIn:3600});
        res.cookie('token',tokes,{maxAge:3600*1000});

        res.status(201).send("user registered successfully");
    }
    catch(err){
        res.status(400).send("error " + err.message);
    }

}

module.exports={register,login,logout,adminregister};