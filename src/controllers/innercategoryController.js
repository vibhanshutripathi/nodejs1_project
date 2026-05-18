const innercategory = require("../models/innercategory.js");
const mongoos = require("mongoose");

// CREATE SUBCATEGORY
exports.createinnerCategory = async (req, res) => {
    try {
        const { name,category_id,subcategory_id, is_active } = req.body;

    const data = await innercategory.create({
            name,
            category_id,
            subcategory_id,
            is_active
            
        });

        res.status(201).json({
            message: "innerCategory created successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating innercategory",
            error: error.message
        });
    }
};

// GET ALL SUBCATEGORY
exports.getallinnerCategories = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const total = await innercategory.countDocuments();

        // populate karo
        const data = await innercategory.find()
            .populate("category_id")
            .populate("subcategory_id")
            .skip(skip)
            .limit(limit);

        // custom format banao
        const formattedData = data.map(item => ({
            innercategory: {
                _id: item._id,
                name: item.name,
                is_active: item.is_active,
                is_deleted: item.is_deleted,
                createdAt: item.createdAt,
                updatedAt: item.updatedAt
            },
            category: item.category_id,
            subcategory: item.subcategory_id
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

exports.updateinnerCategory = async (req, res) => {
    try {
        const { id } = req.params; // URL se id
        const updateData = req.body; // jo update karna hai

        const updatedinnerCategory = await innercategory.findByIdAndUpdate(
            id,
            updateData,
            { new: true } // updated data return karega
        );

        if (!updatedinnerCategory) {
            return res.status(404).json({ message: "innerCategory not found" });
        }

        res.status(200).json({
            message: "innerCategory updated successfully",
            data: updatedinnerCategory
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteinnerCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedinnerCategory = await innercategory.findByIdAndUpdate(
            id,
            {
                is_deleted: true,
                deleted_at: new Date()
            },
            { new: true }
        );

        if (!deletedinnerCategory) {
            return res.status(404).json({ message: "innerCategory not found" });
        }

        res.status(200).json({
            message: "innerCategory deleted successfully",
            data: deletedinnerCategory
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};