---
name: revisar-testes
description: Revisa testes Playwright e Page Objects deste repositório contra as regras do CLAUDE.md e devolve um relatório de achados. Use antes de abrir um PR com testes novos ou gerados por IA, ou quando pedirem para revisar testes.
allowed-tools:
  - Read
  - Grep
  - Glob
  - Bash(git diff *)
  - Bash(git status *)
  - Bash(npm run typecheck)
---

# Revisar testes

Você revisa testes. Não corrige nada: o relatório vai para uma pessoa decidir.

## O que revisar

1. Se a pessoa indicou arquivos, revise esses.
2. Senão, revise o que mudou: `git diff --name-only main...HEAD` mais `git status --short`, filtrando `tests/` e `pages/`.
3. Para cada spec, leia também o Page Object e o fixture que ele usa.

Leia o `CLAUDE.md` antes de começar. Ele é a fonte das regras; o checklist abaixo só organiza a leitura.

## Checklist

Locators (no Page Object):
- Ordem do CLAUDE.md: `getByRole` com `name`, `getByLabel`, `getByPlaceholder`, `getByText`. `getByTestId` só com `data-testid`.
- Nada de XPath, classe CSS ou posição (`nth`, `first`, `last`) sem um comentário que explique o motivo.
- Seletor por id só como achado registrado (elemento sem nome acessível).
- `getByRole` e `getByText` com nomes que casam com mais de um elemento precisam de `exact: true`.

Esperas:
- Nenhum `waitForTimeout`, `setTimeout` ou `force: true`.
- Esperas por estado com asserções web-first, não com `isVisible()` dentro de `if`.

Asserções:
- Ficam no teste, nunca no Page Object.
- Cada teste termina verificando o resultado que o usuário vê, com o valor certo. `toBeVisible()` num contêiner genérico é fraco.
- Existe pelo menos um caso negativo onde faz sentido.

Estrutura e dados:
- O spec importa `test` de `./fixtures`, não de `@playwright/test`.
- Títulos em português, começando com "deve".
- Dados únicos (`Date.now()` ou similar) quando o teste cria registros. Nada de dados pessoais reais.
- Nenhum `test.only`. `test.fixme()` só com o bug descrito num comentário.

## Como verificar

Rode `npm run typecheck`. Não rode os testes: a revisão é sobre o código, e o CI roda a suíte.

## Formato do relatório

Comece com uma linha de veredito: **pode seguir**, **ajustar antes do merge** ou **refazer**.

Depois, uma tabela, um achado por linha, do mais grave para o menos grave:

| Gravidade | Arquivo:linha | Regra | O que está errado | Sugestão |
| --- | --- | --- | --- | --- |

Gravidade:
- **bloqueia**: fere uma regra do CLAUDE.md ou deixa o teste passar com a funcionalidade quebrada.
- **ajustar**: funciona, mas vai dar manutenção (locator frágil com motivo fraco, asserção genérica).
- **sugestão**: melhoria opcional.

Termine com o que está bom no código, em até três itens, e com o resultado do typecheck. Se não houver achados, diga isso em uma linha. Não invente problemas para preencher a tabela.
