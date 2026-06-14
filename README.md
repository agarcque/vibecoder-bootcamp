# Vibe Coder Bootcamp — Codex Project

Una colección de herramientas prácticas para construir software con IA usando la metodología del Vibe Coder Bootcamp.

## Contenido

Este repositorio incluye dos componentes principales:

### 1. **vibecoder-bootcamp/** — Skill para Claude Code
Un agente especializado (`SKILL.md`) que ayuda a construir proyectos de software con IA siguiendo la metodología del bootcamp:

- **Workflow estructurado**: idea → prototipo → repositorio → despliegue público → datos reales → task management
- **Guía práctica**: 7 pasos verificables para evitar que la IA se desvíe o rompa trabajo anterior
- **Base de conocimiento**: `references/bootcamp-knowledge.md` con resúmenes y principios del bootcamp
- **Scripts**: herramientas para procesar material del bootcamp

**Cómo usar:**
```bash
# En Claude Code (CLI, desktop o web):
@vibecoder-bootcamp help me build [tu idea]
```

### 2. **vibecoder-chat-app/** — App web local
Una aplicación responsiva, sin dependencias externas, para consultar el conocimiento del bootcamp:

- 💬 **Chat**: preguntas sobre la metodología y respuestas contextuales
- ✨ **Prompts**: biblioteca de prompts copiables para cada etapa
- 🎯 **Acciones**: pasos operativos para tareas del bootcamp
- ✅ **Checklist**: validación bootcamp-style de proyectos

**Cómo usar:**
```bash
# Opción 1: Abrir directamente
# Navega a vibecoder-chat-app/ y abre index.html en tu navegador

# Opción 2: Servir localmente
cd vibecoder-chat-app
python -m http.server 8000
# Luego visita http://localhost:8000
```

## Estructura de carpetas

```
.
├── README.md                        # Este archivo
├── .gitignore                       # Configuración de Git
├── Videos.txt                       # Enlaces limpios a los videos de YouTube
├── vibecoder-bootcamp/
│   ├── SKILL.md                    # Skill para Claude Code
│   ├── references/
│   │   └── bootcamp-knowledge.md   # Base de conocimiento estructurada
│   ├── scripts/
│   │   └── clean_vtt.py           # Utilitario para procesar transcripciones
│   └── agents/
│       └── openai.yaml            # Configuración de agentes
└── vibecoder-chat-app/
    ├── index.html                 # Estructura y layout
    ├── styles.css                 # Diseño responsivo
    ├── app.js                     # Lógica de la app
    ├── knowledge.js               # Base de conocimiento integrada
    ├── test.js                    # Tests con Playwright
    ├── README.md                  # Documentación de la app
    └── TESTING.md                 # Guía de testing
```

## Qué NO incluye

Este repositorio **excluye deliberadamente**:

- ❌ Transcripciones completas de los videos del bootcamp (`transcripciones/`, `transcripciones_txt/`)
- ❌ Configuración local de herramientas (`.claude/settings.local.json`)
- ❌ Logs y archivos de compilación (`*.log`, `node_modules/`, `build/`)
- ❌ URLs de YouTube con parámetros de tracking

Si necesitas las transcripciones completas, puedes:
1. Ver los videos originales usando los enlaces en `Videos.txt`
2. Leer los resúmenes en `vibecoder-bootcamp/references/bootcamp-knowledge.md`
3. Usar el script `clean_vtt.py` para procesar tus propias transcripciones

## Requierimientos

- **Para el skill**: [Claude Code](https://claude.com/claude-code)
- **Para la app web**: Un navegador moderno (Chrome, Firefox, Safari, Edge)
- **Para testing (opcional)**: Python 3.9+ y [Playwright](https://playwright.dev)

## Uso rápido

### 🔥 **Versión ultra-corta** → Lee `QUICKSTART.md`
Si no tienes experiencia técnica, abre [`QUICKSTART.md`](QUICKSTART.md) para instrucciones paso-a-paso en español.

### Como skill de Claude Code:
```
# En cualquier conversación de Claude Code:
@vibecoder-bootcamp I want to build [tu idea], help me plan the first version
```

### Como app local:
```bash
cd vibecoder-chat-app
# Opción 1: Abrir en navegador (lo más simple)
start index.html  # Windows
open index.html   # macOS
# Opción 2: Servir localmente (si hay problemas de CORS)
python -m http.server 8000
# Luego visita: http://localhost:8000
```

### Para testing (si tienes Playwright):
```bash
cd vibecoder-chat-app
python test.js
```

## Material de referencia

Los siguientes recursos están documentados en este repositorio:

- **bootcamp-knowledge.md**: resúmenes de los tres videos del bootcamp, con enfoque en principios, errores comunes y casos de uso
- **SKILL.md**: descripción del agente y flujo de trabajo recomendado
- **vibecoder-chat-app/knowledge.js**: base de conocimiento estructurada en la app local

## Atribución

Este proyecto contiene resúmenes, síntesis y notas personales basadas en el material de aprendizaje del **Vibe Coder Bootcamp**. 

- **No es material oficial** del bootcamp
- **No incluye transcripciones completas** de los videos
- Los videos originales están disponibles en `Videos.txt`
- Si tienes dudas sobre el uso del material del bootcamp, por favor contacta a los organizadores

## Licencia

El código en este repositorio está disponible bajo la licencia MIT (ver comentarios sobre atribución anterior).

## Cómo contribuir

Para mejorar este proyecto:

1. Forkea el repositorio
2. Crea una rama para tu feature/fix
3. Commit con un mensaje descriptivo
4. Abre un Pull Request

Las contribuciones bienvenidas incluyen:
- Mejoras en la app local (UI/UX, features)
- Correcciones o clarificaciones en la base de conocimiento
- Ejemplos prácticos de proyectos construidos con la metodología
- Documentación adicional

## Contacto y soporte

Si tienes preguntas o sugerencias:
- Abre un issue en este repositorio
- Revisa la documentación en cada carpeta (ej: `vibecoder-chat-app/README.md`)
- Consulta `vibecoder-bootcamp/references/bootcamp-knowledge.md` para conceptos del bootcamp

---

**Última actualización**: junio 2026
