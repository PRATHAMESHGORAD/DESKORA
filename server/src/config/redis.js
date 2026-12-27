const Redis = require('ioredis')

const redis=  new Redis(process.env.REDIS_URL,{
    maxRetriesPerRequest: 1,
    retryStrategy: ()=> null,
    lazyConnect: true,
    tls: {},
})

redis.on('connect',()=>console.log('redis connect'));
redis.on('error',(err)=>console.log(`redis error:${err.message}`));

module.exports = redis
