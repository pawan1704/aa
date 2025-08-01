const mongoose = require('mongoose')


async function connect() {
    try {
        await mongoose.connect('mongodb://localhost:27017/priya');
        console.log('db connection');

    } catch (error) {
        console.log('error while connection to db');

    }
}

module.exports = connect