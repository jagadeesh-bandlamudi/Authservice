const jwt = require("jsonwebtoken");

const bcrypt = require('bcrypt');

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
    // when user sign in or login we need to generate token for the user 
    // first we need to check there credentials and generate token for them 
    async signIn(email, plainPassword) {
    try {
        // step 1 -> fetch the user using the email
        const user = await this.userRepository.getByEmail(email);

        // step 2 -> compare incoming plain password with stored encrypted password
        const passwordMatch = this.checkPassword(plainPassword, user.password);

        if (!passwordMatch) {
            console.log("Password doesn't match");
            throw { error: 'Incorrect password' };
        }

        // step 3 -> if passwords match then create a token and send it to the user
        const newJWT = this.createToken({ email: user.email, id: user.id });
        return newJWT;

    } catch (error) {
        console.log("Something went wrong in the sign in process");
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
    // when user want to login with the mail and we check the password
    // in database password stored in encrypted so we need to fetch and check with user enterd password and encrypted data base password for the user
    checkPassword(userInputPlainPassword,encryptedPassword){
        try{
            return bcrypt.compareSync(userInputPlainPassword,encryptedPassword)
        }catch(error){
            console.log("something went wrong in token creation");
            throw error;
        }
    }
    // token authentication
    // with that token user is there or not 
    async isAuthenticated(token) 
    {
        try {
            const response = this.verifyToken(token);

            if (!response) {
                throw { error: 'Invalid token' };
            }

            const user = this.userRepository.getById(response.id);

            if (!user) {
                throw { error: 'No user with the corresponding token exists' };
            }

            return user.id;
        } catch (error) {
            console.log('Something went wrong in the auth process');
            throw error;
        }
    }
    isAdmin(userId) 
    {
        try 
        {
            return this.userRepository.isAdmin(userId);
        } 
        catch (error) 
        {
            console.log("Something went wrong in service layer");
            throw error;
        }
    }

}

module.exports = UserService;