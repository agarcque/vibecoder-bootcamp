# Testing Guide - Quick Prompts Functionality

## Setup
1. Navega al directorio: `vibecoder-chat-app`
2. Lanza un servidor local:
   ```bash
   python -m http.server 8000
   ```
3. Abre en navegador: `http://localhost:8000`

## Test Cases

### Test 1: Quick Prompts envían preguntas al chat
**Pasos:**
1. Abre la app en el navegador
2. Mira el sidebar derecho "Quick Prompts"
3. Haz click en uno de los prompts (ej: "Definir idea y usuario")

**Resultado esperado:**
- ✅ El chat tab se activa automáticamente
- ✅ El prompt aparece como un mensaje del usuario en el chat
- ✅ El bot responde con el contenido relacionado
- ✅ La conversación se guarda (recarga la página y verifica que el mensaje persista)

### Test 2: Los botones Copiar en Prompts tab siguen funcionando
**Pasos:**
1. Haz click en el tab "✨ Prompts"
2. Busca una tarjeta de prompt
3. Haz click en el botón "📋 Copiar"

**Resultado esperado:**
- ✅ Muestra feedback "✓ Copiado"
- ✅ El texto se copia al portapapeles
- ✅ El feedback desaparece después de 2 segundos

### Test 3: Los botones Copiar en Acciones tab siguen funcionando
**Pasos:**
1. Haz click en el tab "🎯 Acciones"
2. Busca una tarjeta de acción
3. Haz click en "📋 Copiar pasos"

**Resultado esperado:**
- ✅ Muestra feedback "✓ Copiado"
- ✅ Los pasos se copian al portapapeles

### Test 4: Chat normal sigue funcionando
**Pasos:**
1. Haz click en el tab "💬 Chat"
2. Escribe una pregunta en el input (ej: "¿cómo empiezo mi proyecto?")
3. Presiona Enter o haz click en "Enviar"

**Resultado esperado:**
- ✅ La pregunta aparece en el chat
- ✅ El bot responde automáticamente
- ✅ El scroll va al final automáticamente
- ✅ La conversación se guarda

### Test 5: LocalStorage persiste la conversación
**Pasos:**
1. Escribe algunas preguntas en el chat
2. Recarga la página (F5)

**Resultado esperado:**
- ✅ Los mensajes anteriores siguen ahí
- ✅ La conversación completa está intacta

### Test 6: Clear limpia el chat
**Pasos:**
1. Haz click en el botón "Limpiar"
2. Confirma en el dialog

**Resultado esperado:**
- ✅ El chat se vacía
- ✅ Recarga la página y verifica que el localStorage se limpió

## Resumen de cambios implementados

- ✅ Refactorizado `sendMessage()` para delegar en `submitQuestion(question)`
- ✅ Nueva función `submitQuestion(question)` con lógica reutilizable
- ✅ `renderQuickPrompts()` ahora envía prompts al chat en lugar de copiar
- ✅ Los Quick Prompts cambian automáticamente al tab Chat
- ✅ Las conversaciones iniciadas desde Quick Prompts se guardan en localStorage
- ✅ Los botones Copiar en otras secciones siguen funcionando normalmente

## Despliegue
Una vez verificado que todo funciona localmente:

```bash
# Opción 1: GitHub Pages
git add index.html app.js knowledge.js styles.css
git commit -m "Fix: Quick Prompts now submit to chat"
git push origin main

# Opción 2: Netlify / Vercel
# Conecta tu repositorio y deploy automático se activará en cada push
```
