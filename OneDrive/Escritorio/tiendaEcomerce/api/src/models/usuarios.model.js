import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import { encriptarPassword } from '../utils/auth.js';

const Usuario = sequelize.define('Usuario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    apellido: {
        type: DataTypes.STRING,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    telefono: {
        type: DataTypes.STRING,
    },
    direccion: {
        type: DataTypes.STRING,
    },
    rolId: {
        type: DataTypes.INTEGER,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    tableName: 'usuarios',
    timestamps: false,
    hooks: {
        // Interceptamos la creación del usuario para hashear su clave automáticamente
        beforeCreate: async (usuario) => {
            if (usuario.contraseña) {
                usuario.contraseña = await encriptarPassword(usuario.contraseña);
            }
        },
        // Interceptamos las actualizaciones inyectando seguridad si la contraseña cambia
        beforeUpdate: async (usuario) => {
            if (usuario.changed('contraseña')) {
                usuario.contraseña = await encriptarPassword(usuario.contraseña);
            }
        },
    },
});

export default Usuario;


