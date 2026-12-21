// spec: specs/buttons.md
// seed: tests/seed.spec.ts
import { test, expect } from './fixtures';

test.describe('Tipos de clique', () => {
  test.beforeEach(async ({ buttonsPage }) => {
    // 1. Abrir https://demoqa.com/buttons
    await buttonsPage.visit();
  });

  test('deve mostrar a mensagem de clique duplo', async ({ buttonsPage }) => {
    // 2. Dar clique duplo no botão "Double Click Me"
    await buttonsPage.doubleClickButton.dblclick();

    await expect(buttonsPage.message('You have done a double click')).toBeVisible();
  });

  test('deve mostrar a mensagem de clique com o botão direito', async ({ buttonsPage }) => {
    // 2. Clicar com o botão direito em "Right Click Me"
    await buttonsPage.rightClickButton.click({ button: 'right' });

    await expect(buttonsPage.message('You have done a right click')).toBeVisible();
  });

  test('deve mostrar a mensagem de clique simples', async ({ buttonsPage }) => {
    // 2. Clicar uma vez em "Click Me"
    await buttonsPage.clickMeButton.click();

    await expect(buttonsPage.message('You have done a dynamic click')).toBeVisible();
  });

  test('deve ignorar clique simples no botão de clique duplo', async ({ buttonsPage }) => {
    // 2. Clicar uma vez em "Double Click Me"
    await buttonsPage.doubleClickButton.click();

    await expect(buttonsPage.message('You have done a double click')).toBeHidden();
  });
});
