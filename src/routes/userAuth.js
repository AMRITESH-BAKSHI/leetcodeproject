const express=require("express");
const userMiddleware=require('../middleware/usermiddleware')
const adminMiddleware=require('../middleware/adminmiddleware')
const authRouter=express.Router();
const jwt=require("jsonwebtoken");
const {register,login,logout,adminregister}=require('../controllers/userauthcontroller');
// register
authRouter.post('/register',register);
//login
authRouter.post('/Login',login);
//logout
authRouter.post('/Logout',userMiddleware,logout);

// admin register
authRouter.post('/admin/register',adminMiddleware,adminregister);

// getprofile
// authRouter.get("getProfile",getProfile);




module.exports=authRouter;
