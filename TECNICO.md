# 📚 Documentação Técnica - Cadastro App

## Visão Geral da Arquitetura

O aplicativo segue uma arquitetura modular com separação clara entre camadas de apresentação, lógica de negócio e armazenamento de dados.

```
┌─────────────────────────────────────┐
│      Camada de Apresentação         │
│  (Telas e Componentes React Native) │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│    Camada de Lógica de Negócio      │
│  (Hooks, Utilitários, Helpers)      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│    Camada de Persistência           │
│  (AsyncStorage Service)             │
└─────────────────────────────────────┘
```

## 📁 Estrutura de Pastas

### `/app`
Contém todas as telas da aplicação organizadas por funcionalidade:
- `index.tsx` - Dashboard inicial
- `_layout.tsx` - Configuração de navegação
- `produtos.tsx` - Listagem de produtos
- `clientes.tsx` - Listagem de clientes
- `pedidos.tsx` - Listagem de pedidos
- `CadastroProduto.tsx` - Cadastro/edição de produto
- `CadastroCliente.tsx` - Cadastro/edição de cliente
- `CadastroPedido.tsx` - Criação de pedido

### `/services`
Serviços de aplicação:
- `storage.ts` - Gerenciamento de persistência de dados com AsyncStorage

### `/types`
Definições de tipos TypeScript:
- `index.ts` - Interfaces: `Produto`, `Cliente`, `Pedido`

### `/utils`
Utilitários e funções auxiliares:
- `helpers.ts` - Funções de formatação, validação e constantes

### `/components`
Componentes reutilizáveis (estrutura para expansão futura)

### `/constants`
Constantes da aplicação

## 🔄 Fluxo de Dados

### Exemplo: Criar um Novo Produto

```
┌─────────────────────────────────────────────────────────────┐
│ CadastroProduto.tsx (Tela)                                  │
│ - Estado local: nome, descricao, preco, quantidade          │
│ - Validação de entrada                                      │
└────────────────────┬────────────────────────────────────────┘
                     │ handleSalvar()
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ adicionarProduto() (Service)                                │
│ - Carrega produtos existentes                               │
│ - Adiciona novo produto                                     │
│ - Salva no AsyncStorage                                     │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ AsyncStorage (Persistência)                                 │
│ Chave: @cadastro_app:produtos                               │
│ Valor: Array[Produto] (serializado como JSON)               │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Componentes Principais

### Interfaces TypeScript

```typescript
// Produto
interface Produto {
  id: string;              // UUID gerado automaticamente
  nome: string;            // Nome do produto
  descricao: string;       // Descrição (opcional)
  preco: number;           // Preço em reais
  quantidade: number;      // Quantidade em estoque
  dataCadastro: string;    // Data ISO
}

// Cliente
interface Cliente {
  id: string;              // UUID gerado automaticamente
  nome: string;            // Nome completo
  email: string;           // E-mail único
  telefone: string;        // Telefone com DDD
  endereco: string;        // Endereço completo
  dataCadastro: string;    // Data ISO
}

// Pedido
interface Pedido {
  id: string;              // UUID gerado automaticamente
  clienteId: string;       // Referência ao cliente
  clienteNome: string;     // Nome do cliente (snapshot)
  produtoId: string;       // Referência ao produto
  produtoNome: string;     // Nome do produto (snapshot)
  quantidade: number;      // Quantidade solicitada
  precoUnitario: number;   // Preço na época do pedido
  total: number;           // Total = quantidade * preço
  dataPedido: string;      // Data ISO
}
```

### Serviços de Storage

#### Operações de Produto
- `carregarProdutos()` - Retorna array de todos os produtos
- `adicionarProduto(produto)` - Adiciona novo produto
- `atualizarProduto(produto)` - Atualiza produto existente
- `excluirProduto(id)` - Remove produto
- `salvarProdutos(array)` - Salva array completo

#### Operações de Cliente
- `carregarClientes()` - Retorna array de todos os clientes
- `adicionarCliente(cliente)` - Adiciona novo cliente
- `atualizarCliente(cliente)` - Atualiza cliente existente
- `excluirCliente(id)` - Remove cliente
- `salvarClientes(array)` - Salva array completo

#### Operações de Pedido
- `carregarPedidos()` - Retorna array de todos os pedidos
- `adicionarPedido(pedido)` - Adiciona novo pedido
- `excluirPedido(id)` - Remove pedido
- `salvarPedidos(array)` - Salva array completo

## 🎨 Sistema de Design

### Cores
- **Primária**: #007AFF (Azul - Produtos)
- **Sucesso**: #27AE60 (Verde - Clientes)
- **Aviso**: #F57C00 (Laranja - Pedidos)
- **Perigo**: #FF3B30 (Vermelho - Exclusão)
- **Fundo**: #F5F5F5 (Cinza claro)
- **Texto**: #333 (Cinza escuro)

### Componentes Visuais
- **Cards**: Sombra leve, borda arredondada 12px
- **Botões**: Altura 44px+, padding simétrico
- **Input**: Borda 1px, border-color #D0D0D0, padding 12px
- **Header**: Padding 20px, cor específica por seção

## 🔌 Hooks Customizados Utilizados

### `useFocusEffect` (Expo Router)
Recarrega dados quando a tela ganha foco:
```typescript
useFocusEffect(
  useCallback(() => {
    carregarDados();
  }, [])
);
```

## 📊 Fluxo de Navegação

```
Tab Navigator
├── Início (index.tsx)
│   └── Links para outros módulos
├── Produtos (produtos.tsx)
│   ├── → CadastroProduto.tsx (nova)
│   └── → CadastroProduto.tsx (edição)
├── Clientes (clientes.tsx)
│   ├── → CadastroCliente.tsx (nova)
│   └── → CadastroCliente.tsx (edição)
└── Pedidos (pedidos.tsx)
    └── → CadastroPedido.tsx
