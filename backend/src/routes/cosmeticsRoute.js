import { Router } from "express";
import auth from "../middleware/auth.js";
import cosmeticsController from "../controllers/cosmeticsController.js";
const cosmeticsRouter = Router()

//Для пользователя
cosmeticsRouter.get("/getcosmetics", cosmeticsController.Getcosm)
cosmeticsRouter.get("/getcosmetic/:id", cosmeticsController.GetCosm)
cosmeticsRouter.post("/addcosm", auth.authUser, cosmeticsController.CreateCosmetic)

//Для владельца или админа
cosmeticsRouter.patch("/updateCos/:id", auth.authUser, cosmeticsController.UpdateCos)
cosmeticsRouter.delete("/deleteCos/:id", auth.authUser, cosmeticsController.DeleteCos)

export default cosmeticsRouter
