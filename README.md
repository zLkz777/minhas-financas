# 💸 Minhas Finanças

App de controle financeiro pessoal e familiar. Funciona como PWA (pode ser instalado no celular como app).

---

## 🚀 Como publicar (passo a passo para iniciantes)

### Pré-requisitos
- Conta no GitHub (você já tem ✅)
- VS Code instalado (você já tem ✅)
- Node.js instalado — baixe em: https://nodejs.org (versão LTS)

---

### PASSO 1 — Abrir o projeto no VS Code

1. Abra o VS Code
2. Clique em **File > Open Folder**
3. Selecione a pasta `minhas-financas`

---

### PASSO 2 — Instalar as dependências

1. No VS Code, abra o terminal: menu **Terminal > New Terminal**
2. Digite o comando abaixo e pressione Enter:

```
npm install
```

Aguarde terminar (pode demorar 1-2 minutos).

---

### PASSO 3 — Testar no seu computador

No terminal, digite:

```
npm run dev
```

Abra o navegador em: **http://localhost:5173**

Você verá o app funcionando! Para parar, pressione `Ctrl + C` no terminal.

---

### PASSO 4 — Publicar no GitHub

1. No VS Code, clique no ícone de **Source Control** (barra lateral esquerda, parece um galho)
2. Clique em **"Publish to GitHub"**
3. Dê o nome `minhas-financas` ao repositório
4. Escolha **Private** (privado) — só você tem acesso ao código
5. Clique em **Publish**

---

### PASSO 5 — Publicar no Vercel (gerar o link do app)

1. Acesse: https://vercel.com
2. Clique em **"Sign up"** e escolha **"Continue with GitHub"**
3. Clique em **"Add New Project"**
4. Selecione o repositório `minhas-financas`
5. Clique em **"Deploy"** (não precisa mudar nada)
6. Aguarde ~1 minuto — o Vercel vai te dar um link tipo:
   `https://minhas-financas-xyz.vercel.app`

**Pronto! Esse link funciona para sempre e é gratuito.**

---

### PASSO 6 — Instalar no celular como app

**No iPhone (Safari):**
1. Abra o link no Safari
2. Toque no botão de compartilhar (quadrado com seta pra cima)
3. Role para baixo e toque em **"Adicionar à Tela de Início"**
4. Toque em **"Adicionar"**

**No Android (Chrome):**
1. Abra o link no Chrome
2. O Chrome vai mostrar um banner "Instalar app" — toque nele
3. Ou: toque nos 3 pontinhos > "Adicionar à tela inicial"

---

## 📲 Compartilhar com a família

Basta enviar o link pelo WhatsApp! Cada pessoa instala no próprio celular.

> ⚠️ **Importante:** os dados de cada pessoa ficam salvos **no celular dela**. Não são compartilhados entre os celulares — cada um tem o seu controle.

---

## 🔄 Como atualizar o app depois

Toda vez que você mudar o código no VS Code e fazer **Commit + Push** para o GitHub, o Vercel atualiza o app automaticamente em menos de 1 minuto.

---

## ❓ Problemas comuns

**"npm não é reconhecido"** → Você precisa instalar o Node.js: https://nodejs.org

**"Erro ao publicar no GitHub"** → Faça login no VS Code com sua conta GitHub:
1. Clique no ícone de pessoa (canto inferior esquerdo do VS Code)
2. Clique em "Sign in with GitHub"

**O app sumiu os dados** → Isso não deve acontecer com a nova versão, mas se acontecer, verifique se está abrindo no mesmo navegador.
