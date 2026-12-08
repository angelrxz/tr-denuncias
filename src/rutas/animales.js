const express = require('express');
const router = express.Router();
const { validarToken, exigirPerfil } = require('../middlewares/auth');
const { listarAnimales } = require('../servicios/m1');

const ESPECIES = ['perro', 'gato'];
const SEXOS = ['macho', 'hembra'];

function error(res, status, codigo, mensaje) {
  return res.status(status).json({ error: { codigo, mensaje } });
}

router.get('/', validarToken, exigirPerfil('vecino'), async (req, res) => {
  const { especie, raza, sexo, nombre } = req.query;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;

  if (especie && !ESPECIES.includes(especie)) {
    return error(res, 400, 'ESPECIE_INVALIDA', 'La especie debe ser perro o gato');
  }
  if (sexo && !SEXOS.includes(sexo)) {
    return error(res, 400, 'SEXO_INVALIDO', 'El sexo debe ser macho o hembra');
  }
  if (raza && (typeof raza !== 'string' || raza.length > 60)) {
    return error(res, 400, 'RAZA_INVALIDA', 'La raza no es válida');
  }
  if (nombre && (typeof nombre !== 'string' || nombre.length > 50)) {
    return error(res, 400, 'NOMBRE_INVALIDO', 'El nombre no puede superar los 50 caracteres');
  }
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100) {
    return error(res, 400, 'PAGINACION_INVALIDA', 'page debe ser un entero desde 1 y limit un entero entre 1 y 100');
  }

  let animales;
  try {
    animales = await listarAnimales(especie);
  } catch (e) {
    return error(res, 503, 'M1_NO_DISPONIBLE', 'No se pudo consultar el registro de animales');
  }

  const encontrados = animales
    .filter(a => a.estado !== 'fallecido')
    .filter(a => !raza || a.raza === raza)
    .filter(a => !sexo || a.sexo === sexo)
    .filter(a => !nombre || (a.nombre || '').toLowerCase().includes(nombre.trim().toLowerCase()))
    .map(a => ({
      animalId: a.animalId,
      especie: a.especie,
      raza: a.raza,
      nombre: a.nombre,
      sexo: a.sexo,
      edadAproximada: a.edadAproximada,
      comunitario: a.comunitario
    }));

  const total = encontrados.length;
  const datos = encontrados.slice((page - 1) * limit, page * limit);

  res.json({ page, limit, total, totalPaginas: Math.ceil(total / limit), datos });
});

module.exports = router;