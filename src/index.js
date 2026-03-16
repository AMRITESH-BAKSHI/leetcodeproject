const express=require('express');
const app=express();
require('dotenv').config();
const main=require('./config/db');
const cookieparser=require('cookie-parser');
const authrouter=require("./routes/userAuth");
app.use(express.json());
app.use(cookieparser());
app.use('/user',authrouter);
const client=require('./config/redis');


const InitializeConnection=async()=>{
    try{
        await Promise.all([main(),client.connect()]);
        console.log('dbconnected');

        app.listen(process.env.PORT,()=>{
        console.log("Server Started at " +process.env.PORT);
})


    }
    catch(err){
console.log("error" + err.message);
    }
}



// main()
// .then(async()=>{


    
//     app.listen(process.env.PORT,()=>{
//  console.log("Server Started at " +process.env.PORT);
// })

// }).catch(err=>console.log("error occurred:"+err));

   InitializeConnection();