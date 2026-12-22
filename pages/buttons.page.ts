import { type Locator, type Page } from '@playwright/test';

/**
 * Tela Buttons do DemoQA. Exemplo da etapa 3 (prompts/03-test-agents.md):
 * plano em specs/buttons.md, testes gerados a partir dele e revisados para
 * seguir o CLAUDE.md (locators no Page Object, asserções no teste).
 */
export class ButtonsPage {
  readonly doubleClickButton: Locator;
  readonly rightClickButton: Locator;
  readonly clickMeButton: Locator;

  constructor(private readonly page: Page) {
    this.doubleClickButton = page.getByRole('button', { name: 'Double Click Me' });
    this.rightClickButton = page.getByRole('button', { name: 'Right Click Me' });
    // exact: true evita casar com "Double Click Me" e "Right Click Me"
    this.clickMeButton = page.getByRole('button', { name: 'Click Me', exact: true });
  }

  async visit() {
    await this.page.goto('/buttons');
  }

  message(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }
}
