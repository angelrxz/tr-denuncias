const test = require('node:test');
const assert = require('node:assert/strict');
const { tieneProhibicionTenencia } = require('../src/servicios/prohibicionTenencia');

test('el vecino de prueba tiene prohibición por defecto', () => {
  const configuracionAnterior = process.env.RUTS_PROHIBICION_TENENCIA;
  delete process.env.RUTS_PROHIBICION_TENENCIA;

  try {
    assert.equal(tieneProhibicionTenencia('9876543-3'), true);
    assert.equal(tieneProhibicionTenencia('9.876.543-3'), true);
    assert.equal(tieneProhibicionTenencia('11111111-1'), false);
  } finally {
    if (configuracionAnterior === undefined) {
      delete process.env.RUTS_PROHIBICION_TENENCIA;
    } else {
      process.env.RUTS_PROHIBICION_TENENCIA = configuracionAnterior;
    }
  }
});

test('acepta una lista de RUTs configurada por entorno', () => {
  const configuracionAnterior = process.env.RUTS_PROHIBICION_TENENCIA;
  process.env.RUTS_PROHIBICION_TENENCIA = '12.345.678-k, 9876543-3';

  try {
    assert.equal(tieneProhibicionTenencia('12345678-K'), true);
    assert.equal(tieneProhibicionTenencia('11111111-1'), false);
  } finally {
    if (configuracionAnterior === undefined) {
      delete process.env.RUTS_PROHIBICION_TENENCIA;
    } else {
      process.env.RUTS_PROHIBICION_TENENCIA = configuracionAnterior;
    }
  }
});
