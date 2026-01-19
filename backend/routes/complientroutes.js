import express from "express";
import {
   createComplaint,
   getAllComplaints,
   getComplaintById,
   verifyComplaint,
   updateComplaintStatus,
   addFollowUp,
} from "../controllers/complientcontroller.js";

import {
   addEvidence,
   getEvidenceByComplaintId,
   verifyEvidence,
} from "../controllers/evidenceController.js";
import { uploadEvidence } from "../middlewares/upload.js";
import { getAuditLogs } from "../controllers/auditcontroller.js";

import { authenticate } from "../middlewares/authmiddleware.js";
import { authorize } from "../middlewares/rolemiddleware.js";




const router = express.Router();


// Create a new complaint
router.post("/",
   authenticate,
   authorize("Citizen"),
   createComplaint
);


// Get a single complaint (citizen & police)
router.get("/:id",
   authenticate,
   authorize("Citizen","Police","Official"),
   getComplaintById
);

// Add follow-up to an existing complaint
router.post("/:id/followup",
   authenticate,
   authorize("Citizen"),
   addFollowUp
);

// Get all complaints (dashboard)
router.get("/", 
   authenticate,
   authorize("Police","Official"),
   getAllComplaints
);

// Verify complaint integrity
router.get("/:id/verify", 
   authenticate,
   authorize("Police","Official"),
   verifyComplaint
);

// Update complaint status
router.patch(
  "/:id/status",
  authenticate,
  authorize("Police", "Official"),
  updateComplaintStatus
);

router.post("/:id/evidence",
   authenticate,
   authorize("Citizen"),
   uploadEvidence.single("evidence"),
   addEvidence
);

router.get("/:id/evidence", 
   authenticate,
   authorize("Citizen","Police","Official"),
   getEvidenceByComplaintId
);

router.get(
  "/:id/evidence/:cid/verify",
  authenticate,
  authorize("Police", "Official"),
  verifyEvidence
);

router.get(
  "/:id/audit-logs",
  authenticate,
  authorize("Official"),
  getAuditLogs
);

export default router;
