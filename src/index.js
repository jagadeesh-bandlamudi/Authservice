const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const { PORT } = require('./config/serverConfig');

const apiRoutes = require('./routes/index');

const db = require('./models/index');
const { User, Role } = require('./models/index');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api', apiRoutes);

const prepareAndStartServer = async () => {

    if (process.env.DB_SYNC) {
        await db.sequelize.sync({ alter: true });
    }
    // finding th user and role by primary key 
    const u1 = await User.findByPk(4);
    const r1 = await Role.findByPk(2);
    // after getting we can add the role for the user
    await u1.addRole(r1);

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

prepareAndStartServer();