import { Router } from "express";
import { getMusic } from "../controllers/musicController.js";

const router = Router();
router.get("/", getMusic);

export default router;
