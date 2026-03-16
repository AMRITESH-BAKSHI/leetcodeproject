const mongoose=require('mongoose');
const {Schema}=mongoose;


const userSchema=new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20
    },
    LastName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        immutable:true,
    }
,
    age:{
        type:Number,
        min:6,
        max:50,
    }
,
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    problemSolved:{
        type:[String],

    },
    password:{
        type:String,
        required:true,
    }

},{timestamps:true})



const User=mongoose.model("user",userSchema);

module.exports=User;