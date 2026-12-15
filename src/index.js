const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const {PORT} = require('./config/serverConfig');

const apiRoutes = require('./routes/index');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

app.use('/api', apiRoutes);
const prepareAndStartServer = async () => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        
    });
};

prepareAndStartServer();