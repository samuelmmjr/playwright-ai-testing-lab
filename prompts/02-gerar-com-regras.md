# Etapa 2: gerar testes com IA seguindo as regras do projeto

A etapa 1 usou a IA para explorar. Aqui ela escreve código, e o `CLAUDE.md` define como.

## Prompt sem contexto (o que não fazer)

```text
Escreva testes Playwright para https://demoqa.com/text-box.
```

O resultado costuma vir com os problemas que o artigo da etapa 2 mostra: seletores por XPath ou classe, `waitForTimeout`, tudo dentro do teste, sem Page Object, asserções fracas e dados fixos.

## Prompt usado no projeto

Com o `CLAUDE.md` na raiz, o Claude Code já recebe as regras. O prompt só precisa dizer o que testar:

```text
Use o Playwright MCP para explorar https://demoqa.com/text-box.
Depois crie, seguindo o CLAUDE.md:
- pages/text-box.page.ts com os campos, o botão Submit e o resumo exibido após o envio;
- tests/text-box.spec.ts com dois testes: envio com dados válidos e e-mail inválido.
Use o fixture de tests/fixtures.ts. Liste os elementos sem nome acessível que encontrar.
Rode npm run typecheck e npm test antes de terminar.
```

## Revisão humana

Antes de aceitar o código gerado, confira:

1. Algum locator fere a ordem do `CLAUDE.md`? Se sim, há um motivo registrado?
2. As asserções verificam o que importa para o usuário (o resumo aparece, o e-mail inválido é recusado)?
3. Os dados são únicos e fictícios?
4. Os achados de acessibilidade foram registrados?

No Text Box, a revisão aceitou um locator por id no campo "Permanent Address", porque ele não tem rótulo associado nem placeholder. O motivo ficou comentado no Page Object.

O artigo que explica esta etapa: https://playqalab.com.br/artigos/gerar-testes-playwright-com-ia
