import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import { encriptarPassword } from '../utils/auth.js';

const Cliente = sequelize.define('Cliente', {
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
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    telefono: {
        type: DataTypes.STRING,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    tableName: 'clientes',
    timestamps: false,
    hooks: {
        beforeCreate: async (cliente) => {
            if (cliente.contraseña) {
                cliente.contraseña = await encriptarPassword(cliente.contraseña);
            }
        },
        beforeUpdate: async (cliente) => {
            if (cliente.changed('contraseña')) {
                cliente.contraseña = await encriptarPassword(cliente.contraseña);
            }
        },
    },
});

export default Cliente;
