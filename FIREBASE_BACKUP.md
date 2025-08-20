# 🔥 Configurações Originais do Firebase

## Arquivos de Configuração Originais

### firebase.json (Original)
```json
{
  "hosting": {
    "source": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "frameworksBackend": {
      "region": "us-central1"
    }
  }
}
```

### .firebaserc (Original)
```json
{
  "projects": {
    "default": "linguaboost-academy"
  }
}
```

### src/lib/firebase.ts (Original)
```typescript
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
```

## Variáveis de Ambiente Necessárias

Para restaurar o Firebase, você precisará das seguintes variáveis de ambiente:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Como Restaurar o Firebase

### 1. Restaurar Configurações
- Substitua o conteúdo de `src/lib/firebase.ts` pelo código original
- Restaure `firebase.json` e `.firebaserc` se necessário

### 2. Configurar Variáveis de Ambiente
- Crie um arquivo `.env.local` com as variáveis do Firebase
- Ou configure no seu serviço de hosting

### 3. Reinstalar Dependências
```bash
npm install firebase
```

### 4. Deploy
```bash
firebase deploy
```

## Dependências Firebase

### Necessárias para Produção
- `firebase` - SDK principal
- `@firebase/auth` - Autenticação
- `@firebase/firestore` - Banco de dados (se usado)
- `@firebase/storage` - Armazenamento (se usado)

### Configurações de Hosting
- Firebase Hosting para deploy
- Firebase Functions (se usado)
- Firebase Emulators para desenvolvimento local

---

**Guarde estas informações para quando precisar restaurar o Firebase!** 🔥
