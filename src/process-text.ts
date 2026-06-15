import type { FastifyInstance } from "fastify";
import Type, { type Static } from "typebox";

const COP = `
        ___
    _.-'   \`'-.___
   /___=========___\\
   \\___=========___/
    |  o     o  |
    |    ___    |
    |           |
     \\_________/
  STOP RIGHT THERE!
 YOU ARE IN CAPS-LOCK JAIL.
`;

const Body = Type.Object({ message: Type.String() });
type BodyType = Static<typeof Body>;

const Response = Type.Object({ status: Type.String(), processedText: Type.String() });
type ResponseType = Static<typeof Response>;

export default async function routes(fastify: FastifyInstance) {
  fastify.addHook<{ Body: BodyType; Reply: string }>("preHandler", async (request, reply) => {
    if (request.body.message === request.body.message.toUpperCase()) {
      return reply.status(403).send(COP);
    }
  });

  fastify.post<{ Body: BodyType; Reply: ResponseType }>(
    "/process-text",
    { schema: { body: Body, response: { 200: Response, 403: Type.String() } } },
    async ({ body }) => ({ status: "success", processedText: body.message }),
  );
}
