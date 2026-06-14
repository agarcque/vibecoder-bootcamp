# 🚀 Guía Rápida — Usar la App Local

¿Recibiste el link del repositorio? Aquí está lo **mínimo que necesitas hacer** para ver la app en tu computadora.

---

## ⚡ **La forma más rápida (30 segundos)**

### Opción 1: Descargar como ZIP (SIN GIT)

Si no tienes Git instalado o prefieres no usarlo:

1. Ve a: https://github.com/agarcque/vibecoder-bootcamp
2. Haz clic en **`Code`** (botón verde)
3. Selecciona **`Download ZIP`**
4. Descomprime la carpeta en tu computadora
5. Abre la carpeta → `vibecoder-chat-app` → **Haz doble clic en `index.html`**
6. ✅ ¡Listo! La app se abre en tu navegador

**Eso es todo.** No necesitas nada más.

---

### Opción 2: Con Git (si ya lo tienes)

Si tienes Git instalado:

```bash
# 1. Copia este comando en tu terminal
git clone https://github.com/agarcque/vibecoder-bootcamp.git

# 2. Entra a la carpeta
cd vibecoder-bootcamp/vibecoder-chat-app

# 3. Abre el archivo en tu navegador (elige uno)
# Windows:
start index.html

# Mac:
open index.html

# Linux:
xdg-open index.html
```

---

## 🌐 **¿Qué verás?**

Una app web con 4 tabs:

| Tab | Qué hace |
|-----|----------|
| **💬 Chat** | Haz preguntas sobre el bootcamp y recibe respuestas |
| **✨ Prompts** | Biblioteca de 40+ instrucciones copiables |
| **🎯 Acciones** | Pasos paso-a-paso para tareas del bootcamp |
| **✅ Checklist** | Lista de validación para tu proyecto |

---

## ❓ **Preguntas comunes**

### "¿Necesito instalar algo?"
**No.** Abre `index.html` en tu navegador. Listo.

### "¿Funciona sin internet?"
**Sí.** Todo funciona offline. La app no descarga nada de internet.

### "¿Se guardan mis chats?"
**Sí.** Tus conversaciones se guardan automáticamente en tu navegador (localStorage). Si limpias el caché del navegador, se borran.

### "¿Por qué no me abre cuando hago doble clic?"
Algunos navegadores no abren archivos locales por razones de seguridad. Intenta una de estas soluciones:

**Opción A: Usar un servidor local (recomendado)**
```bash
# Abre una terminal en la carpeta vibecoder-chat-app y ejecuta:
python -m http.server 8000

# Luego abre en tu navegador:
http://localhost:8000
```

**Opción B: Cambiar de navegador**
- Intenta en Chrome, Firefox o Edge (suelen ser más permisivos)

**Opción C: Arrastrar y soltar**
- Arrastra `index.html` a la barra de direcciones de tu navegador

### "¿Puedo compartir mis cambios?"
La app guarda todo en tu navegador local. Para compartir tus hallazgos:
- Copia y pega el contenido del chat
- O toma screenshots
- O abre un "issue" en GitHub

---

## 🛠️ **Si algo no funciona**

1. **La app no abre**: Intenta con Google Chrome o Firefox
2. **Los botones Copy no funcionan**: Revisa la consola del navegador (F12 → Console) para errores
3. **Los datos no se guardan**: Tu navegador podría tener el almacenamiento bloqueado. Revisa la configuración de privacidad

---

## 📚 **Más información**

- **Para entender qué contiene el repo**: Lee `README.md` en la raíz
- **Para detalles de la app**: Lee `vibecoder-chat-app/README.md`
- **Para usar el skill en Claude Code**: Lee `vibecoder-bootcamp/SKILL.md`

---

## 🎯 **Resumen en 3 pasos**

1. **Descarga:** ZIP desde GitHub o `git clone`
2. **Navega:** Entra a `vibecoder-chat-app/`
3. **Abre:** Haz doble clic en `index.html` (o arrastralo al navegador)

✅ **Listo. Ya está usando la app.**

---

**¿Problemas?** Abre un issue en el repositorio: https://github.com/agarcque/vibecoder-bootcamp/issues
