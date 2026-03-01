import express from "express";
import { authenticate, requireRole } from "../middleware/auth.js";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", authenticate, requireRole(["Technical Team", "Owner"]), getUsers);
router.post("/", authenticate, requireRole(["Technical Team", "Owner"]), createUser);
router.put("/:id", authenticate, requireRole(["Technical Team", "Owner"]), updateUser);
router.delete("/:id", authenticate, requireRole(["Technical Team", "Owner"]), deleteUser);

export default router;
