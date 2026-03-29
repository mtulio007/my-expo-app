# 🚀 Guia Rápido - Cadastro App

## Como Iniciar o App

### Passo 1: Instalar Dependências
```bash
cd "c:\Users\mtuli\OneDrive\Documentos\React Projects\my-expo-app"
npm install
```

### Passo 2: Iniciar o Expo
```bash
npm start
```

### Passo 3: Executar no Dispositivo
- **Android**: Pressione `a` no terminal
- **iOS**: Pressione `i` no terminal
- **Web**: Pressione `w` no terminal

Você também pode escanear o QR code com o app Expo Go.

---

## 📊 Estrutura do App

O app possui 4 abas principais:

### 1️⃣ **Início (Home)**
- Dashboard com estatísticas
- Acesso rápido às funcionalidades principais
- Menu de atalhos

### 2️⃣ **Produtos**
- 📋 Lista todos os produtos
- ➕ Novo: Cadastrar novo produto
- ✏️ Editar: Clique no ícone de lápis
- 🗑️ Excluir: Clique no ícone de lixeira

### 3️⃣ **Clientes**
- 📋 Lista todos os clientes
- ➕ Novo: Cadastrar novo cliente
- ✏️ Editar: Clique no ícone de lápis
- 🗑️ Excluir: Clique no ícone de lixeira

### 4️⃣ **Pedidos**
- 📋 Histórico de todos os pedidos
- ➕ Novo: Criar novo pedido
- 🗑️ Excluir: Clique no ícone de lixeira

---

## 🎯 Como Usar

### ➕ Cadastrar um Produto

1. Toque na aba **"Produtos"**
2. Toque no botão **"Novo"** no canto superior direito
3. Preencha os campos:
   - **Nome**: Nome do produto (obrigatório)
   - **Descrição**: Descrição (opcional)
   - **Preço**: Valor em R$ (obrigatório)
   - **Quantidade**: Número de unidades (obrigatório)
4. Toque em **"Cadastrar Produto"**

### ✏️ Editar um Produto

1. Na aba **"Produtos"**, encontre o produto
2. Toque no ícone ✏️ (lápis)
3. Modifique os campos desejados
4. Toque em **"Atualizar Produto"**

### 🗑️ Excluir um Produto

1. Na aba **"Produtos"**, encontre o produto
2. Toque no ícone 🗑️ (lixeira)
3. Confirme a exclusão

---

### ➕ Cadastrar um Cliente

1. Toque na aba **"Clientes"**
2. Toque no botão **"Novo"** no canto superior direito
3. Preencha os campos:
   - **Nome**: Nome completo (obrigatório)
   - **E-mail**: E-mail do cliente (obrigatório)
   - **Telefone**: Contato (opcional)
   - **Endereço**: Endereço completo (opcional)
4. Toque em **"Cadastrar Cliente"**

### ✏️ Editar um Cliente

1. Na aba **"Clientes"**, encontre o cliente
2. Toque no ícone ✏️ (lápis)
3. Modifique os campos desejados
4. Toque em **"Atualizar Cliente"**

---

### ➕ Criar um Pedido

1. Toque na aba **"Pedidos"**
2. Toque no botão **"Novo"** no canto superior direito
3. **Selecione um Cliente**:
   - Toque no seletor de cliente
   - Busque ou selecione um cliente
4. **Selecione um Produto**:
   - Toque no seletor de produto
   - Busque ou selecione um produto
5. **Digite a Quantidade**:
   - Digite a quantidade desejada
   - O total será calculado automaticamente
6. Toque em **"Confirmar Pedido"**

### 📋 Visualizar Pedidos

1. Toque na aba **"Pedidos"**
2. Veja a lista de todos os pedidos realizados
3. Cada card mostra:
   - Nome do cliente
   - Nome do produto
   - Quantidade
   - Preço unitário
   - Total do pedido
   - Data e hora

---

## 💡 Dicas Úteis

✅ **Busca Rápida**: Ao criar um pedido, use a busca para encontrar clientes/produtos rapidamente

✅ **Validação Automática**: O app valida automaticamente se há quantidade em estoque

✅ **Atualização de Dados**: Deslize para baixo em qualquer lista para atualizar os dados

✅ **IDs Únicos**: Cada produto, cliente e pedido recebe um ID único automaticamente

✅ **Dados Persistem**: Seus dados são salvos localmente no dispositivo

---

## ⚠️ Informações Importantes

### Campos Obrigatórios

**Produto**:
- Nome ✓
- Preço ✓
- Quantidade ✓

**Cliente**:
- Nome ✓
- E-mail ✓

**Pedido**:
- Cliente ✓
- Produto ✓
- Quantidade ✓
- Deve ter estoque disponível ✓

### Validações

- A quantidade em um pedido não pode exceder o estoque disponível
- E-mail deve ter formato válido
- Preço deve ser um número positivo
- Quantidade deve ser um número inteiro

---

## 🆘 Problemas Comuns

### P: O app não carrega
**R**: 
- Limpe o cache: `expo start --clear`
- Reinstale as dependências: `rm -rf node_modules && npm install`

### P: Dados desaparecem ao reiniciar o app
**R**: Todos os dados são salvos no AsyncStorage do dispositivo. Se desapareceram, tente novamente entrar no app.

### P: Não consigo criar um pedido
**R**: Certifique-se de:
- Selecionar um cliente válido
- Selecionar um produto com estoque disponível
- Preencher a quantidade
- A quantidade não ultrapassa o estoque

### P: Erro ao atualizar um produto/cliente
**R**: Tente voltar para a lista e tentar novamente.

---

## 📱 Compatibilidade

- ✅ Android
- ✅ iOS
- ✅ Web

---

## 🔐 Armazenamento de Dados

Todos os dados são armazenados **localmente no dispositivo**:
- Nenhum dado é enviado para servidores
- Dados são salvos automaticamente
- Para restaurar dados, você precisa fazer backup

---

## 📞 Suporte

Para mais informações, consulte:
- [Documentação Técnica](./TECNICO.md)
- [README Completo](./README.md)
- [Documentação Expo](https://docs.expo.dev/)

---

**Desenvolvido com ❤️ usando React Native e Expo**
