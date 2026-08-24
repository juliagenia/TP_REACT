import Producto from '../models/productos.model.js';
import Categoria from '../models/categorias.model.js';
import Marca from '../models/marcas.model.js';

export const obtener = async (req, res) => {
    try {
        const { idMarca } = req.query;
        const condiciones = { estado: 'activo' };
        if (idMarca) condiciones.idMarca = parseInt(idMarca, 10); // Filtro numérico optimizado por ID

        const data = await Producto.findAll({
            where: condiciones,
            include: [{ model: Marca }, { model: Categoria, through: { attributes: [] } }]
        });
        res.json({ estado: true, data });
    } catch (error) {
        res.status(500).json({ estado: false, mensaje: 'Error al obtener productos', error: error.message });
    }
};

export const obtenerPorId = async (req, res) => {
    try {
        const data = await Producto.findByPk(parseInt(req.params.id, 10), {
            include: [{ model: Marca }, { model: Categoria, through: { attributes: [] } }]
        });
        if (!data) return res.status(404).json({ estado: false, mensaje: 'Producto no encontrado' });
        res.json({ estado: true, data });
    } catch (error) {
        res.status(500).json({ estado: false, error: error.message });
    }
};

export const crear = async (req, res) => {
    try {
        const data = await Producto.create(req.body);
        res.status(201).json({ estado: true, data });
    } catch (error) {
        res.status(400).json({ estado: false, mensaje: 'Error al crear producto', error: error.message });
    }
};

export const actualizar = async (req, res) => {
    try {
        const producto = await Producto.findByPk(parseInt(req.params.id, 10));
        if (!producto) return res.status(404).json({ estado: false, mensaje: 'Producto no encontrado' });
        await producto.update(req.body);
        res.json({ estado: true, data: producto });
    } catch (error) {
        res.status(400).json({ estado: false, error: error.message });
    }
};

export const eliminar = async (req, res) => {
    try {
        const producto = await Producto.findByPk(parseInt(req.params.id, 10));
        if (!producto) return res.status(404).json({ estado: false, mensaje: 'Producto no encontrado' });
        
        // Senior Tip: Borrado lógico para salvaguardar llaves foráneas de compras históricas
        await producto.update({ estado: 'descontinuado' });
        res.json({ estado: true, mensaje: 'Producto descontinuado correctamente' });
    } catch (error) {
        res.status(500).json({ estado: false, error: error.message });
    }
};
