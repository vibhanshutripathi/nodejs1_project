const Product = require("../models/product");


exports.createProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            description,
            category_id,
            subcategory_id,
            innerCategory_id,
            
        } = req.body;

        // validation
        if (!name || !price || !description|| !category_id || !subcategory_id || !innerCategory_id) {
            return res.status(400).json({
                message: "All required fields are needed"
            });
        }

        const product = await Product.create({
            name,
            price,
            description,
            category_id,
            subcategory_id,
            innerCategory_id,
            
        });

        res.status(201).json({
            message: "Product created successfully",
            data: product
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find()
            .populate("category")
            .populate("subcategory")
            .populate("innerCategory");

        res.status(200).json({
            data: products
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const updated = await Product.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Product updated",
            data: updated
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        await Product.findByIdAndDelete(id);

        res.status(200).json({
            message: "Product deleted"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};