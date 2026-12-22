# DemoQA Buttons - Plano de testes

## Visão geral da aplicação

A tela https://demoqa.com/buttons tem três botões. Cada um reage a um tipo de clique e mostra uma mensagem abaixo dos botões:

- **Double Click Me**: responde a clique duplo.
- **Right Click Me**: responde ao clique com o botão direito.
- **Click Me**: responde a clique simples.

## Cenários de teste

### 1. Tipos de clique

**Seed:** `tests/seed.spec.ts`

#### 1.1 Clique duplo mostra a mensagem de clique duplo

**Passos:**
1. Abrir https://demoqa.com/buttons
2. Dar clique duplo no botão "Double Click Me"

**Resultado esperado:**
- A mensagem "You have done a double click" aparece

#### 1.2 Clique com o botão direito mostra a mensagem de clique direito

**Passos:**
1. Abrir https://demoqa.com/buttons
2. Clicar com o botão direito em "Right Click Me"

**Resultado esperado:**
- A mensagem "You have done a right click" aparece

#### 1.3 Clique simples mostra a mensagem de clique dinâmico

**Passos:**
1. Abrir https://demoqa.com/buttons
2. Clicar uma vez em "Click Me"

**Resultado esperado:**
- A mensagem "You have done a dynamic click" aparece

#### 1.4 Clique simples no botão de clique duplo não mostra mensagem

**Passos:**
1. Abrir https://demoqa.com/buttons
2. Clicar uma vez em "Double Click Me"

**Resultado esperado:**
- A mensagem "You have done a double click" não aparece
