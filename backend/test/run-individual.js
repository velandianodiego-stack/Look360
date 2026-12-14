const { spawnSync } = require('node:child_process');
const path = require('node:path');

const pruebas = [
  'GET /api/health devuelve el estado OK',
  'rechaza una ruta inexistente con 404',
  'rechaza una ruta protegida sin token',
  'acepta solicitudes POST JSON',
  'isUuid acepta UUID validos',
  'isUuid rechaza identificadores invalidos',
  'isEmail acepta y rechaza formatos esperados',
  'text elimina espacios y limita la longitud',
  'isPositiveInt acepta solo enteros positivos',
  'validarId responde 400 para UUID invalido',
];

let fallidas = 0;
const raizBackend = path.resolve(__dirname, '..');
const jestBin = path.join(raizBackend, 'node_modules', 'jest', 'bin', 'jest.js');

for (const prueba of pruebas) {
  console.log(`\n========================================`);
  console.log(`PRUEBA: ${prueba}`);
  console.log(`========================================`);

  const resultado = spawnSync(
    process.execPath,
    [jestBin, '--runInBand', '--testNamePattern', prueba],
    { stdio: 'inherit', cwd: raizBackend }
  );

  if (resultado.status !== 0) fallidas++;
}

console.log(`\nResultado: ${pruebas.length - fallidas} aprobadas, ${fallidas} fallidas.`);
process.exitCode = fallidas > 0 ? 1 : 0;
