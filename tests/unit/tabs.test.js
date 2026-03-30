class Tabs {
  constructor(initialIndex = 0, totalTabs = 3) {
    this.state = { activeTabIndex: initialIndex };
    this.limitTabsIndex = totalTabs - 1;
  }

  nextTab() {
    const newIndex = this.state.activeTabIndex === this.limitTabsIndex
      ? 0
      : this.state.activeTabIndex + 1;
    this.activateTab(newIndex);
  }

  previousTab() {
    const newIndex = this.state.activeTabIndex === 0
      ? this.limitTabsIndex
      : this.state.activeTabIndex - 1;
    this.activateTab(newIndex);
  }

  firstTab() {
    this.activateTab(0);
  }

  lastTab() {
    this.activateTab(this.limitTabsIndex);
  }

  activateTab(index) {
    this.state.activeTabIndex = index;
  }
}

describe('Юнит-тесты: Tabs компонент', () => {
  let tabs;

  beforeEach(() => {
    tabs = new Tabs(0, 3);
  });

  // Тест 9
  test('nextTab() должен переключить на следующую вкладку', () => {
    tabs.activateTab = jest.fn();
    tabs.state.activeTabIndex = 0;
    
    tabs.nextTab();
    
    expect(tabs.activateTab).toHaveBeenCalledWith(1);
  });

  // Тест 10
  test('nextTab() на последней вкладке должен переключить на первую', () => {
    tabs.activateTab = jest.fn();
    tabs.state.activeTabIndex = 2;
    
    tabs.nextTab();
    
    expect(tabs.activateTab).toHaveBeenCalledWith(0);
  });

  // Тест 11
  test('previousTab() должен переключить на предыдущую вкладку', () => {
    tabs.activateTab = jest.fn();
    tabs.state.activeTabIndex = 1;
    
    tabs.previousTab();
    
    expect(tabs.activateTab).toHaveBeenCalledWith(0);
  });

  // Тест 12
  test('previousTab() на первой вкладке должен переключить на последнюю', () => {
    tabs.activateTab = jest.fn();
    tabs.state.activeTabIndex = 0;
    
    tabs.previousTab();
    
    expect(tabs.activateTab).toHaveBeenCalledWith(2);
  });

  // Тест 13
  test('firstTab() должен переключить на первую вкладку', () => {
    tabs.activateTab = jest.fn();
    tabs.state.activeTabIndex = 2;
    
    tabs.firstTab();
    
    expect(tabs.activateTab).toHaveBeenCalledWith(0);
  });

  // Тест 14
  test('lastTab() должен переключить на последнюю вкладку', () => {
    tabs.activateTab = jest.fn();
    tabs.state.activeTabIndex = 0;
    
    tabs.lastTab();
    
    expect(tabs.activateTab).toHaveBeenCalledWith(2);
  });
});