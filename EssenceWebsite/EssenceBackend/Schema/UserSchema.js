const { default: mongoose } = require("mongoose");

const commonSchema = {
    type: String,
    required: true
}

const userSchema = new mongoose.Schema({
    username: {
        ...commonSchema,
        trim: true,
    },
    email: {
        ...commonSchema,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        ...commonSchema,
    },
})

const User = mongoose.model('User', userSchema);
module.exports = User;