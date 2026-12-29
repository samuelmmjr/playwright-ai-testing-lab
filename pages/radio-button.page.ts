import { type Locator, type Page } from '@playwright/test';

/**
 * Tela Radio Button do DemoQA. Exemplo da etapa 4 (prompts/04-skill-de-revisao.md):
 * versão depois da revisão feita com a skill revisar-testes.
 */
export class RadioButtonPage {
  readonly yes: Locator;
  readonly impressive: Locator;
  readonly no: Locator;
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.yes = page.getByLabel('Yes', { exact: true });
    this.impressive = page.getByLabel('Impressive', { exact: true });
    this.no = page.getByLabel('No', { exact: true });
    this.result = page.getByText(/^You have selected/);
  }

  async visit() {
    await this.page.goto('/radio-button');
  }
}
