const { createClient} =require('redis');
const jwt=require("jsonwebtoken");
const client = createClient({
    username: 'default',
    password: process.env.REDISPASS,
    socket: {
        host: process.env.REDISHOST,
        port: 14704
    }
});

client.on('error', err => console.log('Redis Client Error', err));
async function testRedis(){

    await client.connect();
    
    await client.set('foo', 'bar');
    const result = await client.get('foo');
    console.log(result)  // >>> bar
}
    
module.exports=client;
