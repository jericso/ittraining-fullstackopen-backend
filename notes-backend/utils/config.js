require('dotenv').config();

const PORT = process.env.NOTEAPP_PORT;
const MONGODB_URI = process.env.NOTEAPP_MONGODB_URI;

module.exports = { MONGODB_URI, PORT };
