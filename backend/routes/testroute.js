import express from "express";
import { authenticate } from "../middlewares/authmiddleware.js";
import { authorize } from "../middlewares/rolemiddleware.js";

const router = express.Router();

// JWT test (any logged-in user)
router.get("/auth-check", authenticate, (req, res) => {
  res.status(200).json({
    message: "JWT authentication successful",
    user: req.user,
  });
});

// Role tests
router.get("/citizen-check",
  authenticate,
  authorize("Citizen"),
  (req, res) => res.json({ message: "USER access OK" })
);

router.get("/police-check",
  authenticate,
  authorize("Police"),
  (req, res) => res.json({ message: "POLICE access OK" })
);

router.get("/official-check",
  authenticate,
  authorize("Official"),
  (req, res) => res.json({ message: "ADMIN access OK" })
);

export default router;