```

## 🔒 Validações

### Produto
- ✓ Nome obrigatório (não vazio)
- ✓ Preço obrigatório (número positivo)
- ✓ Quantidade obrigatória (número inteiro >= 0)

### Cliente
- ✓ Nome obrigatório (não vazio)
- ✓ E-mail obrigatório e validado

### Pedido
- ✓ Cliente selecionado
- ✓ Produto selecionado
- ✓ Quantidade válida
- ✓ Quantidade <= estoque disponível
- ✓ Preço unitário capturado no momento

## 💾 Estratégia de Armazenamento

### AsyncStorage
- **Persistência**: Local do dispositivo
- **Formato**: JSON (serializado)
- **Limite**: Típicamente 5-10MB por app
- **Chaves**:
  - `@cadastro_app:produtos`
  - `@cadastro_app:clientes`
  - `@cadastro_app:pedidos`

### Estrutura de Dados
```json
{
  "@cadastro_app:produtos": "[{...}, {...}]",
  "@cadastro_app:clientes": "[{...}, {...}]",
  "@cadastro_app:pedidos": "[{...}, {...}]"
}
```

## 🚨 Tratamento de Erros

Todos os serviços incluem try/catch:
```typescript
try {
  // operação
} catch (error) {
  console.error('Erro ao...:', error);
  throw error; // ou retornar valor padrão
}
```

## 🔄 Ciclo de Vida das Telas

### Telas de Listagem (produtos.tsx, clientes.tsx, pedidos.tsx)
1. Montagem → Carregar dados com useFocusEffect
2. Renderização → Exibir FlatList
3. Atualização → Pull-to-refresh dispara carregarDados()
4. Foco → useFocusEffect carrega dados novamente

### Telas de Formulário (CadastroProduto.tsx, etc.)
1. Montagem → Verificar se há ID para edição
2. Se edição → Carregar dados do item
3. Preenchimento → Atualizar estado local
4. Envio → Validar → Salvar → Voltar

## 📈 Otimizações Implementadas

- ✓ `useCallback` para prevenir re-renders desnecessários
- ✓ `FlatList` para renderização eficiente de listas
- ✓ Carregamento de dados apenas quando necessário (useFocusEffect)
- ✓ Deduplicação de código com funções auxiliares
- ✓ Tipagem completa com TypeScript

## 🔮 Possíveis Expansões Futuras

1. **Sincronização com Backend**
   - Integração com API REST
   - Sincronização em nuvem

2. **Autenticação**
   - Login de usuários
   - Permissões por papel

3. **Relatórios**
   - Gráficos de vendas
   - Exportação em PDF/Excel

4. **Notificações**
   - Alertas de estoque baixo
   - Lembretes de pedidos

5. **Busca Avançada**
   - Filtros por data
   - Ordenação customizável
   - Busca full-text

6. **Imagens**
   - Upload de fotos de produtos
   - Avatares de clientes

## 📋 Checklist de Desenvolvimento

- [x] Estrutura base com Expo Router
- [x] Definição de tipos TypeScript
- [x] Serviço de storage
- [x] Tela de Dashboard
- [x] Cadastro de Produtos (CRUD)
- [x] Cadastro de Clientes (CRUD)
- [x] Cadastro de Pedidos com validação
- [x] Listagem com edição e exclusão
- [x] Design responsivo
- [x] Documentação

## 🧪 Testando a Aplicação

### Cenário 1: Criar Produto
1. Abra a aba Produtos
2. Clique em "Novo"
3. Preencha: Nome="Notebook", Preço="3500.00", Quantidade="5"
4. Clique em "Cadastrar Produto"

### Cenário 2: Criar Cliente
1. Abra a aba Clientes
2. Clique em "Novo"
3. Preencha: Nome="João Silva", Email="joao@example.com"
4. Clique em "Cadastrar Cliente"

### Cenário 3: Criar Pedido
1. Abra a aba Pedidos
2. Clique em "Novo"
3. Selecione o cliente criado
4. Selecione o produto criado
5. Digite quantidade="2"
6. Clique em "Confirmar Pedido"

---

**Desenvolvido com React Native e Expo**  
**Versão**: 1.0.0
