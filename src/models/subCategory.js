const mongoose = require("mongoose");

const subCategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
   
 category_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    is_active:{
      type:Boolean,
      default:true
    },
    is_deleted:{
      type:Boolean,
      default:false
    },

    deleteAt:{
      type:Date,
      default:null
    },
}, { timestamps: true });

module.exports = mongoose.model("SubCategory", subCategorySchema);