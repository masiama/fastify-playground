import type { FastifyInstance } from "fastify";
import Type, { type Static } from "typebox";

const Body = Type.Object({
  name: Type.String(),
  age: Type.Integer({ minimum: 18 }),
  shirtColor: Type.String({ not: { const: "neon-green" } }),
  isVip: Type.Optional(Type.Boolean({ default: false })),
});
type BodyType = Static<typeof Body>;

const Response = Type.Object({ status: Type.String() });
type ResponseType = Static<typeof Response>;

export default async function routes(fastify: FastifyInstance) {
  fastify.post<{ Body: BodyType; Reply: ResponseType }>(
    "/enter-club",
    { schema: { body: Body, response: { 200: Response } } },
    async ({ body: { name, isVip } }) => ({
      status: isVip ? `Welcome to the VIP Lounge, ${name}!` : `Welcome to the club, ${name}.`,
    }),
  );
}
