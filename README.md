# 📦 Cadastro App - Aplicativo Mobile

Um aplicativo mobile completo desenvolvido com React Native e Expo para gerenciar cadastro de produtos, clientes e pedidos.

## ✨ Funcionalidades

### 📊 Dashboard
- Visualização rápida de estatísticas (total de produtos, clientes e pedidos)
- Menu de ações rápidas para acessar as principais funções
- Interface intuitiva e amigável

### 🛍️ Gestão de Produtos
- ✅ **Cadastrar** novos produtos com nome, descrição, preço e quantidade
- ✏️ **Editar** produtos existentes
- 🗑️ **Excluir** produtos
- 📋 **Listar** todos os produtos com visualização de preço e quantidade

### 👥 Gestão de Clientes
- ✅ **Cadastrar** novos clientes com nome, e-mail, telefone e endereço
- ✏️ **Editar** dados de clientes
- 🗑️ **Excluir** clientes
- 📋 **Listar** todos os clientes com informações de contato

### 📦 Gestão de Pedidos
- ✅ **Criar** pedidos com seleção visual de cliente e produto
- 📊 **Calcular automaticamente** o total do pedido
- 🔍 **Validação** de quantidade em estoque
- 📋 **Visualizar** histórico de pedidos
- 🗑️ **Excluir** pedidos

## 🎨 Design

- **Interface moderna** com cores corporativas
- **Navegação intuitiva** por abas
- **Componentes responsivos** e bem organizados
- **Ícones visuais** para melhor experiência
- **Tema claro** e agradável ao olhar

## 📱 Tecnologias Utilizadas

- **React Native** - Framework principal
- **Expo** - Plataforma de desenvolvimento
- **TypeScript** - Tipagem de dados
- **AsyncStorage** - Armazenamento local
- **Expo Router** - Navegação
- **Expo Vector Icons** - Ícones

## 🚀 Como Iniciar

### Pré-requisitos
- Node.js instalado
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`

### Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Inicie o projeto:**
```bash
npm start
```

3. **Abra no seu dispositivo:**
- iOS: Pressione `i`
- Android: Pressione `a`
- Web: Pressione `w`

## 📋 Como Usar

### Cadastrar Produto
1. Toque na aba **"Produtos"**
2. Toque no botão **"Novo"**
3. Preencha os dados: Nome, Descrição, Preço e Quantidade
4. Toque em **"Cadastrar Produto"**

### Editar Produto
1. Na aba **"Produtos"**, toque no ícone ✏️ do produto
2. Modifique os dados necessários
3. Toque em **"Atualizar Produto"**

### Cadastrar Cliente
1. Toque na aba **"Clientes"**
2. Toque no botão **"Novo"**
3. Preencha os dados: Nome, E-mail, Telefone e Endereço
4. Toque em **"Cadastrar Cliente"**

### Criar Pedido
1. Toque na aba **"Pedidos"**
2. Toque no botão **"Novo"**
3. Selecione um cliente
4. Selecione um produto
5. Digite a quantidade desejada
6. Revise o total e toque em **"Confirmar Pedido"**

## 🗄️ Armazenamento de Dados

Todos os dados são armazenados localmente no dispositivo usando **AsyncStorage**:
- **Produtos**: Chave `@cadastro_app:produtos`
- **Clientes**: Chave `@cadastro_app:clientes`
- **Pedidos**: Chave `@cadastro_app:pedidos`

## 🔒 Segurança

O aplicativo não conecta a servidores externos. Todos os dados são armazenados localmente no dispositivo do usuário.

## 📦 Estrutura do Projeto

```
my-expo-app/
├── app/
│   ├── _layout.tsx              # Configuração de rotas
│   ├── index.tsx                # Tela inicial/Dashboard
│   ├── produtos.tsx             # Listagem de produtos
│   ├── clientes.tsx             # Listagem de clientes
│   ├── pedidos.tsx              # Listagem de pedidos
│   ├── CadastroProduto.tsx      # Cadastro/edição de produto
│   ├── CadastroCliente.tsx      # Cadastro/edição de cliente
│   └── CadastroPedido.tsx       # Criação de pedido
├── services/
│   └── storage.ts               # Serviço de armazenamento
├── types/
│   └── index.ts                 # Definições de tipos TypeScript
├── components/                  # Componentes reutilizáveis
├── constants/                   # Constantes da aplicação
└── package.json                 # Dependências do projeto
```

## 💡 Dicas de Uso

- Use a função de busca ao selecionar cliente/produto em um pedido para encontrar itens rapidamente
- O app valida automaticamente a quantidade em estoque ao criar um pedido
- Deslize para baixo em qualquer lista para atualizar os dados
- Cada produto, cliente e pedido recebe um ID único e automático

## 🆘 Troubleshooting

### Dados não aparecem
- Limpe o cache: `expo start --clear`
- Verifique se os dados foram salvos corretamente

### Erro ao criar pedido
- Certifique-se de que há quantidade em estoque do produto
- Verifique se cliente e produto foram selecionados

### App não inicia
- Delete `node_modules`: `rm -rf node_modules`
- Reinstale: `npm install`

## 📝 Licença

Projeto desenvolvido com fins educacionais.

## 🤝 Suporte

Para dúvidas ou problemas, verifique a documentação do Expo em: https://docs.expo.dev/

---

**Versão**: 1.0.0  
**Data**: Fevereiro de 2026  
**Desenvolvido com ❤️ usando React Native e Expo**
