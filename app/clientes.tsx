import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { carregarClientes, excluirCliente } from '../services/storage';
import { Cliente } from '../types';

export default function ClientesScreen() {
  const router = useRouter();
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const carregarDados = async () => {
    setCarregando(true);
    const dados = await carregarClientes();
    setClientes(dados);
    setCarregando(false);
  };

  const handleExcluir = (id: string, nome: string) => {
    Alert.alert(
      'Confirmar exclusão',
      `Tem certeza que deseja excluir o cliente "${nome}"?`,
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Excluir',
          onPress: async () => {
            await excluirCliente(id);
            await carregarDados();
            Alert.alert('Sucesso', 'Cliente excluído com sucesso!');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const renderCliente = ({ item }: { item: Cliente }) => (
    <View style={styles.clienteCard}>
      <View style={styles.clienteInfo}>
        <Text style={styles.clienteNome}>{item.nome}</Text>
        <View style={styles.detalhes}>
          <View style={styles.detalhe}>
            <Ionicons name="mail" size={14} color="#666" />
            <Text style={styles.textoDetalhe}>{item.email}</Text>
          </View>
          {item.telefone && (
            <View style={styles.detalhe}>
              <Ionicons name="call" size={14} color="#666" />
              <Text style={styles.textoDetalhe}>{item.telefone}</Text>
            </View>
          )}
          {item.endereco && (
            <View style={styles.detalhe}>
              <Ionicons name="location" size={14} color="#666" />
              <Text style={styles.textoDetalhe}>{item.endereco}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.acoes}>
        <TouchableOpacity 
          style={styles.botaoEditar}
          onPress={() => router.push({ pathname: '/CadastroCliente', params: { id: item.id } })}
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
        <Text style={styles.title}>Clientes</Text>
        <TouchableOpacity 
          style={styles.botaoCadastrar}
          onPress={() => router.push('/CadastroCliente')}
        >
          <Ionicons name="person-add" size={24} color="#388E3C" />
          <Text style={styles.textoCadastrar}>Novo</Text>
        </TouchableOpacity>
      </View>

      {clientes.length === 0 && !carregando && (
        <View style={styles.vazio}>
          <Ionicons name="people-outline" size={60} color="#ccc" />
          <Text style={styles.textoVazio}>Nenhum cliente cadastrado</Text>
          <Text style={styles.textoSubVazio}>Toque em "Novo" para adicionar um cliente</Text>
        </View>
      )}

      <FlatList
        data={clientes}
        keyExtractor={(item) => item.id}
        renderItem={renderCliente}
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
    backgroundColor: '#388E3C',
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
    color: '#388E3C',
    fontWeight: '600',
    fontSize: 14,
  },
  lista: {
    padding: 15,
  },
  clienteCard: {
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
    alignItems: 'flex-start',
  },
  clienteInfo: {
    flex: 1,
  },
  clienteNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  detalhes: {
    gap: 6,
  },
  detalhe: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  textoDetalhe: {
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
