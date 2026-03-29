# ✅ Lista de Testes - App de Cadastro

Use este guia para testar todas as funcionalidades do app.

## 🧪 Testes Básicos

### ✓ Teste 1: Acessar a Aplicação
- [ ] Abrir http://localhost:8081
- [ ] Verificar se a tela inicial carrega
- [ ] Verificar se as 4 abas estão visíveis (Início, Produtos, Clientes, Pedidos)

### ✓ Teste 2: Cadastrar Produto
- [ ] Clicar em "Produtos"
- [ ] Clicar em "Novo"
- [ ] Preencher todos os campos:
  - Nome: "Notebook Dell"
  - Descrição: "Notebook 15 polegadas"
  - Preço: "3500.00"
  - Quantidade: "5"
- [ ] Clicar em "Cadastrar Produto"
- [ ] Verificar se aparece na listagem

### ✓ Teste 3: Editar Produto
- [ ] Na listagem de produtos, clicar no ícone de lápis
- [ ] Alterar o nome para "Notebook Dell XPS"
- [ ] Clicar em "Atualizar Produto"
- [ ] Verificar se o nome foi atualizado

### ✓ Teste 4: Excluir Produto
- [ ] Na listagem de produtos, clicar no ícone de lixeira
- [ ] Confirmar exclusão
- [ ] Verificar se o produto foi removido

### ✓ Teste 5: Cadastrar Cliente
- [ ] Clicar em "Clientes"
- [ ] Clicar em "Novo"
- [ ] Preencher os campos:
  - Nome: "João Silva"
  - Email: "joao@email.com"
  - Telefone: "(11) 98765-4321"
  - Endereço: "Rua das Flores, 123"
- [ ] Clicar em "Cadastrar Cliente"
- [ ] Verificar se aparece na listagem

### ✓ Teste 6: Editar Cliente
- [ ] Na listagem de clientes, clicar no ícone de lápis
- [ ] Alterar o telefone para "(11) 99999-9999"
- [ ] Clicar em "Atualizar Cliente"
- [ ] Verificar se foi atualizado

### ✓ Teste 7: Excluir Cliente
- [ ] Na listagem de clientes, clicar no ícone de lixeira
- [ ] Confirmar exclusão
- [ ] Verificar se foi removido

### ✓ Teste 8: Criar Pedido
**Pré-requisitos:** Ter pelo menos 1 produto e 1 cliente cadastrados

- [ ] Clicar em "Pedidos"
- [ ] Clicar em "Novo Pedido"
- [ ] Clicar em "Selecione um cliente"
- [ ] Escolher o cliente "João Silva"
- [ ] Clicar em "Selecione um produto"
- [ ] Escolher "Notebook Dell"
- [ ] Preencher quantidade: "2"
- [ ] Verificar se o total foi calculado (3500 × 2 = 7000)
- [ ] Clicar em "Confirmar Pedido"
- [ ] Verificar se aparece na listagem de pedidos

### ✓ Teste 9: Validação de Quantidade
- [ ] Tentar criar um pedido com mais quantidade que existe no estoque
- [ ] Verificar se aparece mensagem de erro
- [ ] Tentar com quantidade menor que o estoque
- [ ] Verificar se o pedido é criado com sucesso

### ✓ Teste 10: Validar Campos Obrigatórios
**Produtos:**
- [ ] Tentar cadastrar sem nome → deve mostrar erro
- [ ] Tentar cadastrar sem preço → deve mostrar erro
- [ ] Tentar cadastrar sem quantidade → deve mostrar erro

**Clientes:**
- [ ] Tentar cadastrar sem nome → deve mostrar erro
- [ ] Tentar cadastrar sem email → deve mostrar erro

**Pedidos:**
- [ ] Tentar criar sem selecionar cliente → deve mostrar erro
- [ ] Tentar criar sem selecionar produto → deve mostrar erro
- [ ] Tentar criar sem quantidade → deve mostrar erro

## 📊 Testes de Interface

