// Utilitários e constantes para formatação e validação

export const formatarMoeda = (valor: number): string => {
  return `R$ ${valor.toFixed(2).replace('.', ',')}`;
};

export const formatarData = (dataISO: string): string => {
  const data = new Date(dataISO);
  return data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const formatarDataHora = (dataISO: string): string => {
  const data = new Date(dataISO);
  return data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const validarEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validarTelefone = (telefone: string): boolean => {
  const regex = /^[\d\s()+-]*$/;
  return regex.test(telefone) && telefone.length >= 10;
};

export const truncarTexto = (texto: string, limite: number): string => {
  if (texto.length <= limite) return texto;
  return texto.substring(0, limite) + '...';
};

// Cores
export const CORES = {
  primary: '#007AFF',
  success: '#27AE60',
  warning: '#F57C00',
  danger: '#FF3B30',
  light: '#F5F5F5',
  dark: '#333',
  gray: '#666',
  border: '#D0D0D0',
  produtos: '#1976D2',
  clientes: '#388E3C',
  pedidos: '#F57C00',
};

// IDs de armazenamento
export const STORAGE_KEYS = {
  PRODUTOS: '@cadastro_app:produtos',
  CLIENTES: '@cadastro_app:clientes',
  PEDIDOS: '@cadastro_app:pedidos',
};
