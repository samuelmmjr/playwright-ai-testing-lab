import { test, expect } from './fixtures';

test.describe('Text Box', () => {
  test.beforeEach(async ({ textBoxPage }) => {
    await textBoxPage.visit();
  });

  test('deve exibir o resumo com os dados enviados', async ({ textBoxPage }) => {
    const email = `ana.${Date.now()}@mail.com`;

    await textBoxPage.submit({
      fullName: 'Ana Souza',
      email,
      currentAddress: 'Rua dos Testes, 100',
      permanentAddress: 'Avenida da Automação, 200',
    });

    await expect(textBoxPage.outputLine('Name', 'Ana Souza')).toBeVisible();
    await expect(textBoxPage.outputLine('Email', email)).toBeVisible();
  });

  test('deve recusar um e-mail inválido', async ({ textBoxPage }) => {
    await textBoxPage.submit({ fullName: 'Ana Souza', email: 'email-invalido' });

    await expect(textBoxPage.email).toHaveClass(/field-error/);
    await expect(textBoxPage.outputLine('Name', 'Ana Souza')).toBeHidden();
  });
});
