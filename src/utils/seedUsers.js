import bcrypt from 'bcrypt';
import userRepository from '../repositories/UserRepository.js';
import roleRepository from '../repositories/RoleRepository.js';

export default async function seedUsers() {
    try {
        // Verificar si ya existe un admin
        const existingAdmin = await userRepository.findByEmail('admin@app.com');
        if (existingAdmin) {
            console.log('Usuario admin ya existe');
            return;
        }

        // Obtener el rol admin
        const adminRole = await roleRepository.findByName('admin');
        if (!adminRole) {
            console.log('Error: Rol admin no encontrado');
            return;
        }

        // Crear usuario admin
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
        const hashedPassword = await bcrypt.hash('Admin123#', saltRounds);

        const adminUser = {
            email: 'admin@app.com',
            password: hashedPassword,
            name: 'Administrador',
            lastName: 'Sistema',
            phoneNumber: '+51999999999',
            birthdate: new Date('1990-01-01'),
            url_profile: '',
            address: 'Lima, Perú',
            roles: [adminRole._id]
        };

        await userRepository.create(adminUser);
        console.log('Usuario admin creado: admin@app.com / Admin123#');

    } catch (error) {
        console.error('Error al crear usuario admin:', error);
    }
}