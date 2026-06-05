const { getReports } = require('./reportEngine');

jest.setTimeout(10000); // 10 segundos para la red real

describe('CityFix - Tests E2E Live Network', () => {

  test('1. La conexión devuelve código exitoso y un array auténtico', async () => {
    const result = await getReports();
    expect(Array.isArray(result)).toBe(true);
  });

  test('2. El array tiene más de cero registros (datos reales de Supabase)', async () => {
    const result = await getReports();
    expect(result.length).toBeGreaterThan(0);
  });

  test('3. El primer reporte tiene las propiedades estructuradas correctamente', async () => {
    const result = await getReports();
    const firstReport = result[0];

    expect(firstReport).toHaveProperty('id');
    expect(firstReport).toHaveProperty('title');
    expect(firstReport).toHaveProperty('category');
    expect(firstReport).toHaveProperty('votes');
  });

});
