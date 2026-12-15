const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
dotenv.config();

const serverConfig = {
    PORT: process.env.PORT || 3001,
    SALT: bcrypt.genSaltSync(10),
};

module.exports = serverConfig;