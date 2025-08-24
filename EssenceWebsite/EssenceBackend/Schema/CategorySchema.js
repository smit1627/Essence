const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        default: null, // null means it's a top-level category
    },
    slug: {
        type: String,
        unique: true,
        required: true,
        lowercase: true,
    },
});

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;
