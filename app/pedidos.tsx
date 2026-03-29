import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { carregarPedidos, excluirPedido } from '../services/storage';
import { Pedido } from '../types';

export default function PedidosScreen() {
  const router = useRouter();
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const carregarDados = async () => {
    setCarregando(true);
    const dados = await carregarPedidos();
    setPedidos(dados.sort((a, b) => new Date(b.dataPedido).getTime() - new Date(a.dataPedido).getTime()));
    setCarregando(false);
  };

  const handleExcluir = (id: string) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir este pedido?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Excluir',
          onPress: async () => {
            await excluirPedido(id);
            await carregarDados();
            Alert.alert('Sucesso', 'Pedido excluído com sucesso!');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const formatarData = (dataISO: string) => {
    const data = new Date(dataISO);
    return data.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderPedido = ({ item }: { item: Pedido }) => (
    <View style={styles.pedidoCard}>
      <View style={styles.pedidoHeader}>
        <View style={styles.clienteInfo}>
          <Text style={styles.clienteNome}>{item.clienteNome}</Text>
          <Text style={styles.dataInfo}>{formatarData(item.dataPedido)}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: '#FFF3E0' }]}>
          <Text style={{ color: '#F57C00', fontWeight: '600', fontSize: 12 }}>
            Pedido #{item.id.substring(0, 8)}
          </Text>
        </View>
      </View>

      <View style={styles.produtoInfo}>
        <View style={styles.produtoRow}>
          <Text style={styles.produtoNome}>{item.produtoNome}</Text>
          <Text style={styles.quantidade}>×{item.quantidade}</Text>
        </View>
      </View>

      <View style={styles.pedidoFooter}>
        <View>
          <Text style={styles.labelPreco}>Preço unitário:</Text>
          <Text style={styles.precoUnitario}>R$ {item.precoUnitario.toFixed(2)}</Text>
        </View>
        <View>
          <Text style={styles.labelTotal}>Total:</Text>
          <Text style={styles.total}>R$ {item.total.toFixed(2)}</Text>
        </View>
        <TouchableOpacity 
          style={styles.botaoExcluir}
          onPress={() => handleExcluir(item.id)}
        >
          <Ionicons name="trash" size={18} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pedidos</Text>
        <TouchableOpacity 
          style={styles.botaoCadastrar}
          onPress={() => router.push('/CadastroPedido')}
        >
          <Ionicons name="add-circle" size={24} color="#F57C00" />
          <Text style={styles.textoCadastrar}>Novo</Text>
        </TouchableOpacity>
      </View>

      {pedidos.length === 0 && !carregando && (
        <View style={styles.vazio}>
          <Ionicons name="receipt-outline" size={60} color="#ccc" />
          <Text style={styles.textoVazio}>Nenhum pedido cadastrado</Text>
          <Text style={styles.textoSubVazio}>Toque em "Novo" para criar um pedido</Text>
        </View>
      )}

      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        renderItem={renderPedido}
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
    backgroundColor: '#F57C00',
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
    color: '#F57C00',
    fontWeight: '600',
    fontSize: 14,
  },
  lista: {
    padding: 15,
  },
  pedidoCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pedidoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  clienteInfo: {
    flex: 1,
  },
  clienteNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  dataInfo: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  produtoInfo: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  produtoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  produtoNome: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  quantidade: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginLeft: 10,
  },
  pedidoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelPreco: {
    fontSize: 11,
    color: '#999',
  },
  precoUnitario: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
    marginTop: 2,
  },
  labelTotal: {
    fontSize: 11,
    color: '#999',
  },
  total: {
    fontSize: 16,
    fontWeight: '700',
    color: '#27AE60',
    marginTop: 2,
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
