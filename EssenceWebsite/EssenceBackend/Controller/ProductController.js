const ProductSchema = require("../Schema/ProductSchema")

exports.ProductCreate = async (req, res) => {
    try {
        const { title, price, description, categories, brandName, size, color, liked } = req.body

        if (!title || !price || !description || !categories || !brandName || !size || !color) {
            return res.status(400).json({ message: 'Please provide all the required fields' })
        }

        const newProduct = await ProductSchema.create({ title, price, description, categories, brandName, size, color, liked })

        if (newProduct) {
            res.status(201).json({ message: 'Product Created Successfully', Product: newProduct })
        } else {
            res.status(401).json({ message: 'Error creating the product' })
        }

    } catch (error) {
        res.status(500).json({ message: 'server error while creating the product' })
        console.log(error.message);
    }
}

exports.getAllProducts = async (req, res) => {
    try {
        const products = await ProductSchema.find().populate("categories");
        if (products) {
            res.status(200).json({ products })
        } else {
            res.status(404).json({ message: 'No products found' })
        }
    } catch (error) {
        res.status(500).json({ message: 'server error while fetching all products' })
        console.log(error.message);
    }
}

exports.getProductById = async (req, res) => {
    try {

        const { id } = req.params

        if (!id) {
            return res.status(400).json({ message: 'Please provide the product id' })
        }

        const product = await ProductSchema.findById(id).populate("categories");

        if (product) {
            res.status(200).json({ product })
        } else {
            res.status(404).json({ message: 'No product found with this id' })
        }

    } catch (error) {
        res.status(500).json({ message: 'server error while fetching the product by id' })
        console.log(error.message);
    }
}