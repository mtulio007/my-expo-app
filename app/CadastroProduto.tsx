import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { adicionarProduto, carregarProdutos, atualizarProduto } from '../services/storage';
import { Produto } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function CadastroProdutoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [produtoId, setProdutoId] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      carregarProdutoParaEditar(id);
    }
  }, [id]);

  const carregarProdutoParaEditar = async (id: string) => {
    setCarregando(true);
    const produtos = await carregarProdutos();
    const produto = produtos.find(p => p.id === id);
    if (produto) {
      setProdutoId(produto.id);
      setNome(produto.nome);
      setDescricao(produto.descricao);
      setPreco(produto.preco.toString());
      setQuantidade(produto.quantidade.toString());
    }
    setCarregando(false);
  };

  const handleSalvar = async () => {
    if (!nome.trim() || !preco.trim() || !quantidade.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios!');
      return;
    }

    setCarregando(true);
    try {
      if (produtoId) {
        // Atualizar
        const produtoAtualizado: Produto = {
          id: produtoId,
          nome,
          descricao,
          preco: parseFloat(preco),
          quantidade: parseInt(quantidade),
          dataCadastro: new Date().toISOString(),
        };
        await atualizarProduto(produtoAtualizado);
        Alert.alert('Sucesso', 'Produto atualizado com sucesso!');
      } else {
        // Criar novo
        const novoProduto: Produto = {
          id: uuidv4(),
          nome,
          descricao,
          preco: parseFloat(preco),
          quantidade: parseInt(quantidade),
          dataCadastro: new Date().toISOString(),
        };
        await adicionarProduto(novoProduto);
        Alert.alert('Sucesso', 'Produto cadastrado com sucesso!');
      }
      
      setNome('');
      setDescricao('');
      setPreco('');
      setQuantidade('');
      setProdutoId(null);
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar o produto. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  if (carregando && produtoId) {
    return (
      <View style={styles.containerCarregando}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{produtoId ? 'Editar Produto' : 'Cadastro de Produto'}</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Nome *</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome do produto"
            placeholderTextColor="#ccc"
            value={nome}
            onChangeText={setNome}
            editable={!carregando}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Digite a descrição (opcional)"
            placeholderTextColor="#ccc"
            value={descricao}
            onChangeText={setDescricao}
            multiline
            numberOfLines={4}
            editable={!carregando}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.fieldGroup, { flex: 1, marginRight: 10 }]}>
            <Text style={styles.label}>Preço (R$) *</Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              placeholderTextColor="#ccc"
              value={preco}
              onChangeText={setPreco}
              keyboardType="decimal-pad"
              editable={!carregando}
            />
          </View>

          <View style={[styles.fieldGroup, { flex: 1 }]}>
            <Text style={styles.label}>Quantidade *</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#ccc"
              value={quantidade}
              onChangeText={setQuantidade}
              keyboardType="number-pad"
              editable={!carregando}
            />
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.botaoSalvar, carregando && styles.botaoDesabilitado]}
          onPress={handleSalvar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="checkmark-circle" size={20} color="#fff" />
              <Text style={styles.textoBotao}>{produtoId ? 'Atualizar' : 'Cadastrar'} Produto</Text>
            </>
          )}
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
  containerCarregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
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
  textArea: {
    paddingTop: 10,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  row: {
    flexDirection: 'row',
  },
  botaoSalvar: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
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
});
