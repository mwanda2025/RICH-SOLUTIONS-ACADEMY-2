# Rich Solutions Academy - Versão Local

Este é o projeto da Rich Solutions Academy adaptado para rodar localmente sem dependências do Firebase.

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Passos para Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Rodar em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Abrir no navegador:**
   ```
   http://localhost:3000
   ```

### Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento na porta 3000
- `npm run dev:turbo` - Servidor com Turbopack (mais rápido)
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção na porta 3000
- `npm run lint` - Verificar código
- `npm run clean` - Limpar cache e reinstalar dependências

## 🔧 Configurações Locais

### O que foi Adaptado

1. **Firebase Auth** → Mock local para desenvolvimento
2. **Firebase Hosting** → Removido (não necessário para local)
3. **Variáveis de Ambiente** → Configurações mockadas

### Autenticação Local

- O sistema de login funciona com dados mockados
- Usuário padrão: `dev@example.com`
- Não requer configuração real do Firebase

## 📁 Estrutura do Projeto

```
src/
├── app/                 # Páginas Next.js 13+
├── components/          # Componentes React
├── lib/                 # Utilitários e configurações
│   ├── firebase.ts     # Mock do Firebase
│   ├── data.ts         # Dados estáticos
│   └── config.ts       # Configurações locais
└── hooks/              # Hooks personalizados
```

## 🌐 Páginas Disponíveis

- `/` - Página inicial
- `/courses` - Cursos disponíveis
- `/pricing` - Planos e preços
- `/about` - Sobre nós
- `/contact` - Contato
- `/login` - Login (modo desenvolvimento)
- `/dashboard` - Dashboard do usuário
- `/level-test` - Teste de nível

## 🔄 Quando Usar Firebase

### **Necessário Firebase:**
- Autenticação real de usuários
- Banco de dados em tempo real
- Armazenamento de arquivos
- Deploy em produção

### **Não Necessário Firebase:**
- Desenvolvimento local
- Testes de interface
- Demonstração do projeto
- Dados estáticos

## 🛠️ Solução de Problemas

### Erro de Porta em Uso
```bash
# Mudar porta
npm run dev -- -p 3001
```

### Erro de Dependências
```bash
npm run clean
```

### Erro de Build
```bash
npm run typecheck
npm run lint
```

## 📝 Notas de Desenvolvimento

- Todos os dados estão em `src/lib/data.ts`
- Autenticação é simulada para desenvolvimento
- Interface mantém todas as funcionalidades visuais
- Navegação entre páginas funciona normalmente

## 🚀 Deploy

Para fazer deploy em produção com Firebase:

1. Restaurar configurações originais do Firebase
2. Configurar variáveis de ambiente reais
3. Usar `firebase deploy`

---

**Desenvolvido para Rich Solutions Academy** 🎓
