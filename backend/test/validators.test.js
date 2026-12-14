const { isUuid, isEmail, text, isPositiveInt, validarId } = require('../src/validators');

describe('Validadores', () => {
  test('isUuid acepta UUID validos', () => {
    expect(isUuid('123e4567-e89b-12d3-a456-426614174000')).toBe(true);
  });

  test('isUuid rechaza identificadores invalidos', () => {
    expect(isUuid('1234')).toBe(false);
  });

  test('isEmail acepta y rechaza formatos esperados', () => {
    expect(isEmail('cliente@example.com')).toBe(true);
    expect(isEmail('cliente@')).toBe(false);
  });

  test('text elimina espacios y limita la longitud', () => {
    expect(text('  Camisa  ', 4)).toBe('Cami');
  });

  test('isPositiveInt acepta solo enteros positivos', () => {
    expect(isPositiveInt(3)).toBe(true);
    expect(isPositiveInt(0)).toBe(false);
    expect(isPositiveInt(2.5)).toBe(false);
  });

  test('validarId responde 400 para UUID invalido', () => {
    const req = { params: { id: 'mal' } };
    const res = {
      statusCode: null,
      body: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.body = body;
        return this;
      },
    };
    const next = jest.fn();

    validarId(req, res, next);

    expect(res.statusCode).toBe(400);
    expect(res.body).toEqual({ message: 'ID inválido' });
    expect(next).not.toHaveBeenCalled();
  });
});
