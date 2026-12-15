import { type Locator, type Page } from '@playwright/test';

export type WebTableRecord = {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  salary: number;
  department: string;
};

/**
 * Tela Web Tables do DemoQA.
 * Os locators vieram da exploração com o Playwright MCP (prompts/01-explorar-web-tables.md):
 * papel e nome acessível primeiro, placeholder quando o campo não tem rótulo.
 */
export class WebTablesPage {
  readonly addButton: Locator;
  readonly searchBox: Locator;
  readonly submitButton: Locator;
  readonly registrationDialog: Locator;

  constructor(private readonly page: Page) {
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.searchBox = page.getByPlaceholder('Type to search');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.registrationDialog = page.getByRole('dialog');
  }

  async visit() {
    await this.page.goto('/webtables');
  }

  async addRecord(record: WebTableRecord) {
    await this.addButton.click();
    await this.page.getByPlaceholder('First Name').fill(record.firstName);
    await this.page.getByPlaceholder('Last Name').fill(record.lastName);
    await this.page.getByPlaceholder('name@example.com').fill(record.email);
    await this.page.getByPlaceholder('Age').fill(String(record.age));
    await this.page.getByPlaceholder('Salary').fill(String(record.salary));
    await this.page.getByPlaceholder('Department').fill(record.department);
    await this.submitButton.click();
    // O modal some com animação e, enquanto isso, ainda cobre a tabela.
    await this.registrationDialog.waitFor({ state: 'hidden' });
  }

  async search(term: string) {
    await this.searchBox.fill(term);
  }

  row(text: string): Locator {
    return this.page.getByRole('row').filter({ hasText: text });
  }

  async deleteRecord(email: string) {
    await this.row(email).getByTitle('Delete').click();
  }

  cell(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }
}
