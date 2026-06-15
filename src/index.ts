import Fastify from "fastify";
import Type, { type Static } from "typebox";

const fastify = Fastify();

const Body = Type.Object({
  name: Type.String(),
  age: Type.Integer({ minimum: 18 }),
  shirtColor: Type.String({ not: { const: "neon-green" } }),
  isVip: Type.Optional(Type.Boolean({ default: false })),
});
type BodyType = Static<typeof Body>;

const Response = Type.Object({ status: Type.String() });
type ResponseType = Static<typeof Response>;

fastify.post<{ Body: BodyType; Reply: ResponseType }>(
  "/enter-club",
  { schema: { body: Body, response: { 200: Response } } },
  async ({ body: { name, isVip } }) => ({
    status: isVip ? `Welcome to the VIP Lounge, ${name}!` : `Welcome to the club, ${name}.`,
  }),
);

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
