const SubCategory = require("../models/subcategory.js");
const Category = require("../models/category");

// CREATE SUBCATEGORY
exports.createSubCategory = async (req, res) => {
    try {
        const { name,category_id,is_active } = req.body;

    const subCategory = await SubCategory.create({
            name,
            category_id,
            is_active
            
        });

        res.status(201).json({
            message: "SubCategory created successfully",
            data: subCategory
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating subcategory",
            error: error.message
        });
    }
};

// GET ALL SUBCATEGORY
exports.getSubCategories = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const total = await SubCategory.countDocuments();

        // populate karo
        const data = await SubCategory.find()
            .populate("category_id")
            .skip(skip)
            .limit(limit);

        // custom format banao
        const formattedData = data.map(item => ({
            subcategory: {
                _id: item._id,
                name: item.name,
                is_active: item.is_active,
                is_deleted: item.is_deleted,
                createdAt: item.createdAt,
                updatedAt: item.updatedAt
            },
            category: item.category_id
        }));

        res.status(200).json({
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            data: formattedData
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateSubCategory = async (req, res) => {
    try {
        const { id } = req.params; // URL se id
        const updateData = req.body; // jo update karna hai

        const updatedSubCategory = await SubCategory.findByIdAndUpdate(
            id,
            updateData,
            { new: true } // updated data return karega
        );

        if (!updatedSubCategory) {
            return res.status(404).json({ message: "SubCategory not found" });
        }

        res.status(200).json({
            message: "SubCategory updated successfully",
            data: updatedSubCategory
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteSubCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedSubCategory = await SubCategory.findByIdAndUpdate(
            id,
            {
                is_deleted: true,
                deleted_at: new Date()
            },
            { new: true }
        );

        if (!deletedSubCategory) {
            return res.status(404).json({ message: "SubCategory not found" });
        }

        res.status(200).json({
            message: "SubCategory deleted successfully",
            data: deletedSubCategory
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};