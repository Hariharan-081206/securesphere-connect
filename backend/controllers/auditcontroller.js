import AuditLog from "../models/AuditLog.js"

export const getAuditLogs = async (req, res) => {
  const { id } = req.params;

  const logs = await AuditLog.find({ complaintId: id })
    .sort({ createdAt: 1 });

  res.json({
    complaintId: id,
    logs,
  });
};
