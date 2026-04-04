import mongoose from "mongoose";

const accountSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Account must be associated to a user"],
    index: true
  },
  status :{
    type: String,
    enum: ["ACTIVE", "FROZEN", "CLOSED"],
    required: [true, "Status can be either ACTIVE, FROZEN or CLOSED"],
    default: "ACTIVE"
  },
  currency: {
    type: String,
    required: [true, "Currency is required for creating an account"],
    default: "PKR",
  }
}, {timestamps: true})

export const Account = mongoose.model("Account", accountSchema);