import express from "express";
import TacheRoutes from "./routes/TacheRouter.js";
import UserRoutes from "./routes/UserRouter.js";
import AuthRoutes from "./routes/AuthRouter.js";
import { authMiddleware } from "./middleware/AuthMiddleware.js";
const app = express();
const port = 4000;
app.use(express.json());
app.use('/users', UserRoutes);
app.use('/auth', AuthRoutes);
app.use(authMiddleware);
app.use('/taches', TacheRoutes);
app.listen(port, () => {
    console.log(' :::::   http://localhost:4000/');
});
//# sourceMappingURL=index.js.map