import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, FlatList, ActivityIndicator, Modal } from 'react-native';
import { Pedido, Produto, Cliente } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { carregarProdutos, carregarClientes, adicionarPedido } from '../services/storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function CadastroPedidoScreen() {
  const router = useRouter();
  const [clienteId, setClienteId] = useState('');
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [modalClientesVisivel, setModalClientesVisivel] = useState(false);
  const [modalProdutosVisivel, setModalProdutosVisivel] = useState(false);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    setCarregando(true);
    const prods = await carregarProdutos();
    const clis = await carregarClientes();
    setProdutos(prods);
    setClientes(clis);
    setCarregando(false);
  };

  const clienteSelecionado = clientes.find(c => c.id === clienteId);
  const produtoSelecionado = produtos.find(p => p.id === produtoId);

  const handleSalvar = async () => {
    if (!clienteId || !produtoId || !quantidade) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios!');
      return;
    }

    const produto = produtos.find(p => p.id === produtoId);
    const cliente = clientes.find(c => c.id === clienteId);
    const qty = parseInt(quantidade);

    if (!produto || !cliente) {
      Alert.alert('Erro', 'Produto ou cliente não encontrado!');
      return;
    }

    if (qty > produto.quantidade) {
      Alert.alert('Erro', `Quantidade indisponível. Estoque: ${produto.quantidade} un.`);
      return;
    }

    setSalvando(true);
    try {
      const pedido: Pedido = {
        id: uuidv4(),
        clienteId: cliente.id,
        clienteNome: cliente.nome,
        produtoId: produto.id,
        produtoNome: produto.nome,
        quantidade: qty,
        precoUnitario: produto.preco,
        total: produto.preco * qty,
        dataPedido: new Date().toISOString(),
      };
      await adicionarPedido(pedido);
      Alert.alert('Sucesso', 'Pedido cadastrado com sucesso!');
      setClienteId('');
      setProdutoId('');
      setQuantidade('');
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar o pedido. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  const renderClienteItem = ({ item }: { item: Cliente }) => (
    <TouchableOpacity
      style={styles.itemModal}
      onPress={() => {
        setClienteId(item.id);
        setModalClientesVisivel(false);
        setBusca('');
      }}
    >
      <Text style={styles.itemNome}>{item.nome}</Text>
      <Text style={styles.itemDetalhe}>{item.email}</Text>
    </TouchableOpacity>
  );

  const renderProdutoItem = ({ item }: { item: Produto }) => (
    <TouchableOpacity
      style={styles.itemModal}
      onPress={() => {
        setProdutoId(item.id);
        setModalProdutosVisivel(false);
        setBusca('');
      }}
    >
      <View style={styles.produtoRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.itemNome}>{item.nome}</Text>
          <Text style={styles.itemDetalhe}>R$ {item.preco.toFixed(2)} • {item.quantidade} un.</Text>
        </View>
        <View style={[
          styles.badge,
          item.quantidade === 0 ? { backgroundColor: '#FFEBEE' } : { backgroundColor: '#E8F5E9' }
        ]}>
          <Text style={[
            styles.badgeText,
            item.quantidade === 0 ? { color: '#FF3B30' } : { color: '#27AE60' }
          ]}>
            {item.quantidade > 0 ? 'Disponível' : 'Fora de estoque'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const clientesFiltrados = clientes.filter(c =>
    c.nome.toLowerCase().includes(busca.toLowerCase()) ||
    c.email.toLowerCase().includes(busca.toLowerCase())
  );

  const produtosFiltrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) && p.quantidade > 0
  );

  if (carregando) {
    return (
      <View style={styles.containerCarregando}>
        <ActivityIndicator size="large" color="#F57C00" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#F57C00" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Pedido</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Cliente *</Text>
          <TouchableOpacity
            style={[styles.seletor, clienteId ? styles.seletorPreenchido : {}]}
            onPress={() => setModalClientesVisivel(true)}
          >
            <Text style={clienteId ? styles.textoSelecionado : styles.textoPlaceholder}>
              {clienteSelecionado ? clienteSelecionado.nome : 'Selecione um cliente'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Produto *</Text>
          <TouchableOpacity
            style={[styles.seletor, produtoId ? styles.seletorPreenchido : {}]}
            onPress={() => setModalProdutosVisivel(true)}
          >
            <Text style={produtoId ? styles.textoSelecionado : styles.textoPlaceholder}>
              {produtoSelecionado ? produtoSelecionado.nome : 'Selecione um produto'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
          {produtoSelecionado && (
            <View style={styles.infoExtra}>
              <Text style={styles.labelInfo}>Preço unitário: <Text style={styles.valorInfo}>R$ {produtoSelecionado.preco.toFixed(2)}</Text></Text>
              <Text style={styles.labelInfo}>Disponível: <Text style={styles.valorInfo}>{produtoSelecionado.quantidade} un.</Text></Text>
            </View>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Quantidade *</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor="#ccc"
            value={quantidade}
            onChangeText={setQuantidade}
            keyboardType="number-pad"
            editable={!salvando}
          />
        </View>

        {produtoSelecionado && quantidade && (
          <View style={styles.resumo}>
            <View style={styles.linhaResumo}>
              <Text style={styles.labelResumo}>Subtotal:</Text>
              <Text style={styles.valorResumo}>R$ {(parseFloat(quantidade) * produtoSelecionado.preco).toFixed(2)}</Text>
            </View>
          </View>
        )}

        <TouchableOpacity
          style={[styles.botaoSalvar, salvando && styles.botaoDesabilitado]}
          onPress={handleSalvar}
          disabled={salvando}
        >
          {salvando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
              <Text style={styles.textoBotao}>Confirmar Pedido</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalClientesVisivel}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Selecionar Cliente</Text>
            <TouchableOpacity onPress={() => { setModalClientesVisivel(false); setBusca(''); }}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
          </View>
          
          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar cliente..."
            placeholderTextColor="#ccc"
            value={busca}
            onChangeText={setBusca}
          />

          {clientesFiltrados.length === 0 ? (
            <View style={styles.vazio}>
              <Text style={styles.textoVazio}>Nenhum cliente encontrado</Text>
            </View>
          ) : (
            <FlatList
              data={clientesFiltrados}
              keyExtractor={(item) => item.id}
              renderItem={renderClienteItem}
            />
          )}
        </View>
      </Modal>

      <Modal
        visible={modalProdutosVisivel}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Selecionar Produto</Text>
            <TouchableOpacity onPress={() => { setModalProdutosVisivel(false); setBusca(''); }}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar produto..."
            placeholderTextColor="#ccc"
            value={busca}
            onChangeText={setBusca}
          />

          {produtosFiltrados.length === 0 ? (
            <View style={styles.vazio}>
              <Text style={styles.textoVazio}>Nenhum produto disponível</Text>
            </View>
          ) : (
            <FlatList
              data={produtosFiltrados}
              keyExtractor={(item) => item.id}
              renderItem={renderProdutoItem}
            />
          )}
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  containerCarregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  form: {
    padding: 20,
  },
  fieldGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  seletor: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  seletorPreenchido: {
    borderColor: '#F57C00',
    backgroundColor: '#FFF3E0',
  },
  textoPlaceholder: {
    fontSize: 14,
    color: '#999',
  },
  textoSelecionado: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#333',
  },
  infoExtra: {
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#E8F5E9',
    borderRadius: 6,
  },
  labelInfo: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  valorInfo: {
    fontWeight: '600',
    color: '#27AE60',
  },
  resumo: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  linhaResumo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelResumo: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  valorResumo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F57C00',
  },
  botaoSalvar: {
    flexDirection: 'row',
    backgroundColor: '#F57C00',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 60,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  inputBusca: {
    marginHorizontal: 15,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  itemModal: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  itemNome: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  itemDetalhe: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  produtoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoVazio: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
  },
});
