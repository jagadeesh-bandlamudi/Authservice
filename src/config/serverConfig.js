const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
dotenv.config();

const serverConfig = {
    PORT: process.env.PORT || 3001,
    SALT: bcrypt.genSaltSync(10),
    JWT_KEY: process.env.JWT_KEY
};

module.exports = serverConfig;