import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { Cliente } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { adicionarCliente, carregarClientes, atualizarCliente } from '../services/storage';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function CadastroClienteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [clienteId, setClienteId] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      carregarClienteParaEditar(id);
    }
  }, [id]);

  const carregarClienteParaEditar = async (id: string) => {
    setCarregando(true);
    const clientes = await carregarClientes();
    const cliente = clientes.find(c => c.id === id);
    if (cliente) {
      setClienteId(cliente.id);
      setNome(cliente.nome);
      setEmail(cliente.email);
      setTelefone(cliente.telefone);
      setEndereco(cliente.endereco);
    }
    setCarregando(false);
  };

  const handleSalvar = async () => {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Erro', 'Preencha nome e e-mail!');
      return;
    }

    setCarregando(true);
    try {
      if (clienteId) {
        // Atualizar
        const clienteAtualizado: Cliente = {
          id: clienteId,
          nome,
          email,
          telefone,
          endereco,
          dataCadastro: new Date().toISOString(),
        };
        await atualizarCliente(clienteAtualizado);
        Alert.alert('Sucesso', 'Cliente atualizado com sucesso!');
      } else {
        // Criar novo
        const novoCliente: Cliente = {
          id: uuidv4(),
          nome,
          email,
          telefone,
          endereco,
          dataCadastro: new Date().toISOString(),
        };
        await adicionarCliente(novoCliente);
        Alert.alert('Sucesso', 'Cliente cadastrado com sucesso!');
      }

      setNome('');
      setEmail('');
      setTelefone('');
      setEndereco('');
      setClienteId(null);
      router.back();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao salvar o cliente. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  if (carregando && clienteId) {
    return (
      <View style={styles.containerCarregando}>
        <ActivityIndicator size="large" color="#388E3C" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#388E3C" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{clienteId ? 'Editar Cliente' : 'Cadastro de Cliente'}</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Nome *</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome completo"
            placeholderTextColor="#ccc"
            value={nome}
            onChangeText={setNome}
            editable={!carregando}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>E-mail *</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o e-mail"
            placeholderTextColor="#ccc"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            editable={!carregando}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            placeholder="(XX) XXXXX-XXXX"
            placeholderTextColor="#ccc"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
            editable={!carregando}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Endereço</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Digite o endereço completo"
            placeholderTextColor="#ccc"
            value={endereco}
            onChangeText={setEndereco}
            multiline
            numberOfLines={3}
            editable={!carregando}
          />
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
              <Text style={styles.textoBotao}>{clienteId ? 'Atualizar' : 'Cadastrar'} Cliente</Text>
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
    minHeight: 80,
  },
  botaoSalvar: {
    flexDirection: 'row',
    backgroundColor: '#388E3C',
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
