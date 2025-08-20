# 🎬 Animações FAQ - Rich Solutions Academy

## ✨ **Efeito Implementado: Fade In + Slide Up**

### 🎯 **Descrição do Efeito**
As respostas do FAQ agora emergem com um efeito suave e elegante:
- **Fade In**: Opacidade aumenta gradualmente
- **Slide Up**: Conteúdo desliza de baixo para cima
- **Rotação do ícone**: Seta gira suavemente quando expande/contrai

### 🎨 **Detalhes da Animação**

#### **1. Container Principal**
```typescript
initial={{ 
    opacity: 0, 
    y: -20,        // Começa 20px acima
    height: 0      // Altura inicial zero
}}
animate={{ 
    opacity: 1,    // Fade in completo
    y: 0,          // Posição final
    height: "auto" // Altura automática
}}
```

#### **2. Conteúdo Interno**
```typescript
initial={{ opacity: 0, y: 10 }}  // Pequeno delay para efeito em camadas
animate={{ opacity: 1, y: 0 }}
transition={{ 
    delay: 0.1,    // Delay de 100ms
    duration: 0.3  // Duração de 300ms
}}
```

#### **3. Ícone de Seta**
```typescript
animate={{ rotate: faqOpen === index ? 180 : 0 }}
transition={{ duration: 0.3 }}
```

### 🚀 **Como Usar o Componente FAQ**

#### **Importação:**
```typescript
import { FAQ } from "@/components/faq";
```

#### **Uso Básico:**
```typescript
<FAQ data={faqData} />
```

#### **Uso Personalizado:**
```typescript
<FAQ 
    data={faqData} 
    title="Minhas Perguntas" 
    className="mt-8" 
/>
```

### 📱 **Estrutura dos Dados**

```typescript
interface FAQItem {
  q: string;  // Pergunta
  a: string;  // Resposta
}

const faqData: FAQItem[] = [
  {
    q: "Sua pergunta aqui?",
    a: "Sua resposta aqui."
  }
];
```

### 🎭 **Efeitos Visuais**

#### **Estados da Animação:**
1. **Fechado**: Altura 0, opacidade 0
2. **Abrindo**: Fade in + slide up
3. **Aberto**: Altura automática, opacidade 1
4. **Fechando**: Fade out + slide down

#### **Transições:**
- **Duração**: 400ms para container, 300ms para conteúdo
- **Easing**: `easeOut` para movimento suave
- **Delay**: 100ms entre container e conteúdo

### 🎨 **Melhorias de UX**

#### **Interatividade:**
- ✅ Hover effects nos botões
- ✅ Transições suaves
- ✅ Feedback visual claro
- ✅ Acessibilidade mantida

#### **Performance:**
- ✅ AnimatePresence para animações de saída
- ✅ Otimização com framer-motion
- ✅ Re-renderização eficiente

### 🔧 **Customização**

#### **Cores:**
```css
/* Cores padrão (podem ser customizadas) */
.text-primary    /* Cor do texto principal */
.text-accent     /* Cor de destaque */
.text-secondary  /* Cor do texto secundário */
```

#### **Timing:**
```typescript
// Pode ser ajustado no componente
transition={{ 
    duration: 0.4,  // Duração da animação
    ease: "easeOut" // Tipo de easing
}}
```

### 📍 **Localização Atual**

O FAQ com animações está implementado em:
- **Página**: `/level-test`
- **Componente**: `src/components/faq.tsx`
- **Dados**: `src/lib/data.ts` (faqData)

### 🚀 **Como Adicionar em Outras Páginas**

1. **Importar o componente:**
```typescript
import { FAQ } from "@/components/faq";
```

2. **Importar os dados:**
```typescript
import { faqData } from "@/lib/data";
```

3. **Usar na página:**
```typescript
<FAQ data={faqData} className="mt-12" />
```

### 🎯 **Resultado Final**

- ✅ **Animações suaves e profissionais**
- ✅ **UX melhorada significativamente**
- ✅ **Componente reutilizável**
- ✅ **Performance otimizada**
- ✅ **Acessibilidade mantida**

---

**🎬 As animações do FAQ estão prontas e funcionando perfeitamente!**
