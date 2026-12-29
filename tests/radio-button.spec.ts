import { test, expect } from './fixtures';

test.describe('Radio Button', () => {
  test.beforeEach(async ({ radioButtonPage }) => {
    await radioButtonPage.visit();
  });

  test('deve mostrar a opção Yes como selecionada', async ({ radioButtonPage }) => {
    await radioButtonPage.yes.check();

    await expect(radioButtonPage.yes).toBeChecked();
    await expect(radioButtonPage.result).toHaveText('You have selected Yes');
  });

  test('deve trocar a seleção de Yes para Impressive', async ({ radioButtonPage }) => {
    await radioButtonPage.yes.check();
    await radioButtonPage.impressive.check();

    await expect(radioButtonPage.yes).not.toBeChecked();
    await expect(radioButtonPage.result).toHaveText('You have selected Impressive');
  });

  test('deve manter a opção No desabilitada', async ({ radioButtonPage }) => {
    await expect(radioButtonPage.no).toBeDisabled();
    await expect(radioButtonPage.result).toBeHidden();
  });
});
