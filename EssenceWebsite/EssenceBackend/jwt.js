const jwt = require('jsonwebtoken');

const expiresIn = '2h';
const algorithm = 'HS256';

const jwtAuthMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
        console.log(error.message);
    }
}

const generateToken = (user) => {
    try {
        const payload = {
            id: user._id,
            username: user.username,
            email: user.email
        }

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn, algorithm }
        );
        console.log(token);

        return token;
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = {
    jwtAuthMiddleware,
    generateToken
};