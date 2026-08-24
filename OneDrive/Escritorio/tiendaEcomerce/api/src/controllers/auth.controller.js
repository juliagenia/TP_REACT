import { compararPassword, generarToken, JWT_SECRET_CLIENT, JWT_SECRET_ADMIN } from '../utils/auth.js';
import Cliente from '../models/clientes.model.js';
import Usuario from '../models/usuarios.model.js';
import Rol from '../models/roles.model.js';

export const loginCliente = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ estado: false, mensaje: 'Debe proporcionar email y password' });
        }

        const cliente = await Cliente.findOne({ where: { email } });
        if (!cliente) {
            return res.status(401).json({ estado: false, mensaje: 'Credenciales inválidas' });
        }

        // 🔒 CORRECCIÓN CONTRATO: Comparamos contra la columna real de Sequelize 'contraseña'
        const passwordValido = await compararPassword(password, cliente.contraseña || cliente.password);
        if (!passwordValido) {
            return res.status(401).json({ estado: false, mensaje: 'Credenciales inválidas' });
        }

        const token = generarToken({ id: cliente.id, email: cliente.email, tipo: 'cliente' }, JWT_SECRET_CLIENT);

        // 🔒 SANITIZACIÓN: Excluimos el hash sensible de la respuesta HTTP
        const clienteSanitizado = cliente.toJSON();
        delete clienteSanitizado.contraseña;
        delete clienteSanitizado.password;

        res.json({
            estado: true,
            mensaje: 'Login de cliente exitoso',
            token,
            cliente: clienteSanitizado
        });
    } catch (error) {
        console.error('Error en loginCliente:', error);
        res.status(500).json({ estado: false, mensaje: 'Error al iniciar sesión', error: error.message });
    }
};

export const registrarCliente = async (req, res) => {
    try {
        const { nombre, apellido, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({ estado: false, mensaje: 'Debe proporcionar nombre, email y password' });
        }

        const existe = await Cliente.findOne({ where: { email } });
        if (existe) {
            return res.status(400).json({ estado: false, mensaje: 'El email ya está registrado' });
        }

        // 🔒 CORRECCIÓN CONTRATO: Asignamos el password recibido al campo estructurado 'contraseña'
        const cliente = await Cliente.create({ nombre, apellido, email, contraseña: password, password });

        const token = generarToken({ id: cliente.id, email: cliente.email, tipo: 'cliente' }, JWT_SECRET_CLIENT);

        const clienteSanitizado = cliente.toJSON();
        delete clienteSanitizado.contraseña;
        delete clienteSanitizado.password;

        res.status(201).json({
            estado: true,
            mensaje: 'Registro de cliente exitoso',
            token,
            cliente: clienteSanitizado
        });
    } catch (error) {
        console.error('Error en registrarCliente:', error);
        res.status(500).json({ estado: false, mensaje: 'Error al registrar cliente', error: error.message });
    }
};

// 🔄 NUEVO ENDPOINT ENDPOINT DE RENOVACIÓN DE TOKENS (Solución al 404 del Refresh)
export const refreshTokenCliente = async (req, res) => {
    try {
        // req.cliente ya viene inyectado por el middleware verificador de tokens base
        const cliente = req.cliente; 
        if (!cliente) return res.status(401).json({ estado: false, mensaje: 'No autenticado' });

        const nuevoToken = generarToken({ id: cliente.id, email: cliente.email, tipo: 'cliente' }, JWT_SECRET_CLIENT);

        const clienteSanitizado = cliente.toJSON();
        delete clienteSanitizado.contraseña;

        res.json({ estado: true, token: nuevoToken, cliente: clienteSanitizado });
    } catch (error) {
        res.status(500).json({ estado: false, error: error.message });
    }
};

// 🔄 NUEVO ENDPOINT ENDPOINT DE PERFIL DEL CLIENTE
export const obtenerPerfilCliente = async (req, res) => {
    if (!req.cliente) return res.status(401).json({ estado: false, mensaje: 'No autorizado' });
    const clienteSanitizado = req.cliente.toJSON();
    delete clienteSanitizado.contraseña;
    res.json({ estado: true, cliente: clienteSanitizado });
};
