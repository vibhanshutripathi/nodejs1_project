const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    is_active: {
      type: Boolean,
      required: true,
      lowercase: true,
    },

    is_deleted:{
      type:Boolean,
      default:false
    },

    deleted_at: {
    type: Date,
    default: null
  }

  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);