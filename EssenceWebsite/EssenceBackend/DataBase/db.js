const mongoose = require('mongoose');
require('dotenv').config();
mongoUrl = process.env.MOONGOOSE_URL;

mongoose.connect(mongoUrl)
    .then(() => console.log('Connected to MongoDB...'))
    .catch(err => console.error('Could not connect to MongoDB...', err));

module.exports = mongoose;