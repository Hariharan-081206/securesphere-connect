import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
    complaintId:{
        type:String,
        required:true,
    },
    action:{
        type:String,
        required:true,
    },
    performedBy:{
        type:String,
        required:true,
    },
    metadata:{
        type:Object,
    },

    createdAt:{
        type:Date,
        default:Date.now,
    },
    
    
});
export default mongoose.model("AuditLog",auditLogSchema);