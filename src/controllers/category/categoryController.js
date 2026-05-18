const Category=require("../../models/category")
const bcrypt = require("bcryptjs");

exports.createCategory = async (req, res) => {
  try {
    const { name, is_active} = req.body;

    const existingCategory = await Category.findOne({is_active: false });
    if (existingCategory) {
      return res.status(400).json({ message: "Name already registered" });
    }

    const category = await Category.create({
      name,
      is_active
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllCategory = async (req, res) => {
  const category = await Category.find().select("-password");
  res.json(category);
};

exports.updateCategory = async (req, res) => {
  const category = await Category.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(category);
};

exports.deleteCategory = async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted successfully" });
};


exports.softDeleteCategory=async(req,res)=>{
    try{
        const {id}=req.params;
        const category = await Category.findByIdAndUpdate(id,
            {
                is_deleted:true,
                deletedAt:new Date()
            },
            {new:true}
       );
        if(!category){
            return res.status(404).json({message:"Category not found"});
        }
        res.json({message:"Categorysoft deleted",category});
    }catch(error){
        res.status(500).json({error:error.message});
    }
};

exports.fixOldCategories = async (req, res) => {
  await Category.updateMany(
    { is_deleted: { $exists: false } },
    { $set: { is_deleted: false } }
  );

  res.json({ message: "Old categories updated" });
};
