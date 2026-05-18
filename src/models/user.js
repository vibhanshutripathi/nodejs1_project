const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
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
      minlength: 6,
    },

    contact: {
      type: String,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isOtpVerified: {
        type: Boolean,
        default: false
    },

    is_active:{
        type:Boolean,
        default:true
    },
    is_deleted:{
        type:Boolean,
        default:false
      },
    deletedAt:{
        type:Date,
        default:null
      },
    token:{
      type:String
    },
    tokenExpiry:{
      type:Date
    }
  },
  { timestamps: true }, 
);
module.exports = mongoose.model("User", userSchema);