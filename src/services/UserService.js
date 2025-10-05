import userRepository from '../repositories/UserRepository.js';

class UserService {

    async getAll() {
        const users = await userRepository.getAll();
        return users.map(user => ({
            _id: user._id,
            email: user.email,
            name: user.name,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            birthdate: user.birthdate,
            address: user.address,
            url_profile: user.url_profile,
            age: user.age,
            roles: user.roles,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        }));
    }

    async getById(id) {
        const user = await userRepository.findById(id);
        if (!user) {
            const err = new Error('Usuario no encontrado');
            err.status = 404;
            throw err;
        }
        return {
            _id: user._id,
            email: user.email,
            name: user.name,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            birthdate: user.birthdate,
            address: user.address,
            url_profile: user.url_profile,
            age: user.age,
            roles: user.roles,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        };
    }
}

export default new UserService();
