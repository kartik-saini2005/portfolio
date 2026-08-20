import { Router } from "express";
import { submitContact, listContacts } from "../controllers/contactController.js";
import { adminAuth } from "../middleware/adminAuth.js";

const router = Router();

router.post("/", submitContact);
router.get("/", adminAuth, listContacts);

export default router;

