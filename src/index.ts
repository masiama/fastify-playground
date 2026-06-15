import Fastify from "fastify";
import bouncer from "./bouncer.js";
import highFivePlugin from "./high-five/plugin.js";
import highFiveRoutes from "./high-five/routes.js";

const fastify = Fastify();

fastify.register(bouncer);
fastify.register(highFivePlugin);
fastify.register(highFiveRoutes);

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
