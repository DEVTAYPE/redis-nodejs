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

  app.post("/set", async (req, res) => {
    const { key, value, options } = req.body;

    /* 
    OPTIONS:

    XX
    NX
    XE
    EX
    */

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

  app.delete("/delete/:key", async (req, res) => {
    const { key } = req.params;

    try {
      const valExists = await redisClient.exists(key);

      if (!valExists) {
        return res.status(404).json({
          message: "Elemento no disponible",
        });
      }

      const val = await redisClient.del(key);

      if (val === 1) {
        res.json({
          message: `La clave ${key} fue eliminado correctamente`,
          value: val,
        });
        return;
      }

      res.json({
        message: `La clave ${key} no existe`,
        value: val,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al obtener",
        error: JSON.stringify(error),
      });
    }
  });

  // HASH
  app.post("/hash", async (req, res) => {
    const { key, field, value } = req.body;

    try {
      const val = await redisClient.hSet(key, field, value);

      res.json({
        message: `La clave ${key} fue guardada`,
        value: val,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al guardar",
        error: JSON.stringify(error),
      });
    }
  });

  app.delete("/hash/:key", async (req, res) => {
    const { key } = req.params;

    try {
      const val = await redisClient.del(key);

      res.json({
        message: `La clave ${key} fue guardada`,
        value: val,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al guardar",
        error: JSON.stringify(error),
      });
    }
  });

  app.get("/hash/:key", async (req, res) => {
    const { key } = req.params;

    try {
      const val = await redisClient.hGetAll(key);

      res.json({
        message: `La clave ${key} fue guardada`,
        value: val,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al guardar",
        error: JSON.stringify(error),
      });
    }
  });

  // Listas
  app.post("/list", async (req, res) => {
    const { key, values, direction } = req.body;

    try {
      if (direction === "left") {
        await redisClient.lPush(key, values);
      } else {
        await redisClient.rPush(key, values);
      }

      res.json({
        message: `La clave ${key} fue guardada`,
        // value: val,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al guardar",
        error: JSON.stringify(error),
      });
    }
  });

  app.get("/list/:key", async (req, res) => {
    const { key } = req.params;

    try {
      const val = await redisClient.lRange(key, 0, -1);

      res.json({
        message: `La clave ${key} fue guardada`,
        value: val,
      });
    } catch (error) {
      res.status(400).json({
        message: "Error al guardar",
        error: JSON.stringify(error),
      });
    }
  });

  app.delete("/hash/:key", async (req, res) => {
    const { key } = req.params;

    try {
      const val = await redisClient.del(key);

      res.json({
        message: `La clave ${key} fue guardada`,
        value: val,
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
