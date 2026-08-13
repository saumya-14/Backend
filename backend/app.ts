import express from "express";
import  router  from "./modules/user/routes/user.routes.ts";
import conversationrouter from "./modules/conversation/routes/conversation.routes.ts";
import { errorHandler } from "./modules/user/validation/erro-handler.ts";
const app = express();

app.use(express.json());
app.use("/api/v1", router);
app.use("/api/v1", conversationrouter);
app.use(errorHandler);
export default app;
