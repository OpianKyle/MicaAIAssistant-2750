import { Hono } from "hono";
import { createAgentUIStreamResponse } from "ai";
import { agent } from "../agent";

export const agentRoutes = new Hono();

agentRoutes.post("/messages", async (c) => {
  const body = await c.req.json();
  // The client sends `messages`, but createAgentUIStreamResponse expects `uiMessages`
  return createAgentUIStreamResponse({
    agent,
    uiMessages: body.messages,
  });
});
