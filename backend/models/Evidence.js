import mongoose from "mongoose";

const EvidenceSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    required: true
  },
  cid: {
    type: String,
    required: true
  },
  fileType: {
    type: String, // image / video
    enum:["image","video","document"],
    required: true
  },
  mimeType: String,
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CyberUser",
    required: true,
  },
},
{timestamps:true}
);

export default mongoose.model("Evidence", EvidenceSchema);
