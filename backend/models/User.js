const mongoose = require("mongoose");
const UserSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    // Add device tokens field for push notifications
    deviceTokens: [{
      type: String,
    }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);