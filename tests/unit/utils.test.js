const pxToRem = (pixels) => {
    return pixels / 16;
};

describe('Юнит-тесты: pxToRem', () => {
  // Тест 1
    test('pxToRem(16) должен вернуть 1rem', () => {
    expect(pxToRem(16)).toBe(1);
    });

  // Тест 2
    test('pxToRem(32) должен вернуть 2rem', () => {
    expect(pxToRem(32)).toBe(2);
    });

  // Тест 3: Граничное значение
    test('pxToRem(0) должен вернуть 0rem', () => {
    expect(pxToRem(0)).toBe(0);
    });

  // Тест 4: Негативный тест
    test('pxToRem(-8) должен вернуть -0.5rem', () => {
    expect(pxToRem(-8)).toBe(-0.5);
    });

  // Тест 5
    test('pxToRem(24) должен вернуть 1.5rem', () => {
    expect(pxToRem(24)).toBe(1.5);
    });
});