import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  _id: String,
  loginId: { type: String, required: true, unique: true },
  // no password field because password = loginId
  firstName: String,
  lastName: String,
  email: String,
  dob: Date,
  role: {
    type: String,
    enum: ["STUDENT", "FACULTY", "ADMIN", "USER"],
    default: "USER",
  },
  section: String,
  lastActivity: Date,
  totalActivity: String,
}, { collection: "users" });

export default userSchema;
