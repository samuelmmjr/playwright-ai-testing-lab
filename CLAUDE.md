# Regras do projeto para a IA

Este repositório é o AI Testing Lab do PlayQALab. Ele testa o DemoQA (https://demoqa.com) com Playwright e TypeScript.
Antes de criar ou alterar um teste, siga as regras abaixo. Se uma regra impedir o que foi pedido, diga isso em vez de contorná-la.

## Estrutura

- `pages/`: um Page Object por tela. Ele guarda locators e ações, nunca asserções.
- `tests/`: specs que descrevem comportamento. Use sempre o `test` de `tests/fixtures.ts`, que bloqueia anúncios e entrega os Page Objects.
- `prompts/`: prompts usados em cada etapa do projeto.

## Locators

1. Prefira `getByRole` com `name`, depois `getByLabel`, depois `getByPlaceholder` e `getByText`.
2. Use `getByTestId` só se o elemento tiver `data-testid`.
3. Não use XPath, nem seletores CSS por classe ou por posição (`nth-child`, `.first()` sem motivo).
4. Se um elemento não tem nome acessível, registre isso como achado em vez de escolher um seletor frágil.

## Esperas e asserções

- Nunca use `page.waitForTimeout`. Espere por estado com asserções web-first (`await expect(locator).toBeVisible()`).
- Cada teste termina com pelo menos uma asserção sobre o resultado que importa para o usuário.
- Asserções ficam nos testes, não nos Page Objects.

## Dados de teste

- Gere dados únicos (por exemplo, e-mail com `Date.now()`) para os testes poderem rodar em paralelo.
- Não use dados pessoais reais.

## Nomes

- Títulos de teste em português, começando com "deve".
- Arquivos em kebab-case: `web-tables.page.ts`, `web-tables.spec.ts`.

## Test Agents (planner, generator, healer)

- Planos ficam em `specs/`, em Markdown. Um plano só vira teste depois de revisado.
- O generator escreve com `page` direto. Antes do merge, mova os locators para o Page Object da tela e mantenha as asserções no teste.
- O healer pode marcar um teste com `test.fixme()` quando acha que a aplicação está quebrada. Isso nunca entra no merge sem alguém confirmar o bug.
- Depois de atualizar o Playwright, rode `npx playwright init-agents --loop=claude` de novo e confira se o `.mcp.json` manteve os dois servidores.

## Revisão

- Antes de entregar testes novos, rode a skill `revisar-testes` (`/revisar-testes`) e trate os achados marcados como "bloqueia".
- Se um achado for falso positivo, ajuste `.claude/skills/revisar-testes/SKILL.md` em vez de ignorar a regra em silêncio.

## Antes de entregar

- Rode `npm run typecheck` e `npm test`.
- Explique o que mudou e por quê. Se usou o Playwright MCP para explorar a tela, diga quais locators vieram da exploração.
