# 🪟 Instruções para Windows

## Problema de Execução do PowerShell

Se você encontrar o erro "File cannot be loaded because running scripts is disabled", siga estes passos:

### Solução 1: Executar como Administrador

1. **Abrir PowerShell como Administrador:**
   - Pressione `Windows + X`
   - Selecione "Windows PowerShell (Admin)" ou "Terminal (Admin)"

2. **Executar o comando:**
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **Confirmar digitando "Y"**

### Solução 2: Usar o Prompt de Comando (CMD)

1. **Abrir CMD:**
   - Pressione `Windows + R`
   - Digite `cmd` e pressione Enter

2. **Navegar até a pasta do projeto:**
   ```cmd
   cd "C:\Users\ozal\RICH SOLUTIONS ACADEMY 2"
   ```

3. **Executar os comandos:**
   ```cmd
   npm install
   npm run dev
   ```

### Solução 3: Usar o Terminal do VS Code

1. **Abrir o projeto no VS Code**
2. **Abrir o terminal integrado:**
   - `Ctrl + Shift + `` (backtick)
3. **Executar os comandos normalmente**

## 🚀 Passos para Rodar o Projeto

### 1. Instalar Dependências
```bash
npm install
```

### 2. Rodar o Servidor
```bash
npm run dev
```

### 3. Abrir no Navegador
```
http://localhost:3000
```

## 🔧 Comandos Úteis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run clean` - Limpar cache

## 🛠️ Solução de Problemas

### Erro de Porta em Uso
```bash
# Mudar porta
npm run dev -- -p 3001
```

### Erro de Dependências
```bash
# Limpar e reinstalar
npm run clean
```

### Erro de Permissão
- Execute o terminal como administrador
- Ou use o CMD em vez do PowerShell

## 📝 Notas Importantes

- O projeto foi adaptado para rodar localmente
- Autenticação funciona com dados mockados
- Todas as páginas e navegação funcionam normalmente
- Não requer configuração do Firebase para desenvolvimento

---

**Se ainda tiver problemas, tente usar o CMD em vez do PowerShell!** 🎯
