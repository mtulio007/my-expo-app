import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ScrollView, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { carregarProdutos, excluirProduto } from '../services/storage';
import { Produto } from '../types';

export default function ProdutosScreen() {
  const router = useRouter();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const carregarDados = async () => {
    setCarregando(true);
    const dados = await carregarProdutos();
    setProdutos(dados);
    setCarregando(false);
  };

  const handleExcluir = (id: string, nome: string) => {
    Alert.alert(
      'Confirmar exclusão',
      `Tem certeza que deseja excluir o produto "${nome}"?`,
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Excluir',
          onPress: async () => {
            await excluirProduto(id);
            await carregarDados();
            Alert.alert('Sucesso', 'Produto excluído com sucesso!');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const renderProduto = ({ item }: { item: Produto }) => (
    <View style={styles.produtoCard}>
      <View style={styles.produtoInfo}>
        <Text style={styles.produtoNome}>{item.nome}</Text>
        {item.descricao && <Text style={styles.produtoDescricao}>{item.descricao}</Text>}
        <View style={styles.produtoDetails}>
          <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
          <Text style={styles.quantidade}>{item.quantidade} un.</Text>
        </View>
      </View>
      <View style={styles.acoes}>
        <TouchableOpacity 
          style={styles.botaoEditar}
          onPress={() => router.push({ pathname: '/CadastroProduto', params: { id: item.id } })}
        >
          <Ionicons name="pencil" size={18} color="#007AFF" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.botaoExcluir}
          onPress={() => handleExcluir(item.id, item.nome)}
        >
          <Ionicons name="trash" size={18} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Produtos</Text>
        <TouchableOpacity 
          style={styles.botaoCadastrar}
          onPress={() => router.push('/CadastroProduto')}
        >
          <Ionicons name="add-circle" size={24} color="#007AFF" />
          <Text style={styles.textoCadastrar}>Novo</Text>
        </TouchableOpacity>
      </View>

      {produtos.length === 0 && !carregando && (
        <View style={styles.vazio}>
          <Ionicons name="cube-outline" size={60} color="#ccc" />
          <Text style={styles.textoVazio}>Nenhum produto cadastrado</Text>
          <Text style={styles.textoSubVazio}>Toque em "Novo" para adicionar um produto</Text>
        </View>
      )}

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderProduto}
        contentContainerStyle={styles.lista}
        refreshing={carregando}
        onRefresh={carregarDados}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#007AFF',
    paddingTop: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  botaoCadastrar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 5,
  },
  textoCadastrar: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },
  lista: {
    padding: 15,
  },
  produtoCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  produtoInfo: {
    flex: 1,
  },
  produtoNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  produtoDescricao: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  produtoDetails: {
    flexDirection: 'row',
    gap: 15,
  },
  preco: {
    fontSize: 14,
    fontWeight: '600',
    color: '#27AE60',
  },
  quantidade: {
    fontSize: 12,
    color: '#666',
  },
  acoes: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 10,
  },
  botaoEditar: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#E3F2FD',
  },
  botaoExcluir: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FFEBEE',
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  textoVazio: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 15,
  },
  textoSubVazio: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 8,
    textAlign: 'center',
  },
});
