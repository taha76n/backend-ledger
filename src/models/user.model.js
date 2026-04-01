import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required to create account"]
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    unique: [true, "Email already exists, please use another email to create account"],
    required: [true, "Email is required to create account"],
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address"]
  },
  password: {
    type: String,
    required: [true, "Password is required to create account"],
    minlength: [6, "Password must be at least 6 characters long"],
    select: false
  },
  systemUser: {
    type: Boolean,
    default:false,
    immutable: true,
    select: false
  }
}, {timestamps: true});


userSchema.pre("save", async () => {
  if (!this.isModified(password)) {
    return;
  }
  
  const hashPasssword = await bcrypt.hash(this.password, 10);
  this.password = hashPasssword;
  return;
})


userSchema.methods.comparePassword = async (password) => {
  return await bcrypt.compare(password, this.password);
}

export const User = mongoose.model("User", userSchema);