import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { carregarProdutos, carregarClientes, carregarPedidos } from '../services/storage';

/* @ts-check */

interface Stats {
  produtos: number;
  clientes: number;
  pedidos: number;
}

export default function HomeScreen() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats>({
    produtos: 0,
    clientes: 0,
    pedidos: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const produtos = await carregarProdutos();
    const clientes = await carregarClientes();
    const pedidos = await carregarPedidos();
    setStats({
      produtos: produtos.length,
      clientes: clientes.length,
      pedidos: pedidos.length,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📦 Cadastro App</Text>
        <Text style={styles.subtitle}>Gerencie seus produtos, clientes e pedidos</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}>
          <Ionicons name="cube" size={40} color="#1976D2" />
          <Text style={styles.statNumber}>{stats.produtos}</Text>
          <Text style={styles.statLabel}>Produtos</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#E8F5E9' }]}>
          <Ionicons name="people" size={40} color="#388E3C" />
          <Text style={styles.statNumber}>{stats.clientes}</Text>
          <Text style={styles.statLabel}>Clientes</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: '#FFF3E0' }]}>
          <Ionicons name="cart" size={40} color="#F57C00" />
          <Text style={styles.statNumber}>{stats.pedidos}</Text>
          <Text style={styles.statLabel}>Pedidos</Text>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/produtos')}
        >
          <View style={[styles.menuIcon, { backgroundColor: '#E3F2FD' }]}>
            <Ionicons name="add-circle" size={24} color="#1976D2" />
          </View>
          <View style={styles.menuText}>
            <Text style={styles.menuTitle}>Cadastrar Produto</Text>
            <Text style={styles.menuDescription}>Adicione novos produtos ao estoque</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/clientes')}
        >
          <View style={[styles.menuIcon, { backgroundColor: '#E8F5E9' }]}>
            <Ionicons name="person-add" size={24} color="#388E3C" />
          </View>
          <View style={styles.menuText}>
            <Text style={styles.menuTitle}>Cadastrar Cliente</Text>
            <Text style={styles.menuDescription}>Registre novos clientes</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => router.push('/pedidos')}
        >
          <View style={[styles.menuIcon, { backgroundColor: '#FFF3E0' }]}>
            <Ionicons name="receipt" size={24} color="#F57C00" />
          </View>
          <View style={styles.menuText}>
            <Text style={styles.menuTitle}>Novo Pedido</Text>
            <Text style={styles.menuDescription}>Crie um novo pedido de venda</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#C7C7CC" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#E3F2FD',
    textAlign: 'center',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    marginTop: -20,
  },
  statCard: {
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    width: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  menuContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    flex: 1,
    marginLeft: 15,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  menuDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
