class Tabs {
  constructor(initialIndex = 2, totalTabs = 3) {
    this.state = { activeTabIndex: initialIndex };
    this.limitTabsIndex = totalTabs - 1;
    this.buttonElements = [
      { focus: jest.fn() },
      { focus: jest.fn() },
      { focus: jest.fn() }
    ];
  }

  activateTab(index) {
    this.state.activeTabIndex = index;
    this.buttonElements[index].focus();
  }

  onButtonClick(index) {
    this.state.activeTabIndex = index;
  }
}

describe('Функциональные тесты', () => {
  let tabs;

  beforeEach(() => {
    tabs = new Tabs(2, 3);
  });

  // Функциональный тест 1
  test('Переключение вкладок через onButtonClick', () => {
    expect(tabs.state.activeTabIndex).toBe(2);
    
    tabs.onButtonClick(0);
    expect(tabs.state.activeTabIndex).toBe(0);
    
    tabs.onButtonClick(1);
    expect(tabs.state.activeTabIndex).toBe(1);
    
    tabs.onButtonClick(2);
    expect(tabs.state.activeTabIndex).toBe(2);
  });

  // Функциональный тест 2
  test('activateTab меняет состояние и устанавливает фокус', () => {
    const mockFocus = jest.fn();
    tabs.buttonElements[0].focus = mockFocus;
    
    tabs.activateTab(0);
    
    expect(tabs.state.activeTabIndex).toBe(0);
    expect(mockFocus).toHaveBeenCalled();
  });
});