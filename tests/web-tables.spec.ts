import { test, expect } from './fixtures';
import { type WebTableRecord } from '../pages/web-tables.page';

const newRecord = (): WebTableRecord => ({
  firstName: 'Ana',
  lastName: 'Souza',
  email: `ana.${Date.now()}@mail.com`,
  age: 30,
  salary: 5000,
  department: 'QA',
});

test.describe('Web Tables', () => {
  test.beforeEach(async ({ webTablesPage }) => {
    await webTablesPage.visit();
  });

  test('deve adicionar um registro', async ({ webTablesPage }) => {
    const record = newRecord();

    await webTablesPage.addRecord(record);

    await expect(webTablesPage.cell(record.email)).toBeVisible();
  });

  test('deve excluir um registro encontrado pela busca', async ({ webTablesPage }) => {
    const record = newRecord();
    await webTablesPage.addRecord(record);

    await webTablesPage.search(record.email);
    await webTablesPage.deleteRecord(record.email);

    await expect(webTablesPage.cell(record.email)).toBeHidden();
  });
});
