
import express from "express";
import { protect } from "../middleware/auth.js";
import { getTasks, createTask, deleteTask } from "../controllers/task.controller.js";

const router = express.Router();
router.use(protect);

router.route("/").get(getTasks).post(createTask);
router.delete("/:id", deleteTask);

export default router;
