import AsyncStorage from '@react-native-async-storage/async-storage';
import { Produto, Cliente, Pedido } from '../types';

const PRODUTOS_KEY = '@cadastro_app:produtos';
const CLIENTES_KEY = '@cadastro_app:clientes';
const PEDIDOS_KEY = '@cadastro_app:pedidos';

// ========== PRODUTOS ==========

export const salvarProdutos = async (produtos: Produto[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(PRODUTOS_KEY, JSON.stringify(produtos));
  } catch (error) {
    console.error('Erro ao salvar produtos:', error);
    throw error;
  }
};

export const carregarProdutos = async (): Promise<Produto[]> => {
  try {
    const data = await AsyncStorage.getItem(PRODUTOS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
    return [];
  }
};

export const adicionarProduto = async (produto: Produto): Promise<void> => {
  const produtos = await carregarProdutos();
  produtos.push(produto);
  await salvarProdutos(produtos);
};

export const atualizarProduto = async (produtoAtualizado: Produto): Promise<void> => {
  const produtos = await carregarProdutos();
  const index = produtos.findIndex(p => p.id === produtoAtualizado.id);
  if (index !== -1) {
    produtos[index] = produtoAtualizado;
    await salvarProdutos(produtos);
  }
};

export const excluirProduto = async (id: string): Promise<void> => {
  const produtos = await carregarProdutos();
  const produtosFiltrados = produtos.filter(p => p.id !== id);
  await salvarProdutos(produtosFiltrados);
};

// ========== CLIENTES ==========

export const salvarClientes = async (clientes: Cliente[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(CLIENTES_KEY, JSON.stringify(clientes));
  } catch (error) {
    console.error('Erro ao salvar clientes:', error);
    throw error;
  }
};

export const carregarClientes = async (): Promise<Cliente[]> => {
  try {
    const data = await AsyncStorage.getItem(CLIENTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao carregar clientes:', error);
    return [];
  }
};

export const adicionarCliente = async (cliente: Cliente): Promise<void> => {
  const clientes = await carregarClientes();
  clientes.push(cliente);
  await salvarClientes(clientes);
};

export const atualizarCliente = async (clienteAtualizado: Cliente): Promise<void> => {
  const clientes = await carregarClientes();
  const index = clientes.findIndex(c => c.id === clienteAtualizado.id);
  if (index !== -1) {
    clientes[index] = clienteAtualizado;
    await salvarClientes(clientes);
  }
};

export const excluirCliente = async (id: string): Promise<void> => {
  const clientes = await carregarClientes();
  const clientesFiltrados = clientes.filter(c => c.id !== id);
  await salvarClientes(clientesFiltrados);
};

// ========== PEDIDOS ==========

export const salvarPedidos = async (pedidos: Pedido[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(PEDIDOS_KEY, JSON.stringify(pedidos));
  } catch (error) {
    console.error('Erro ao salvar pedidos:', error);
    throw error;
  }
};

export const carregarPedidos = async (): Promise<Pedido[]> => {
  try {
    const data = await AsyncStorage.getItem(PEDIDOS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao carregar pedidos:', error);
    return [];
  }
};

export const adicionarPedido = async (pedido: Pedido): Promise<void> => {
  const pedidos = await carregarPedidos();
  pedidos.push(pedido);
  await salvarPedidos(pedidos);
};

export const excluirPedido = async (id: string): Promise<void> => {
  const pedidos = await carregarPedidos();
  const pedidosFiltrados = pedidos.filter(p => p.id !== id);
  await salvarPedidos(pedidosFiltrados);
};

// Gerar ID único
export const gerarId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
