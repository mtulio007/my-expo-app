# 🚀 Instruções para Rodar o App em Web com Expo Go

## Pré-requisitos

- Node.js instalado (versão 14+)
- npm ou yarn
- Expo CLI instalado globalmente: `npm install -g expo-cli`

## Passos para Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar o servidor Expo para Web
```bash
npm run web
```

Ou para rodar em localhost:
```bash
npm run web:localhost
```

### 3. Acessar a aplicação
- O navegador abrirá automaticamente em `http://localhost:19006`
- Se não abrir, acesse manualmente esse endereço

## Funcionalidades Implementadas

✅ **Cadastro de Produtos**
- Nome, descrição, preço e quantidade
- Editar e excluir produtos
- Visualizar lista de produtos

✅ **Cadastro de Clientes**
- Nome, email, telefone e endereço
- Editar e excluir clientes
- Visualizar lista de clientes

✅ **Cadastro de Pedidos**
- Selecionar cliente e produto
- Definir quantidade
- Validação de estoque
- Visualizar histórico de pedidos

✅ **Armazenamento Local**
- Dados persistem no navegador via AsyncStorage
- Sem necessidade de backend

## Estrutura do Projeto

```
my-expo-app/
├── app/                     # Páginas e rotas
│   ├── _layout.tsx         # Layout com abas
│   ├── index.tsx           # Tela inicial
│   ├── produtos.tsx        # Lista de produtos
│   ├── clientes.tsx        # Lista de clientes
│   ├── pedidos.tsx         # Lista de pedidos
│   ├── CadastroProduto.tsx # Formulário de produto
│   ├── CadastroCliente.tsx # Formulário de cliente
│   └── CadastroPedido.tsx  # Formulário de pedido
├── services/
│   └── storage.ts          # Serviço de armazenamento
├── types/
│   └── index.ts            # Tipos TypeScript
└── package.json            # Dependências
```

## Resolução de Problemas

### Problema: Porta 19006 já está em uso
```bash
# Use uma porta diferente
expo start --web --port 3000
```

### Problema: Erro "Module not found"
```bash
npm install
npm run web
```

### Problema: Dados não persistem
- Limpar cache do navegador: Ctrl+Shift+Delete
- Recarregar página: F5 ou Ctrl+R

## Dicas

- Use a aba **Produtos** para gerenciar o estoque
- Use a aba **Clientes** para cadastrar compradores
- Use a aba **Pedidos** para criar e visualizar vendas
- A tela inicial mostra estatísticas dos três módulos

## Próximas Melhorias

- [ ] Backend com Firebase
- [ ] Autenticação de usuários
- [ ] Relatórios em PDF
- [ ] Integração com API de pagamento
- [ ] App mobile (Android/iOS)

---

**Desenvolvido com React Native + Expo + TypeScript**
