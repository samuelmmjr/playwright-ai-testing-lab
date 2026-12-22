# Etapa 3: planejar, gerar e consertar testes com os Test Agents

Os Test Agents do Playwright são três subagentes: o **planner** explora a aplicação e escreve um plano em Markdown, o **generator** transforma o plano em testes e o **healer** roda os testes que falham e tenta consertá-los.

## Instalação (já feita neste repositório)

```bash
npx playwright init-agents --loop=claude
```

O comando cria:

- `.claude/agents/playwright-test-planner.md`, `playwright-test-generator.md` e `playwright-test-healer.md`;
- `specs/`, para os planos;
- `tests/seed.spec.ts`, o teste que prepara o ambiente antes de cada agente;
- o servidor `playwright-test` no `.mcp.json`.

Atenção: o comando **substitui** o `.mcp.json`. Neste projeto ele já tinha o servidor `playwright` da etapa 1, então os dois foram juntados à mão.

O `tests/seed.spec.ts` foi ajustado para usar o fixture do projeto (que bloqueia anúncios) e abrir o DemoQA.

## 1. Planner

```text
Use o agente playwright-test-planner para criar um plano de testes da tela
https://demoqa.com/buttons. Use tests/seed.spec.ts como seed.
Salve em specs/buttons.md. Inclua pelo menos um caso negativo.
```

Revise o plano antes de seguir: ele decide o que será testado.

## 2. Generator

```text
Use o agente playwright-test-generator para gerar os testes de specs/buttons.md.
Depois, siga o CLAUDE.md: mova os locators para pages/buttons.page.ts,
use o test de tests/fixtures.ts e escreva os títulos em português começando com "deve".
```

## 3. Healer

```text
Use o agente playwright-test-healer para rodar tests/buttons.spec.ts e consertar o que falhar.
Não aceite test.fixme() sem explicar qual comportamento da aplicação está errado.
```

## Revisão

1. O plano cobre o caminho feliz e pelo menos um caso negativo?
2. O teste gerado seguiu o `CLAUDE.md` depois do ajuste (Page Object, locators por papel, sem espera fixa)?
3. Se o healer mudou um locator ou uma asserção, a mudança faz sentido, ou ele só "fez passar"?

O artigo que explica esta etapa: https://playqalab.com.br/artigos/playwright-test-agents
