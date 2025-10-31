import express from "express";
import { getAllCVs, createCV, updateCV, deleteCV } from "../controllers/cvController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect);

router.get("/", getAllCVs);
router.post("/", createCV);
router.put("/:id", updateCV);
router.delete("/:id", deleteCV);

export default router;
