import express from "express";
import { authenticate, requireRole } from "../middleware/auth.js";
import {
  login,
  getMe,
  requestSignup,
  getSignupRequests,
  approveSignup,
  denySignup,
  requestReset,
  getPassRequests,
  approveReset,
  denyReset,
  changeTechPass,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.get("/me", authenticate, getMe);

router.post("/signup-request", requestSignup);
router.get("/signup-requests", authenticate, requireRole(["Technical Team"]), getSignupRequests);
router.post("/approve-signup", authenticate, requireRole(["Technical Team"]), approveSignup);
router.post("/deny-signup", authenticate, requireRole(["Technical Team"]), denySignup);

router.post("/request-reset", requestReset);
router.get("/pass-requests", authenticate, requireRole(["Technical Team"]), getPassRequests);
router.post("/approve-reset", authenticate, requireRole(["Technical Team"]), approveReset);
router.post("/deny-reset", authenticate, requireRole(["Technical Team"]), denyReset);

router.post("/change-tech-pass", authenticate, requireRole(["Technical Team"]), changeTechPass);

export default router;
