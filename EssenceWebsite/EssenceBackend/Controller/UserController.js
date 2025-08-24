const { generateToken } = require("../jwt");
const User = require("../Schema/UserSchema");
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Please provide all the required fields' })
        }
        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({ username, email, password: hashPassword });

        const token = generateToken(newUser);

        if (newUser) {
            res.status(201).json({ message: 'User Registered Successfully', user: newUser, token });
        } else {
            res.status(401).json({ message: 'Error creating the user' })
        }

    } catch (error) {
        res.status(500).json({ message: 'server error while creating the user' })
        console.log(error.message);
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all the required fields' })
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'No user found with this email' })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' })
        }

        const token = generateToken(user);

        if (token) {
            res.status(200).json({ message: 'User Logged In Successfully', user, token });
        } else {
            res.status(500).json({ message: 'Error generating token' })
        }

    } catch (error) {
        res.status(500).json({ message: 'server error while logging in the user' })
        console.log(error.message);
    }
}