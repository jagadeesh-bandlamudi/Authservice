const {User,Role} = require('../models/index');

class UserRepository {
    async create(data) {
        try {
            const user = await User.create(data);
            return user;
        }
        catch (error) {
            console.error(error);
            throw error;
        }
    }
    async destroy(userId) {
        try {
            await User.destroy({
                where: {
                    id: userId
                }
            });
        } catch (error) {
            console.error('something went wrong in repository layer');
            throw error;
        }
    }
    // get the user details by id
    async getById(userId){
        try{
            const user = await User.findByPk(userId,{
                attributes:['email','id']
            });
            return user;
        }
        catch(error){
            console.log("something went wrong on repository layer");
            throw error;
        }

    }
    // get the user detailes by given email
    async getByEmail(userEmail) 
    {
        try 
        {
            const user = await User.findOne({
                where: {
                    email: userEmail
                }
            });

            return user;
        } 
        catch (error) 
        {
            console.log("Something went wrong on repository layer");
            throw error;
        }
    }
    async isAdmin(userId) 
    {
        try {
            const user = await User.findByPk(userId);
            const adminRole = await Role.findOne({
                where: {
                    name: 'ADMIN'
                }
            });

            return user.hasRole(adminRole);

        } catch (error) {
            console.log("Something went wrong on repository layer");
            throw error;
        }
    }
}

module.exports = UserRepository;