# Playwright AI Testing Lab

Quarto projeto do [PlayQALab](https://playqalab.com.br/qa-com-ia). Aqui você monta, passo a passo, um fluxo de testes com IA sobre o [DemoQA](https://demoqa.com), a mesma aplicação do [Playwright Automation Lab](https://github.com/samuelmmjr/playwright-automation-lab).

A ideia não é deixar a IA escrever a suíte sozinha. É usar a IA para explorar, planejar, gerar e consertar testes, mantendo as regras de um framework profissional.

## Etapas

| # | Etapa | Situação | Artigo |
| --- | --- | --- | --- |
| 1 | Configurar o Playwright MCP e explorar a aplicação | Pronta | [Playwright MCP](https://playqalab.com.br/artigos/playwright-mcp-claude) |
| 2 | Gerar testes com IA seguindo as regras do framework (`CLAUDE.md`) | Pronta | [Gerar testes com IA](https://playqalab.com.br/artigos/gerar-testes-playwright-com-ia) |
| 3 | Planejar, gerar e consertar testes com os Test Agents | Pronta | [Playwright Test Agents](https://playqalab.com.br/artigos/playwright-test-agents) |
| 4 | Criar uma skill que revisa os testes gerados | Pronta | [Claude Code para QA](https://playqalab.com.br/artigos/claude-code-para-qa) |
| 5 | Rodar no CI e comparar o que a IA acertou e errou | Em breve | Em breve |

## Como rodar

Requisitos: Node.js 20 ou mais recente.

```bash
npm install
npx playwright install chromium
npm test
```

## Usando com o Claude Code

O arquivo `.mcp.json` já configura o [Playwright MCP](https://github.com/microsoft/playwright-mcp). Ao abrir o projeto no Claude Code, aprove o servidor `playwright` e use o prompt da etapa 1 em [`prompts/01-explorar-web-tables.md`](prompts/01-explorar-web-tables.md).

Na etapa 2, o prompt de [`prompts/02-gerar-com-regras.md`](prompts/02-gerar-com-regras.md) gera a tela Text Box seguindo as regras.

Na etapa 3, os Test Agents do Playwright ficam em `.claude/agents/`. O passo a passo está em [`prompts/03-test-agents.md`](prompts/03-test-agents.md).

Na etapa 4, a skill [`revisar-testes`](.claude/skills/revisar-testes/SKILL.md) revisa os testes contra o `CLAUDE.md` e devolve um relatório. Digite `/revisar-testes` no Claude Code. O passo a passo está em [`prompts/04-skill-de-revisao.md`](prompts/04-skill-de-revisao.md).

> **Quer a revisão também no momento da escrita?** O plugin `qa-revisar` dos [QA Plugins para Claude Code](https://playqalab.com.br/kit) traz esta revisão com um agente revisor e uma guarda que bloqueia `waitForTimeout`, `force: true`, XPath e `.only` antes de o arquivo ser salvo.

O [`CLAUDE.md`](CLAUDE.md) traz as regras que a IA deve seguir neste repositório: locators por papel, nada de espera fixa, Page Object sem asserções e dados únicos por teste.

> **Quer usar essas regras no seu projeto?** O CLAUDE.md deste repositório é amarrado ao DemoQA. A versão completa é genérica, comentada regra a regra e tem variações para TypeScript, JavaScript e testes de API, com guia de adaptação e checklist de revisão. É gratuita: [receba no seu e-mail](https://playqalab.com.br/qa-com-ia#isca).

## Extra: Playwright CLI

Fora das 5 etapas, o repositório também tem a skill do [Playwright CLI](https://github.com/microsoft/playwright-cli) em `.claude/skills/playwright-cli/`. Ela faz a exploração da etapa 1 pelo terminal, sem servidor MCP. O passo a passo e a comparação estão em [`prompts/extra-playwright-cli.md`](prompts/extra-playwright-cli.md) e no artigo [Playwright CLI ou MCP](https://playqalab.com.br/artigos/playwright-cli-ou-mcp).

## Estrutura

```text
.claude/agents/               Test Agents: planner, generator e healer
.claude/skills/playwright-cli skill do Playwright CLI (extra)
.claude/skills/revisar-testes skill que revisa testes contra o CLAUDE.md
.mcp.json                     servidores Playwright MCP e playwright-test
CLAUDE.md                     regras do projeto para a IA
pages/buttons.page.ts         Page Object da tela Buttons
pages/radio-button.page.ts    Page Object da tela Radio Button
pages/text-box.page.ts        Page Object da tela Text Box
pages/web-tables.page.ts      Page Object da tela Web Tables
prompts/                      prompts de cada etapa
specs/buttons.md              plano de testes no formato do planner
tests/buttons.spec.ts         testes da tela Buttons
tests/radio-button.spec.ts    testes da tela Radio Button
tests/fixtures.ts             test com bloqueio de anúncios e Page Objects
tests/seed.spec.ts            seed dos Test Agents
tests/text-box.spec.ts        testes da tela Text Box
tests/web-tables.spec.ts      testes da tela Web Tables
```

## Outros projetos do Lab

- [Playwright Starter Lab](https://github.com/samuelmmjr/playwright-starter-lab): fundamentos
- [Playwright Automation Lab](https://github.com/samuelmmjr/playwright-automation-lab): estrutura, API, fixtures e CI
- [Professional Playwright Framework](https://github.com/samuelmmjr/professional-playwright-framework): arquitetura e engenharia
