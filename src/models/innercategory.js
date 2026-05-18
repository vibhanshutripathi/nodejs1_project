const mongoose = require("mongoose");

const innerCategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
   
 category_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    subcategory_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubCategory",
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

module.exports = mongoose.model("innerCategory", innerCategorySchema);