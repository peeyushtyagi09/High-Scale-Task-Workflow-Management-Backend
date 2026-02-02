const { createClient } = require("redis");
const redisUrl = require("./env");

const redisClient = createClient({
    url: redisUrl,
});

redisClient.on("connect", () => {
    console.log("Redis connected");
});

redisClient.on("error", (err) => {
    console.error("redis error", err);
});

const connectRedis = async () => {
    await redisClient.connect();
};

module.exports = {
    redisClient, 
    connectRedis,
}