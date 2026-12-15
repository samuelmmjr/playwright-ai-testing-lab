# Etapa 1: explorar a tela Web Tables com o Playwright MCP

Prompt usado no Claude Code, com o servidor do `.mcp.json` ativo:

```text
Use o Playwright MCP para abrir https://demoqa.com/webtables.
Adicione um registro com dados fictícios e depois exclua esse registro.
No fim, me devolva:
- os passos que você executou;
- o locator que você usaria em cada campo e botão, priorizando getByRole e getByLabel;
- qualquer elemento que não tinha nome acessível.
Não escreva testes ainda.
```

## O que fazer com a resposta

1. Compare os locators sugeridos com as regras do `CLAUDE.md`.
2. Leve os aprovados para `pages/web-tables.page.ts`.
3. Anote os elementos sem nome acessível. Na Web Tables, os campos do formulário não têm rótulo associado, por isso o Page Object usa `getByPlaceholder`.

O artigo que explica esta etapa: https://playqalab.com.br/artigos/playwright-mcp-claude
