const Category = require("../Schema/CategorySchema");

exports.createCategory = async (req, res) => {
    try {
        let { name, slug, parent } = req.body;

        // we need to do that because the parent category needs to be null and when we send null from postman it is in string format

        if (parent === "null") {
            parent = null;
        }

        const newCategory = await Category.create({ name, slug, parent: parent || null });
        res.status(201).json({ message: 'Category created', category: newCategory });
    } catch (err) {
        res.status(500).json({ message: 'Error creating category', error: err.message });
    }
};

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().populate('parent');
        res.status(200).json({ categories });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching categories', error: err.message });
    }
}

exports.getCategoryById = async (req, res) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({ message: 'Please provide the category id' })
        }

        const category = await Category.findById(id).populate({
            path: 'parent',
            populate: {
                path: 'parent',
                populate: {
                    path: 'parent'
                }
            }
        });

        if (category) {
            res.status(200).json({ category })
        } else {
            res.status(404).json({ message: 'No category found with this id' })
        }
    } catch (error) {
        res.status(500).json({ message: 'server error while fetching the category by id' })
        console.log(error.message);
    }
}