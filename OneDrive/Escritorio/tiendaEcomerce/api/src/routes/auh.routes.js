import { Router } from 'express';
import { loginCliente, registrarCliente, loginAdmin, refreshTokenCliente, obtenerPerfilCliente } from '../controllers/auth.controller.js';
import { verificarCliente } from '../middlewares/auth.js'; // Tu middleware seguro corregido

const router = Router();

// Endpoints Públicos de Acceso y Alta
router.post('/cliente/login', loginCliente);
router.post('/cliente/registro', registrarCliente);
router.post('/admin/login', loginAdmin);

// Endpoints de Sesión y Perfil Sincronizados con el AuthContext de React
router.get('/cliente/refresh', verificarCliente, refreshTokenCliente);
router.get('/cliente/perfil', verificarCliente, obtenerPerfilCliente);

export default router;
