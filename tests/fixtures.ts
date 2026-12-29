import { test as base, expect } from '@playwright/test';
import { ButtonsPage } from '../pages/buttons.page';
import { RadioButtonPage } from '../pages/radio-button.page';
import { TextBoxPage } from '../pages/text-box.page';
import { WebTablesPage } from '../pages/web-tables.page';

// O DemoQA carrega anúncios que cobrem botões e deixam os testes lentos.
// Bloquear esses hosts deixa a página previsível, sem mudar o que é testado.
const AD_HOSTS = /googlesyndication|doubleclick|googletagservices|adservice|adplus|ezoic/;

type Pages = {
  webTablesPage: WebTablesPage;
  textBoxPage: TextBoxPage;
  buttonsPage: ButtonsPage;
  radioButtonPage: RadioButtonPage;
};

export const test = base.extend<Pages>({
  page: async ({ page }, use) => {
    await page.route((url) => AD_HOSTS.test(url.hostname), (route) => route.abort());
    await use(page);
  },
  webTablesPage: async ({ page }, use) => {
    await use(new WebTablesPage(page));
  },
  textBoxPage: async ({ page }, use) => {
    await use(new TextBoxPage(page));
  },
  buttonsPage: async ({ page }, use) => {
    await use(new ButtonsPage(page));
  },
  radioButtonPage: async ({ page }, use) => {
    await use(new RadioButtonPage(page));
  },
});

export { expect };
