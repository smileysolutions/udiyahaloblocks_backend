import express from "express";
import { authenticate, requirePerm } from "../middleware/auth.js";
import {
  getCatalog,
  createCatalogItem,
  updateCatalogItem,
  deleteCatalogItem,
} from "../controllers/catalogController.js";

const router = express.Router();

router.get("/", authenticate, getCatalog);
router.post("/", authenticate, requirePerm("limits"), createCatalogItem);
router.put("/:id", authenticate, requirePerm("limits"), updateCatalogItem);
router.delete("/:id", authenticate, requirePerm("limits"), deleteCatalogItem);

export default router;
