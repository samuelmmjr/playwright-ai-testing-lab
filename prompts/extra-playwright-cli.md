# Extra: explorar a tela com o Playwright CLI em vez do MCP

Este extra não é uma das 5 etapas. Ele mostra a mesma exploração da etapa 1 feita com o [Playwright CLI](https://github.com/microsoft/playwright-cli), que o agente usa pelo terminal, com uma skill, em vez de um servidor MCP.

## Instalação (já feita neste repositório)

Com o Playwright 1.59 ou mais recente no projeto, o CLI já vem junto (`npx playwright cli`). A skill para o Claude Code foi instalada com:

```bash
npx playwright cli install --skills=claude
```

O comando cria `.claude/skills/playwright-cli/` e coloca `.playwright-cli/` no `.gitignore`, porque essa pasta guarda snapshots e logs de cada sessão.

Para usar o CLI fora do projeto, instale o pacote global: `npm install -g @playwright/cli@latest`.

## 1. Explorar a tela pelo CLI

```text
Use o playwright-cli para abrir https://demoqa.com/radio-button e listar os elementos
interativos com o nome acessível de cada um. Para cada botão de opção, gere o locator
com generate-locator. Não escreva testes ainda.
```

O agente roda comandos como estes, e você pode rodar os mesmos à mão:

```bash
npx playwright cli open https://demoqa.com/radio-button
npx playwright cli find "Impressive"
npx playwright cli generate-locator e42   # use o ref que o find mostrou
npx playwright cli close
```

## 2. Comparar com o MCP

Rode o mesmo pedido trocando "playwright-cli" por "Playwright MCP". Compare:

1. Os locators sugeridos são os mesmos?
2. Quanto da página entrou na conversa em cada caso? (No CLI, o snapshot fica em `.playwright-cli/` e o agente lê só o que precisa.)
3. Quantas aprovações de ferramenta você deu em cada caso?

O artigo que explica a comparação: https://playqalab.com.br/artigos/playwright-cli-ou-mcp
