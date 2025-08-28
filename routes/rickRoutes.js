import express from "express";
import { postRick, getRick, deleteRick } from "../controllers/rickController.js";

const router = express.Router();
router.use(express.json());

router.post("/:id", postRick)
router.get("/", getRick)
router.delete("/:id", deleteRick)

export default router;