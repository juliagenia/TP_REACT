import { Router } from 'express';
import { categoriasController } from '../controllers/index.js';
import { verificarAdmin } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', categoriasController.obtener); // Público para menú de navegación
router.post('/', verificarAdmin, categoriasController.crear);

export default router;