### ✓ Teste 11: Tela Inicial
- [ ] Verificar se as estatísticas aparecem
- [ ] Clicar em "Cadastrar Produto" na tela inicial
- [ ] Verificar se leva para a página de cadastro
- [ ] Voltar e testar "Cadastrar Cliente"
- [ ] Voltar e testar "Novo Pedido"

### ✓ Teste 12: Busca em Pedidos
- [ ] Criar 2-3 pedidos diferentes
- [ ] Na listagem de pedidos, verificar se mostra todos
- [ ] Verificar se mostra data e hora do pedido
- [ ] Verificar se mostra preço unitário e total

### ✓ Teste 13: Responsividade
- [ ] Redimensionar o navegador
- [ ] Verificar se a interface se adapta
- [ ] Testar em tamanhos diferentes (desktop, tablet, móvel)

## 💾 Testes de Persistência

### ✓ Teste 14: Dados Persistem
- [ ] Cadastrar um produto
- [ ] Recarregar a página (F5)
- [ ] Verificar se o produto ainda está lá
- [ ] Fechar o navegador completamente
- [ ] Abrir http://localhost:8081 novamente
- [ ] Verificar se os dados continuam

### ✓ Teste 15: Limpar Dados
- [ ] Abrir DevTools (F12)
- [ ] Ir para "Application" → "Local Storage"
- [ ] Encontrar chaves "@cadastro_app:*"
- [ ] Deletar o localStorage
- [ ] Recarregar a página
- [ ] Verificar se todos os dados foram limpos

## 🔄 Testes de Fluxo

### ✓ Teste 16: Fluxo Completo
1. [ ] Cadastrar 3 produtos diferentes
2. [ ] Cadastrar 2 clientes
3. [ ] Criar 2 pedidos
4. [ ] Editar um produto
5. [ ] Editar um cliente
6. [ ] Ver as estatísticas na tela inicial (devem ter se atualizado)
7. [ ] Excluir um pedido
8. [ ] Verificar se a quantidade de pedidos foi atualizada na tela inicial

## ⚡ Testes de Performance

### ✓ Teste 17: Carregamento
- [ ] Medir tempo de carregamento inicial (deve ser < 5s)
- [ ] Cadastrar 50 produtos
- [ ] Verificar se a listagem ainda é fluída
- [ ] Testar edição com muitos produtos

### ✓ Teste 18: Responsividade
- [ ] Abrir DevTools (F12)
- [ ] Usar a ferramenta de throttling
- [ ] Simular conexão lenta (3G)
- [ ] Verificar se o app ainda funciona

## 🎨 Testes Visuais

### ✓ Teste 19: Cores e Ícones
- [ ] Verificar se os ícones estão corretos:
  - Produtos: 📦 cubo
  - Clientes: 👥 pessoas
  - Pedidos: 🛒 carrinho
- [ ] Verificar se as cores estão legíveis
- [ ] Verificar se não há sobreposição de elementos

### ✓ Teste 20: Mensagens de Sucesso
- [ ] Cadastrar um item
- [ ] Verificar se aparece "Sucesso! ... cadastrado com sucesso!"
- [ ] Editar um item
- [ ] Verificar se aparece "Sucesso! ... atualizado com sucesso!"
- [ ] Excluir um item
- [ ] Verificar se aparece "Sucesso! ... excluído com sucesso!"

## 📋 Checklist Final

Preencha quando terminar os testes:

- [ ] Todos os testes básicos passaram
- [ ] Validações funcionam corretamente
- [ ] Dados persistem após recarregar
- [ ] Interface responsiva em diferentes tamanhos
- [ ] Sem erros no console do navegador
- [ ] Sem travamentos ou lentidão
- [ ] Todas as mensagens aparecem corretamente
- [ ] App pronto para uso

## 🚀 Status

Se todos os testes passarem, o app está **100% funcional** e pronto para usar!

---

**Data do último teste:** ___/___/_____
**Testado por:** ________________
**Resultado:** ✅ APROVADO / ❌ REPROVADO
