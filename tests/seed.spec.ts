import { test } from './fixtures';

// Seed dos Test Agents (etapa 3). O planner e o generator rodam este teste
// antes de explorar: ele aplica o fixture do projeto (bloqueio de anúncios)
// e abre o DemoQA. Os testes gerados também usam este arquivo como modelo.
test.describe('Seed', () => {
  test('seed', async ({ page }) => {
    await page.goto('/');
  });
});
