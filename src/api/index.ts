import { Hono } from 'hono';
import { cors } from "hono/cors";
import { agentRoutes } from "./routes/agent";
import { dataRoutes } from "./routes/data";

const app = new Hono().basePath('api');

app.use(cors({ origin: "*" }));

app.get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }));

app.route('/agent', agentRoutes);
app.route('/data', dataRoutes);

export default app;
