import type { FastifyInstance } from "fastify";
import Type, { type Static } from "typebox";

const HighFive = Type.Object({
  id: Type.String(),
  sender: Type.String(),
  reason: Type.String(),
  timestamp: Type.String(),
});
export type HighFiveType = Static<typeof HighFive>;

const Body = Type.Object({
  sender: Type.String(),
  reason: Type.String(),
});
type BodyType = Static<typeof Body>;

const GetAllReply = Type.Object({
  totalHighFives: Type.Number(),
  records: Type.Array(HighFive),
});
export type GetAllReplyType = Static<typeof GetAllReply>;

export default async function routes(fastify: FastifyInstance) {
  fastify.post<{ Body: BodyType; Reply: HighFiveType }>(
    "/high-five",
    { schema: { body: Body, response: { 200: HighFive } } },
    async ({ body: { sender, reason } }) => fastify.highFiveStore.add(sender, reason),
  );
  fastify.get<{ Reply: GetAllReplyType }>(
    "/high-five",
    { schema: { response: { 200: GetAllReply } } },
    async () => ({
      totalHighFives: fastify.highFiveStore.getCount(),
      records: fastify.highFiveStore.getAll(),
    }),
  );
}
