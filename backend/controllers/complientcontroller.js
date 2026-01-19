import crypto from "crypto";
import Complaint from "../models/Complaint.js";
import AuditLog from "../models/AuditLog.js";
// const generateComplaintHash = (data) => {
//   const payload = {
//     crimeType: data.crimeType,
//     description: data.description,
//     severity: data.severity,
//     evidenceCID: data.evidenceCID || "",
//   };

//   return crypto
//     .createHash("sha256")
//     .update(JSON.stringify(payload))
//     .digest("hex");
// };
const generateComplaintHash = (data) => {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(data))
    .digest("hex");
};

// export const createComplaint = async (req, res) => {
//   try {
//     const { crimeType, description, severity, evidenceCID } = req.body;

//     const complaintId = `C-${Date.now()}`;
//     const immutableData = {
//       crimeType,
//       description,
//       severity,
//       evidenceCID: evidenceCID || "",
//     };

//     // Generate hash for data integrity
//     const complaintHash = generateComplaintHash(immutableData);

//     await Complaint.create({
//       complaintId,
//       ...immutableData,
//       complaintHash,
//     });

//     res.status(201).json({
//       message: "Complaint registered successfully",
//       complaintId,
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

export const createComplaint = async (req, res) => {
  try {
    const { crimeType, description, severity } = req.body;

    if (!crimeType || !description || !severity) {
      return res.status(400).json({
        message: "crimeType, description and severity are required",
      });
    }
    const complaintId = `C-${Date.now()}`;

    const immutableData = {
      crimeType,
      description,
      severity,
    };

    const complaintHash = generateComplaintHash(immutableData);

    const complaint = await Complaint.create({
      complaintId,
      ...immutableData,
      complaintHash,
      status: "Registered",
      createdBy: req.user.id,
    });
    await AuditLog.create({
      complaintId: complaint.complaintId,
      action: "COMPLAINT_CREATED",
      performedBy:req.user.id,
      role:req.user.role,
      metadata: {
        severity,
      },
    });
    res.status(201).json({
      message: "Complaint registered successfully",
      complaintId: complaint.complaintId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const getAllComplaints = async (req, res) => {
  try {
    let complaints;

    //  Citizen → ONLY own complaints
    if (req.user.role === "Citizen") {
      complaints = await Complaint.find({
        createdBy: req.user.id,
      }).sort({ createdAt: -1 });
    }

    //  Police / Official → ALL complaints
    if (req.user.role === "Police" || req.user.role === "Official") {
      complaints = await Complaint.find()
        .sort({ createdAt: -1 })
        .populate("createdBy", "name email role");
    }

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      complaintId: req.params.id,
    }).populate("createdBy", "name email role");

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    //  Citizen → can view ONLY their own complaint
    if (
      req.user.role === "Citizen" &&
      complaint.createdBy._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    // Police / Official → allowed
    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};




export async function verifyComplaint(req, res) {
  try {
    const { id } = req.params;

    const complaint = await Complaint.findOne({ complaintId: id });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    const originalData = {
      crimeType: complaint.crimeType,
      description: complaint.description,
      severity: complaint.severity,
      //evidenceCID: complaint.evidenceCID || ""
    };

    // Re-generate hash using the same function
    const regeneratedHash = generateComplaintHash(originalData);

    // Verify against stored hash
    const verified = regeneratedHash === complaint.complaintHash;

     await AuditLog.create({
      complaintId: complaint.complaintId,
      action: "COMPLAINT_VERIFIED",
      performedBy: req.user.id,
      role: req.user.role,
      metadata: {
        verified,
      },
    });

    return res.json({
      verified,
      mode: "DB_ONLY",
      message: verified
        ? "Complaint data integrity verified"
        : "Hash mismatch - data may have been tampered with",
    });
  } catch (error) {
    console.error("Verify error:", error);
    res.status(500).json({ message: "Verification failed" });
  }
}


export const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const complaint = await Complaint.findOneAndUpdate(
      { complaintId: req.params.id },
      { status },
      { new: true }
    );
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    await AuditLog.create({
      complaintId: req.params.id,
      action: "STATUS_UPDATED",
      performedBy: req.user.id,
      role: req.user.role,
      metadata: {
        newStatus: status,
      },
    });

    res.json({
      message: "Status updated successfully",
      status: complaint.status,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const addFollowUp = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        message: "Follow-up message is required",
      });
    }

    // Find complaint
    const complaint = await Complaint.findOne({
      complaintId: req.params.id,
    });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // OWNERSHIP CHECK (CRITICAL)
    if (complaint.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can add follow-ups only to your own complaint",
      });
    }

    // Hash follow-up message
    const followUpHash = crypto
      .createHash("sha256")
      .update(JSON.stringify({ message }))
      .digest("hex");

    // Push follow-up
    complaint.followUps.push({
      message,
      hash: followUpHash,
    });

    await complaint.save();

    // 🧾 Audit log (NO hardcoding)
    await AuditLog.create({
      complaintId: complaint.complaintId,
      action: "CITIZEN_FOLLOW_UP_ADDED",
      performedBy: req.user.id,
      role: req.user.role,
    });

    res.status(200).json({
      message: "Follow-up added successfully",
      followUps: complaint.followUps,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
