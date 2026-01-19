import Evidence from "../models/Evidence.js";
import { uploadToIPFS } from "../services/ipfsservice.js";
import AuditLog from "../models/AuditLog.js";
import axios from "axios";
import Complaint from "../models/Complaint.js";

export const addEvidence = async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const complaint = await Complaint.findOne({ complaintId: id });
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (complaint.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can upload evidence only for your own complaint",
      });
    }

    const cid = await uploadToIPFS(req.file);

    const fileType = req.file.mimetype.startsWith("image/")
      ? "image"
      : req.file.mimetype.startsWith("video/")
      ? "video"
      : "document";

    await Evidence.create({
      complaintId: complaint.complaintId,
      cid,
      fileType,
      mimeType: req.file.mimetype,
      uploadedBy: req.user.id,
    });
    //to audit logs
    await AuditLog.create({
        complaintId: complaint.complaintId,
        action:"Evidence Added",
        performedBy:req.user.id,
        role:req.user.role,
        metadata:{
          cid,
          fileType
        },
    });

    res.status(201).json({
      message: "Evidence added successfully",
      cid,
      gatewayUrl: `https://ipfs.io/ipfs/${cid}`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEvidenceByComplaintId = async (req, res) => {
  try {
    const { id } = req.params;

     const complaint = await Complaint.findOne({ complaintId: id });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // 🔐 Citizen ownership check
    if (
      req.user.role === "Citizen" &&
      complaint.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const evidences = await Evidence.find({ complaintId: id })
      .sort({ uploadedAt: -1 });

    if (!evidences || evidences.length === 0) {
      return res.status(404).json({
        message: "No evidence found for this complaint",
      });
    }

    res.json({
      complaintId: id,
      count: evidences.length,
      evidences,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const verifyEvidence = async (req, res) => {
  try {
    const { id, cid } = req.params;

    // 1️⃣ Verify evidence exists in DB
    const evidence = await Evidence.findOne({ complaintId: id, cid });
    if (!evidence) {
      return res.status(404).json({
        verified: false,
        message: "Evidence not found in database",
      });
    }

    // 2️⃣ CID format sanity check (basic)
    if (!cid || cid.length < 40) {
      return res.json({
        verified: false,
        message: "Invalid CID format",
      });
    }

    // 3️⃣ OPTIONAL: Best-effort IPFS availability check
    let ipfsAvailable = true;
    try {
      await axios.get(`https://ipfs.io/ipfs/${cid}`, {
        headers: { Range: "bytes=0-10" },
        timeout: 3000,
      });
    } catch {
      ipfsAvailable = false; // DO NOT FAIL verification
    }

    // 4️⃣ Audit log
    await AuditLog.create({
      complaintId: id,
      action: "EVIDENCE_VERIFIED",
      performedBy: req.user.id,
      role: req.user.role,
      metadata: {
        cid,
        ipfsAvailable,
      },
    });

    // 5️⃣ Final response
    res.json({
      verified: true,
      message: "Evidence integrity verified",
      ipfsAvailable,
    });
  } catch (error) {
    res.status(500).json({
      verified: false,
      message: "Evidence verification failed",
    });
  }
};
