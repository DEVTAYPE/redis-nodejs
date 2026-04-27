import express from "express";
import { createClient } from "redis";

const app = express();
const PORT = 4000;

const client = createClient();

async function connectRedis() {
  client.on("error", (err) => console.log("Redis Client Error", err));
  await client.connect();

  await client.set("key", "Nuevo valor");
  const value = await client.get("key");

  console.log({
    value,
  });
}

connectRedis();

app.listen(PORT, () => {
  console.log("Server listening on port: 4000!");
});
