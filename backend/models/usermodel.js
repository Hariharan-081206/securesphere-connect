import mongoose from "mongoose";
const CyberUserSchema = new mongoose.Schema({
  name:String,
  email:{type:String,unique:true},
  password:String,
  role:{
    type:String,
    enum:["Citizen","Police","Official"],
    default:"Citizen",
  },
  BadgeId: {
    type: String,
    required: function () {
      return this.role === "Police" || this.role === "Official";
    }
  },
  Department: {
    type: String,
    required: function () {
      return this.role === "Police" || this.role === "Official";
    }
  },
});
export default mongoose.model("CyberUser",CyberUserSchema);