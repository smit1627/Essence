const { default: mongoose } = require("../DataBase/db");

const Product = mongoose.Schema({

    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },

    // images will be stored in cloudinary and their links will be stored in database

    categories: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
    ],

    brandName: {
        type: String,
        required: true
    },
    size: {
        type: [String],
        required: true
    },
    color: {
        type: [String],
        required: true
    },
    liked: {
        type: Boolean,
        default: false
    }
})

const ProductSchema = mongoose.model('Product', Product);

module.exports = ProductSchema;


// In here i have only got help from chatGPT to write this code

// [String]

// it explained me that if i want to add multiple values in a field then i can use array of strings like this [String]

// i was directly using the type : Array and it doesnt let me add multiple values in that field

// i.e if i want to add multiple sizes like small, medium, large in size field then i can use [String] and it will let me add multiple values in that field