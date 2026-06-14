# Vibe Coder Bootcamp - Chat Local

Una app web local, responsiva y sin dependencias externas para consultar el conocimiento del bootcamp Vibe Coder.

## Características

- **Chat local** — Preguntas sobre el método Vibe Coder (idea, prototipo, deploy, datos reales, etc.)
- **Motor de búsqueda simple** — Detecta palabras clave y devuelve respuestas estructuradas con prompts relacionados
- **Prompts copiables** — Tarjetas con instrucciones listas para pegar al portapapeles
- **Acciones operativas** — Pasos copiables para tareas del bootcamp (crear repo, desplegar, crear tasks, etc.)
- **Checklist de revisión** — Validación bootcamp-style de proyectos con persistencia en localStorage
- **Histórico persistente** — Las conversaciones se guardan en localStorage
- **Responsivo** — Desktop, tablet y mobile (390px+)
- **Sin APIs externas** — Funciona completamente local

## Cómo usar

### Opción 1: Abrir localmente
1. Navega a esta carpeta: `vibecoder-chat-app/`
2. Haz doble clic en `index.html` o abrelo con tu navegador
3. ¡Listo! La app funciona offline

### Opción 2: Desplegar públicamente
1. Sube la carpeta a un repositorio
2. Conecta a un servicio de hosting
3. Tu URL pública estará lista automáticamente

## Cómo funciona

### Navegación por Tabs
Usa los tabs en la parte superior para navegar entre secciones:
- **💬 Chat** — Escribe preguntas sobre el bootcamp y recibe respuestas con prompts relacionados
- **✨ Prompts** — Biblioteca de prompts copiables para cada tema
- **🎯 Acciones** — Pasos operativos copiables (crear repositorio, desplegar, crear tareas, etc.)
- **✅ Checklist** — Lista de verificación bootcamp-style

### Desktop
En desktop, también disponible el sidebar izquierdo para filtrar prompts por categoría mientras usas los tabs.

## Estructura

```
vibecoder-chat-app/
├── index.html        # Estructura y layout
├── styles.css        # Diseño responsivo, light/dark mode
├── app.js           # Lógica del chat, prompts, checklist
├── knowledge.js     # Base de conocimiento estructurada
└── README.md        # Este archivo
```

## Cómo funciona

### Chat
- Escribe una pregunta sobre el método Vibe Coder
- El motor busca palabras clave (idea, prototipo, deploy, etc.)
- Devuelve un bloque de conocimiento relacionado + siguiente paso

### Prompts
- Elige una categoría o filtra por palabra
- Haz clic en "Copiar" para llevarlo al portapapeles
- Cada prompt es copiable y listo para usar

### Checklist
- Marca los ítems mientras avanzas en tu proyecto
- Los checks se guardan automáticamente
- Úsalo como guía de revisión bootcamp-style

## Conocimiento base

- **Fuente**: Basado en `vibecoder-bootcamp/SKILL.md` y `bootcamp-knowledge.md`
- **Temas**: Idea, prototipo, mock data, datos reales, deploy, project brain, tareas para IA, agentes, errores comunes, revisión
- **Local**: Todo el contenido está en `knowledge.js`; sin transcripciones completas

## Personalización

Para agregar más conocimiento:

1. Abre `knowledge.js`
2. Edita o agrega temas en `knowledge.topics`
3. Agrega o modifica prompts en `knowledge.prompts`
4. Recarga la página (Ctrl+R)

Estructura de un tema:
```javascript
topic_key: {
  title: 'Título',
  keywords: ['palabra1', 'palabra2', '...'],
  content: 'Texto completo de la respuesta'
}
```

## Compatibilidad

- ✅ Chrome, Edge, Firefox, Safari (últimas versiones)
- ✅ Desktop, tablet, mobile
- ✅ Light mode y dark mode (sigue preferencia del sistema)
- ✅ Sin JavaScript adicional, sin frameworks

## Licencia

**Este es un proyecto no oficial** basado en notas personales y resúmenes del material de aprendizaje del Vibe Coder Bootcamp. No incluye material oficial del bootcamp ni transcripciones completas de videos.

Si tienes dudas sobre el uso del material del bootcamp, por favor contacta a los organizadores directamente.
