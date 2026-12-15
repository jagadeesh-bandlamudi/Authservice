const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const {PORT} = require('./config/serverConfig');

const prepareAndStartServer = async () => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

prepareAndStartServer();