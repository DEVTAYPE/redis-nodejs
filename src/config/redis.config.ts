import { createClient } from "redis";

export class RedisClient {
  private client = createClient();

  private async connectRedis() {
    this.client.on("error", (err) => console.log("Redis Client Error", err));
    await this.client.connect();

    return this.client;
  }

  async getRedisClient() {
    return await this.connectRedis();
  }
}
