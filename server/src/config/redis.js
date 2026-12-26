const Redis = require('ioredis')

const resdis=  new Redis(process.env.REDIS_URL,{
    maxRetriesPerRequest: 1,
    retryStragery: ()=> null,
    lazyConnect: true,
    tls: {},
})

redis.on('connect',()=>console.log('redis connect'));
redis.on('error',(err)=>console.log(`redis error':${err.message}`));

module.exports = Redis
