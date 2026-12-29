# Etapa 4: uma skill que revisa os testes gerados

Nas etapas anteriores, a revisão dependia de alguém lembrar o checklist. Aqui ele vira uma skill do Claude Code: um arquivo em `.claude/skills/revisar-testes/SKILL.md` que o Claude carrega quando você pede uma revisão, ou quando você digita `/revisar-testes`.

A skill só revisa. Ela lê o `CLAUDE.md`, olha os testes que mudaram, roda o typecheck e devolve um relatório com veredito e achados. Quem decide o que corrigir é você.

## 1. Gerar os testes da tela Radio Button

```text
Use o Playwright MCP para explorar https://demoqa.com/radio-button.
Crie pages/radio-button.page.ts e tests/radio-button.spec.ts seguindo o CLAUDE.md.
Cubra: selecionar Yes, trocar para Impressive e a opção No desabilitada.
```

## 2. Revisar antes do commit

```text
/revisar-testes tests/radio-button.spec.ts
```

Ou, sem o comando:

```text
Revise os testes que mudaram nesta branch.
```

## 3. Decidir

Leia o relatório e peça as correções que fazem sentido:

```text
Corrija os achados marcados como "bloqueia". Deixe os de "sugestão" como estão.
```

Depois rode a skill de novo. O objetivo é um veredito "pode seguir" sem achados que bloqueiam.

## Exemplo

O código abaixo é um exemplo ilustrativo de primeira versão, com problemas comuns em testes gerados. Ele não está no repositório:

```ts
import { test, expect } from '@playwright/test';

test('radio yes', async ({ page }) => {
  await page.goto('/radio-button');
  await page.locator('label[for="yesRadio"]').click();
  await page.waitForTimeout(1000);
  await expect(page.locator('.text-success')).toBeVisible();
});
```

Um relatório no formato da skill para esse código:

```text
Veredito: refazer

| Gravidade | Arquivo:linha | Regra | O que está errado | Sugestão |
| bloqueia | radio-button.spec.ts:1 | fixture do projeto | importa test de @playwright/test | importar de ./fixtures |
| bloqueia | radio-button.spec.ts:6 | nunca waitForTimeout | espera fixa de 1 s | remover; a asserção já espera |
| bloqueia | radio-button.spec.ts:7 | asserção sobre o resultado | .text-success visível não diz qual opção | toHaveText('You have selected Yes') |
| ajustar | radio-button.spec.ts:5 | locators por papel/rótulo | seletor CSS por atributo | getByLabel('Yes', { exact: true }) no Page Object |
| ajustar | radio-button.spec.ts:3 | títulos com "deve" | título "radio yes" | "deve mostrar a opção Yes como selecionada" |

Bom: cobre o caminho feliz; usa baseURL no goto.
Typecheck: ok.
```

A versão revisada é a que está em `pages/radio-button.page.ts` e `tests/radio-button.spec.ts`.

## Revisão

1. A skill citou a regra do `CLAUDE.md` em cada achado, ou inventou regras?
2. Algum achado é falso positivo? Se sim, ajuste o checklist da skill, não só o teste.
3. O veredito final bate com o que você mergearia?

O artigo que explica esta etapa: https://playqalab.com.br/artigos/claude-code-para-qa
