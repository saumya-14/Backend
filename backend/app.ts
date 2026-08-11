import express from "express";
import  router  from "./modules/user/routes/user.routes.ts";
const app = express();

app.use(express.json());
app.use("/api/v1", router);
export default app;
