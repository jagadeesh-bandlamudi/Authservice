const jwt = require("jsonwebtoken");

const {JWT_KEY} = require('../config/serverConfig');
const UserRepository = require('../repository/user-repository');
class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }
    // create the user
    async create(data) {
        try {
            const user = await this.userRepository.create(data);
            return user;
        } catch (error) {
            console.error('something went wrong in service layer');
            throw error;
        }
        
    }
    // delete the user
    async destroy(userId) {
        try {
            await this.userRepository.destroy(userId);
        } catch (error) {
            console.error('something went wrong in service layer');
            throw error;
        }
    }
    // for creating jwt token for the user 
    // this is business logic so kept in service layer 
    createToken(user){
        try{
           const result = jwt.sign(user,JWT_KEY,{expiresIn:'1d'});
           return result; 
        }
        catch(error){
            console.log("something went wrong in token creation");
            throw error;
        }
    }
    // verify the user token whether it is valid or not
    // this is business logic so kept in service layer 
    verifyToken(token){
        try{
           const response = jwt.verify(token,JWT_KEY);
           return response; 
        }
        catch(error){
            console.log("something went wrong in token creation");
            throw error;
        }
    }
}

module.exports = UserService;