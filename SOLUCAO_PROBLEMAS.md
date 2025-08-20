# 🔧 Solução de Problemas - Rich Solutions Academy

## ❌ Erros Comuns e Soluções

### 1. **Erro: Module not found: Can't resolve 'framer-motion'**

**Solução:**
```bash
npm install framer-motion
```

### 2. **Erro: Module not found: Can't resolve '@/hooks/use-toast'**

**Verificar se o arquivo existe:**
```bash
ls src/hooks/use-toast.ts
```

**Se não existir, criar:**
```typescript
// src/hooks/use-toast.ts
import { useToast as useToastOriginal } from "@/components/ui/use-toast";

export const useToast = useToastOriginal;
```

### 3. **Erro: Module not found: Can't resolve '@/ai/flows/personalized-course-recommendations'**

**Verificar se os arquivos de AI existem:**
```bash
ls src/ai/flows/
ls src/ai/genkit.ts
```

### 4. **Erro de PowerShell - Scripts desabilitados**

**Solução 1 - CMD:**
```cmd
cd "C:\Users\ozal\RICH SOLUTIONS ACADEMY 2"
npm install
npm run dev
```

**Solução 2 - PowerShell como Administrador:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
npm install
npm run dev
```

### 5. **Erro: Porta 3000 em uso**

**Solução:**
```bash
npm run dev -- -p 3001
```

### 6. **Erro: Dependências corrompidas**

**Solução:**
```bash
npm run clean
```

### 7. **Erro: TypeScript/Typecheck**

**Solução:**
```bash
npm run typecheck
npm run lint
```

## 🚀 Comandos de Verificação

### Verificar se tudo está funcionando:
```bash
# 1. Instalar dependências
npm install

# 2. Verificar tipos
npm run typecheck

# 3. Verificar lint
npm run lint

# 4. Rodar servidor
npm run dev
```

### Verificar dependências específicas:
```bash
# Verificar se framer-motion está instalado
npm list framer-motion

# Verificar se genkit está instalado
npm list genkit

# Verificar se firebase está instalado
npm list firebase
```

## 📁 Estrutura de Arquivos Importante

```
src/
├── hooks/
│   ├── use-auth.tsx          ✅ Existe
│   └── use-toast.ts          ✅ Existe
├── ai/
│   ├── genkit.ts             ✅ Existe
│   └── flows/
│       └── personalized-course-recommendations.ts  ✅ Existe
├── lib/
│   ├── firebase.ts           ✅ Mock local
│   └── data.ts               ✅ Dados estáticos
└── components/
    └── navbar.tsx            ✅ Cor original restaurada
```

## 🔄 Dependências Críticas

### **Obrigatórias:**
- `framer-motion` - Para animações
- `genkit` - Para funcionalidades de AI
- `firebase` - SDK (mantido para compatibilidade)
- `@radix-ui/*` - Componentes UI

### **Opcionais para desenvolvimento local:**
- `@genkit-ai/googleai` - AI (pode ser mockado)
- `resend` - Email (pode ser mockado)

## 🛠️ Scripts Úteis

```bash
# Desenvolvimento
npm run dev          # Servidor normal
npm run dev:turbo    # Servidor com Turbopack

# Produção
npm run build        # Build
npm run start        # Servidor de produção

# Manutenção
npm run clean        # Limpar tudo
npm run typecheck    # Verificar tipos
npm run lint         # Verificar código
```

## 📝 Checklist de Verificação

Antes de rodar o projeto:

- [ ] Node.js 18+ instalado
- [ ] Todas as dependências instaladas (`npm install`)
- [ ] Arquivos de AI existem
- [ ] Hook use-toast existe
- [ ] Framer-motion instalado
- [ ] Firebase mockado
- [ ] Navbar com cores originais

## 🎯 Próximos Passos

1. **Se tudo estiver OK:**
   ```bash
   npm run dev
   # Acessar: http://localhost:3000
   ```

2. **Se houver erros:**
   - Verificar este arquivo
   - Executar comandos de verificação
   - Instalar dependências faltantes

---

**Se ainda tiver problemas, use o CMD em vez do PowerShell!** 🎯
