import { Router } from "express";
import { getContent, upsertContent } from "../controllers/contentController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = Router();

router.get("/", getContent);
router.put("/", adminAuth, upsertContent);

export default router;

