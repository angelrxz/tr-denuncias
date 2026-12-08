const RUTS_PROHIBICION_TENENCIA_DEFAULT = ['9876543-3'];

function normalizarRut(rut) {
  return typeof rut === 'string'
    ? rut.replace(/[.\s-]/g, '').toUpperCase()
    : '';
}

function tieneProhibicionTenencia(rut) {
  const rutsProhibidos = (process.env.RUTS_PROHIBICION_TENENCIA || RUTS_PROHIBICION_TENENCIA_DEFAULT.join(','))
    .split(',')
    .map(normalizarRut)
    .filter(Boolean);

  return rutsProhibidos.includes(normalizarRut(rut));
}

module.exports = { tieneProhibicionTenencia };
