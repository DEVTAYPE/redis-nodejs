import express from "express";
import responseTime from "response-time";
import { RedisClient } from "./config/redis.config";

// app
(async () => {
  const app = express();

  const redis = new RedisClient();
  const redisClient = await redis.getRedisClient();

  const PORT = 4000;

  // midddleware
  app.use(express.json());
  app.use(responseTime());

  app.post("/set", async (req, res) => {
    const { key, value, options } = req.body;

    try {
      await redisClient.set(key, value, options);
      res.json({
        message: `La clave "${key}" se guardo con el valor "${value}"`,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al guardar",
        error: JSON.stringify(error),
      });
    }
  });

  app.listen(PORT, () => {
    console.log("Server listening on port: 4000!");
  });
})();
