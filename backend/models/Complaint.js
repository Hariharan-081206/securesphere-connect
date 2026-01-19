import mongoose from "mongoose";

const FollowUpSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
    },
    hash: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const ComplaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      required: true,
      unique: true,
    },

    crimeType: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },

    status: {
      type: String,
      enum: ["Registered", "In Review", "Resolved"],
      default: "Registered",
    },

    // evidenceCID: {
    //   type: String,
    // },

    complaintHash: {
      type: String,
      required: true,
    },
    createdBy:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"CyberUser",
      required:true,
    },
    assignedTo:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"CyberUser",
      default:null,
    },

    followUps: [FollowUpSchema],
  },
  {
    timestamps: true,
    id: false // ✅ CRITICAL FIX
  }
);

export default mongoose.model("Complaint", ComplaintSchema);
