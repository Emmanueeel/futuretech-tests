class BaseComponent {
    constructor() {
    if (this.constructor === BaseComponent) {
      throw new Error('Невозможно создать экземпляр абстрактного класса BaseComponent!');
    }
  }

  getProxyState(initialState) {
    return new Proxy(initialState, {
      set: (target, prop, newValue) => {
        const oldValue = target[prop];
        target[prop] = newValue;
        if (newValue !== oldValue) {
          this.updateUI();
        }
        return true;
      },
    });
  }

  updateUI() {
    throw new Error('Необходимо реализовать метод updateUI!');
  }
}

describe('Юнит-тесты: BaseComponent', () => {
  // Тест 6
  test('new BaseComponent() должен выбрасывать ошибку', () => {
    expect(() => new BaseComponent()).toThrow(
      'Невозможно создать экземпляр абстрактного класса BaseComponent!'
    );
  });

  // Тест 7
  test('getProxyState должен вызывать updateUI при изменении состояния', () => {
    let updateUICalled = false;
    
    class TestComponent extends BaseComponent {
      updateUI() {
        updateUICalled = true;
      }
    }

    const component = new TestComponent();
    const state = component.getProxyState({ value: 0 });
    
    state.value = 10;
    
    expect(updateUICalled).toBe(true);
    });

  // Тест 8
    test('updateUI не вызывается при установке того же значения', () => {
    let updateUICount = 0;
    
    class TestComponent extends BaseComponent {
        updateUI() {
        updateUICount++;
        }
    }

    const component = new TestComponent();
    const state = component.getProxyState({ value: 5 });
    
    state.value = 5;
    
    expect(updateUICount).toBe(0);
    });
});