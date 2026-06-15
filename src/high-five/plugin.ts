import fp from "fastify-plugin";
import type { HighFiveType } from "./routes.js";

declare module "fastify" {
  interface FastifyInstance {
    highFiveStore: {
      add: (sender: string, reason: string) => HighFiveType;
      getAll: () => HighFiveType[];
      getCount: () => number;
    };
  }
}

export default fp((fastify) => {
  const vault: HighFiveType[] = [];
  fastify.decorate("highFiveStore", {
    add: (sender: string, reason: string) => {
      const record: HighFiveType = {
        id: Math.random().toString(36).substring(2, 9),
        sender,
        reason,
        timestamp: new Date().toISOString(),
      };
      vault.push(record);
      return record;
    },
    getAll: () => vault,
    getCount: () => vault.length,
  });
});
