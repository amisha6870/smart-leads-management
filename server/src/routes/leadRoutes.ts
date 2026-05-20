import { Router } from "express";
import {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  exportLeadsCsv,
  getStatsSummary,
} from "../controllers/leadController";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/requireRole";

const router = Router();

router.use(authenticate);

const allRoles = ["admin", "sales"] as const;

router.get(
  "/export/csv",
  requireRole([...allRoles]),
  exportLeadsCsv
);
router.get(
  "/stats/summary",
  requireRole([...allRoles]),
  getStatsSummary
);

router.post("/", requireRole([...allRoles]), createLead);
router.get("/", requireRole([...allRoles]), getAllLeads);
router.get("/:id", requireRole([...allRoles]), getLeadById);
router.patch("/:id", requireRole([...allRoles]), updateLead);
router.delete(
  "/:id",
  requireRole(["admin"]),
  deleteLead
);

export default router;
