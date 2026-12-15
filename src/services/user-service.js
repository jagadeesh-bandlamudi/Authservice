const UserRepository = require('../repository/user-repository');
class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }
    async create(data) {
        try {
            const user = await this.userRepository.create(data);
            return user;
        } catch (error) {
            console.error('something went wrong in service layer');
            throw error;
        }
        
    }
    async destroy(userId) {
        try {
            await this.userRepository.destroy(userId);
        } catch (error) {
            console.error('something went wrong in service layer');
            throw error;
        }
    }
}

module.exports = UserService;