import { Router } from "express";
import { getLiked, likeSong } from "../controllers/userController.js";

const router = Router();
router.post("/like", likeSong);
router.get("/liked", getLiked);

export default router;
