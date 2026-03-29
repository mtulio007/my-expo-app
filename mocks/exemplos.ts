import { Produto, Cliente, Pedido } from '../types';

/**
 * Dados de exemplo para testar a aplicação
 * Copie e use no browser console ou no React Native debugger
 */

export const produtosExemplo: Produto[] = [
  {
    id: 'prod-001',
    nome: 'Notebook Dell Inspiron',
    descricao: 'Notebook com processador Intel i5, 8GB RAM, 256GB SSD',
    preco: 3500.00,
    quantidade: 5,
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'prod-002',
    nome: 'Mouse Logitech MX Master',
    descricao: 'Mouse sem fio com precisão avançada',
    preco: 299.90,
    quantidade: 25,
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'prod-003',
    nome: 'Teclado Mecânico RGB',
    descricao: 'Teclado mecânico com iluminação RGB customizável',
    preco: 450.00,
    quantidade: 12,
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'prod-004',
    nome: 'Monitor 4K 27"',
    descricao: 'Monitor UltraHD com suporte HDR',
    preco: 1899.90,
    quantidade: 8,
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'prod-005',
    nome: 'Webcam Logitech C920',
    descricao: 'Webcam Full HD com microfone integrado',
    preco: 199.90,
    quantidade: 15,
    dataCadastro: new Date().toISOString(),
  },
];

export const clientesExemplo: Cliente[] = [
  {
    id: 'cli-001',
    nome: 'João Silva Santos',
    email: 'joao.silva@email.com',
    telefone: '(11) 98765-4321',
    endereco: 'Rua das Flores, 123 - São Paulo, SP',
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'cli-002',
    nome: 'Maria Oliveira Costa',
    email: 'maria.oliveira@email.com',
    telefone: '(21) 99999-8888',
    endereco: 'Av. Paulista, 1000 - São Paulo, SP',
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'cli-003',
    nome: 'Carlos Eduardo Pereira',
    email: 'carlos.pereira@email.com',
    telefone: '(31) 98888-7777',
    endereco: 'Rua Afonso Cláudio, 500 - Belo Horizonte, MG',
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 'cli-004',
    nome: 'Ana Paula Ferreira',
    email: 'ana.paula@email.com',
    telefone: '(85) 97777-6666',
    endereco: 'Rua Teresina, 200 - Fortaleza, CE',
    dataCadastro: new Date().toISOString(),
  },
];

export const pedidosExemplo: Pedido[] = [
  {
    id: 'ped-001',
    clienteId: 'cli-001',
    clienteNome: 'João Silva Santos',
    produtoId: 'prod-001',
    produtoNome: 'Notebook Dell Inspiron',
    quantidade: 1,
    precoUnitario: 3500.00,
    total: 3500.00,
    dataPedido: new Date(2026, 1, 1).toISOString(),
  },
  {
    id: 'ped-002',
    clienteId: 'cli-002',
    clienteNome: 'Maria Oliveira Costa',
    produtoId: 'prod-002',
    produtoNome: 'Mouse Logitech MX Master',
    quantidade: 2,
    precoUnitario: 299.90,
    total: 599.80,
    dataPedido: new Date(2026, 1, 1).toISOString(),
  },
  {
    id: 'ped-003',
    clienteId: 'cli-001',
    clienteNome: 'João Silva Santos',
    produtoId: 'prod-003',
    produtoNome: 'Teclado Mecânico RGB',
    quantidade: 1,
    precoUnitario: 450.00,
    total: 450.00,
    dataPedido: new Date(2026, 1, 2).toISOString(),
  },
];

/**
 * Como usar esses dados de exemplo:
 * 
 * 1. Se você quer popular o AsyncStorage com dados de teste:
 *    
 *    import { salvarProdutos, salvarClientes, salvarPedidos } from '../services/storage';
 *    import { produtosExemplo, clientesExemplo, pedidosExemplo } from '../mocks/exemplos';
 *    
 *    // Em um componente ou função:
 *    await salvarProdutos(produtosExemplo);
 *    await salvarClientes(clientesExemplo);
 *    await salvarPedidos(pedidosExemplo);
 *    
 * 2. Para testar manualmente sem dados de exemplo:
 *    - Abra a aba Produtos
 *    - Crie seus próprios produtos
 *    - Abra a aba Clientes
 *    - Crie seus próprios clientes
 *    - Abra a aba Pedidos
 *    - Crie um novo pedido
 */

export const carregarDadosExemplo = async () => {
  try {
    const { salvarProdutos, salvarClientes, salvarPedidos } = await import('../services/storage');
    
    await salvarProdutos(produtosExemplo);
    await salvarClientes(clientesExemplo);
    await salvarPedidos(pedidosExemplo);
    
    console.log('✅ Dados de exemplo carregados com sucesso!');
    return true;
  } catch (error) {
    console.error('❌ Erro ao carregar dados de exemplo:', error);
    return false;
  }
};

/**
 * Estatísticas dos dados de exemplo
 */
export const estatisticasExemplo = {
  totalProdutos: produtosExemplo.length,
  totalClientes: clientesExemplo.length,
  totalPedidos: pedidosExemplo.length,
  valorTotalPedidos: pedidosExemplo.reduce((sum, p) => sum + p.total, 0),
  quantidadeTotalEmEstoque: produtosExemplo.reduce((sum, p) => sum + p.quantidade, 0),
  produtoMaisCaro: produtosExemplo.reduce((prev, current) => 
    prev.preco > current.preco ? prev : current
  ),
  produtoMaisBarato: produtosExemplo.reduce((prev, current) => 
    prev.preco < current.preco ? prev : current
  ),
};
