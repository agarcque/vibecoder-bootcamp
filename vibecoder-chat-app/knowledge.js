// Knowledge base for Vibe Coder Bootcamp chat
// Built from SKILL.md and bootcamp-knowledge.md

const knowledge = {
  topics: {
    idea: {
      title: 'Definir la Idea',
      keywords: ['idea', 'concepto', 'qué', 'problema', 'necesidad', 'empezar', 'comenzar'],
      relatedPromptKey: 'define-idea',
      content: `
El primer paso es clarificar tu idea concreta. Responde:
1. ¿Cuál es el problema real que resuelves?
2. ¿Quién es el usuario que se beneficia?
3. ¿Qué harían sin tu app?

Ejemplo: "Portfolio de inversiones que me muestre mis posiciones en tiempo real" es mejor que "Una app de finanzas".

Principios:
- Comienza con algo que TÚ personalmente necesites.
- Define una idea estrecha y visible: portfolio, dashboard, CRM, automatización.
- No intentes construir toda la plataforma en la primera versión.
      `
    },
    prototipo: {
      title: 'Crear Prototipo',
      keywords: ['prototipo', 'frontend', 'interfaz', 'diseño', 'primera versión', 'MVP', 'mockup', 'layout'],
      relatedPromptKey: 'create-prototype',
      content: `
Un prototipo es tu primera prueba visible. Puede usar datos falsos.

Pasos:
1. Diseña la interfaz con AI (solicita mockup HTML/CSS básico).
2. Estructura con mock data (valores falsos que demuestren el flujo).
3. Prueba la experiencia del usuario antes de conectar datos reales.
4. No perfecciones el diseño; prueba que la idea funciona.

Entregable: Un proyecto que funciona localmente o en una URL pública. El éxito es: "Puedo mostrarle a alguien cómo se vería mi app".
      `
    },
    'mock-data': {
      title: 'Datos Falsos (Mock Data)',
      keywords: ['mock', 'falso', 'fake', 'datos ficticios', 'prueba', 'temporal'],
      relatedPromptKey: 'mockdata',
      content: `
Mock data son valores inventados que demuestran el flujo sin conectar APIs reales aún.

Cuándo usar mock data:
- En el prototipo inicial para probar la interfaz.
- Para validar que la lógica funciona antes de integrar APIs.
- Para que el AI no se pierda buscando credenciales o documentación de APIs complejas.

Marca claramente: "// TODO: Reemplazar con datos reales desde [API/BD]".

Ventaja: Avanzas rápido sin atascarte en autenticación o formatos de datos.
      `
    },
    'datos-reales': {
      title: 'Convertir a Datos Reales',
      keywords: ['real', 'datos reales', 'API', 'base de datos', 'integración', 'conectar', 'persistencia'],
      relatedPromptKey: 'real-data',
      content: `
Después de probar el prototipo, reemplaza mock data por fuentes reales.

Pasos:
1. Identifica la fuente: API pública, base de datos, servicio en la nube.
2. Reemplaza UN dato a la vez, no todo junto.
3. Verifica que funcione antes de continuar.
4. Documenta credenciales/claves en variables de entorno (.env), nunca en el código.

Orden recomendado:
- Primero: datos que se leen (fetch de API, lectura de BD).
- Después: datos que se escriben (post, update).
- Último: autenticación y permisos complejos.

Validación: Tu app sigue funcionando con datos reales y el usuario ve cambios que importan.
      `
    },
    deploy: {
      title: 'Desplegar Públicamente',
      keywords: ['deploy', 'publicar', 'URL', 'hosting', 'servicio', 'producción', 'en vivo', 'repositorio'],
      relatedPromptKey: 'deploy-publicamente',
      content: `
Despliega una URL pública lo antes posible. Esto hace el trabajo concreto.

Opciones simples:
- Servicios de hosting: muchas plataformas permiten conectar tu repositorio y desplegar automáticamente.
- Repositorio necesario: GitHub o equivalente (GitLab, Gitea, etc.).

Pasos básicos:
1. Coloca tu código en un repositorio.
2. Conecta el repositorio a un servicio de hosting.
3. Cada push a main auto-despliega.
4. Comparte la URL con colegas o usuarios.

Beneficio: El prototipo pasa de invisible a real. Eso cambias mentalidad.
      `
    },
    'project-brain': {
      title: 'Project Brain: Gestión de Tareas',
      keywords: ['task', 'tareas', 'proyecto', 'brain', 'plan', 'roadmap', 'tracking', 'lista', 'organización'],
      relatedPromptKey: 'project-brain-prompt',
      content: `
Tu "project brain" es dónde documentas qué hacer, en qué orden, y cuál es el estado.

Crea una lista de tareas (Linear, Trello, GitHub Issues, Google Docs) con:
- Objetivo (qué cambia visualmente para el usuario).
- Contexto (archivos actuales, APIs disponibles, restricciones).
- Pasos (secuencia lo suficientemente pequeña para que la IA la cumpla).
- Aceptación (cómo verificar que funciona).
- Riesgos (qué NO debe romperse).

Ejemplo tarea:
\`\`\`
Objetivo: Mostrar datos reales de precio en la portada.
Contexto: Usamos mock data "$45,000". Hay una API pública gratuita disponible.
Pasos:
  1. Identifica la fuente de datos real (API pública).
  2. Reemplaza el valor mock con un fetch() a la API.
  3. Maneja errores si la API falla.
Aceptación: La página muestra el valor actualizado correctamente.
Riesgos: No rompas el resto de la interfaz.
\`\`\`

Mantén tu project brain fuera del chat: que sea durable, versionable y accesible.
      `
    },
    'tareas-ia': {
      title: 'Crear Tareas para IA',
      keywords: ['tarea', 'prompt', 'codex', 'AI', 'instrucción', 'solicitar', 'pedir', 'instrucciones'],
      relatedPromptKey: 'create-task-ai',
      content: `
Una buena tarea para IA tiene: contexto claro, pasos pequeños, y una forma de verificar.

Estructura de tarea:
1. Objetivo en una frase (qué cambio visible).
2. Contexto: pega el código actual, describe el proyecto.
3. Pasos numerados pequeños (cada uno debería tomar <30 min).
4. Salida esperada (qué código o cambio esperas).
5. Verificación (cómo probar que funciona).

✗ Malo: "Arregla mi app".
✓ Bien: "Reemplaza el valor mock del precio ($45,000) con datos reales de una API pública. Paso 1: Estudia el endpoint de la API. Paso 2: Reemplaza el fetch() y maneja errores. Paso 3: Verifica que el valor se actualiza correctamente."

Regla de oro: Una tarea, un resultado esperado, un camino de verificación.
      `
    },
    agentes: {
      title: 'Agentes de IA Autónomos',
      keywords: ['agente', 'autónomo', 'autonomía', 'agent', 'orchestración', 'flujo'],
      relatedPromptKey: 'bootcamp-flow',
      content: `
Un agente de IA es un programa que tiene:
- Objetivo claro (qué alcanzar).
- Herramientas (qué puede hacer: leer archivos, llamar APIs, escribir código).
- Contexto (información actual sobre el proyecto).
- Memoria/estado (qué ha hecho, dónde está).
- Loop de feedback (validación antes de continuar).

Para tu app:
- El agente NO es un chatbot mágico.
- Es una máquina de estados: recibe una tarea, ejecuta pasos, verifica, reporta.
- TÚ defines el objetivo y das feedback si se descarrila.

Ejemplo: "Convertir mock data en datos reales de una API":
1. Agente recibe: descripción de la API, ubicación del mock data, archivo actual.
2. Agente lee la documentación de la API.
3. Agente reescribe el código.
4. TÚ verificas que funciona.
5. Si funciona: continúa. Si no: agente arregla basado en error.

Conclusión: Los agentes son herramientas; la dirección viene de ti.
      `
    },
    'errores-comunes': {
      title: 'Errores Comunes a Evitar',
      keywords: ['error', 'problema', 'fallo', 'evitar', 'cuidado', 'trampa'],
      relatedPromptKey: 'bootcamp-flow',
      content: `
Failure modes que el bootcamp identifica:

1. Intentar construir toda la plataforma antes de probar un flujo.
   → Solución: Empieza con UNA característica de punta a punta.

2. Pedir a IA cambios grandes sin contexto.
   → Solución: Da código actual, describe qué esperas, verifica el resultado.

3. Dejar que la IA arregle errores repetidamente sin revisar qué cambió.
   → Solución: Abre cada cambio, entiéndelo, aprende.

4. Mezclar diseño, backend, despliegue y datos en UNA solicitud.
   → Solución: Una tarea = un cambio = una verificación.

5. Agregar APIs reales antes de que la UI sea estable.
   → Solución: Mock data primero, datos reales después.

6. Usar el chat como único registro de proyecto.
   → Solución: Escribe tareas en una lista durable (Linear, Trello).

7. Medir progreso por código generado, no por software funcionando.
   → Solución: ¿Puedes mostrar la URL funcionando? ¿El usuario puede usarla?

Patrón ganador: Define idea → Prototipo → Deploy → Project brain → Datos reales → Validar.
      `
    },
    revision: {
      title: 'Checklist de Revisión (Bootcamp-style)',
      keywords: ['review', 'revisar', 'checklist', 'check', 'validación', 'revisión', 'verificar'],
      relatedPromptKey: 'review-checklist',
      content: `
Cuando revises tu proyecto o el de alguien, valida esto:

☐ Idea específica: ¿Está atada a un usuario o flujo de trabajo real?
☐ Versión pequeña: ¿Es lo suficientemente chica para enviar rápido?
☐ Repositorio: ¿Está en GitHub o control de versiones?
☐ URL visible: ¿Hay un link público o claro para desplegar?
☐ Mock data etiquetado: ¿Se señala claramente qué es temporal?
☐ Tareas rastreadas: ¿Hay una lista de qué hacer (no solo en chat)?
☐ Contexto en IA: ¿Las instrucciones de AI incluyen código, límites, verificación?
☐ Cambios explicables: ¿Entiendes qué pasó después de cada paso IA?
☐ Próxima tarea sin incógnitas: ¿La siguiente tarea no requiere arquitectura no definida?

Si fallas en 3+ checks, pausar y definir antes de continuar.
      `
    }
  },

  prompts: [
    {
      key: 'define-idea',
      title: 'Definir idea y usuario',
      category: 'idea',
      text: 'Describe tu app como: [Usuario], [Problema que tiene], [Acción que hace tu app], [Resultado que obtiene]. Sé específico y concreto.',
      icon: '💡'
    },
    {
      key: 'reduce-scope',
      title: 'Reducir alcance a MVP',
      category: 'idea',
      text: 'Con tu idea, responde: ¿Qué sería mínimamente útil incluso si solo tuviera una pantalla? Eso es tu MVP. El resto es futuro.',
      icon: '📉'
    },
    {
      key: 'create-prototype',
      title: 'Crear primer prototipo',
      category: 'prototipo',
      text: 'Solicita a una IA una interfaz HTML/CSS básica con mock data que demuestre el flujo principal de tu idea. Pega este prompt:\n"Crea un HTML responsivo con [descripción de layout]. Usa mock data falso para demostrar el flujo. Sin frameworks complejos, solo vanilla HTML/CSS/JS."',
      icon: '🎨'
    },
    {
      key: 'real-data',
      title: 'Reemplazar mock data con API real',
      category: 'datos-reales',
      text: 'Para cada dato falso:\n1. Identifica la API o fuente real.\n2. Reemplaza UN valor mock a la vez.\n3. Agrega error handling por si falla.\n4. Verifica en la URL pública.\n5. Documenta credenciales en .env, nunca en el código.',
      icon: '🔌'
    },
    {
      key: 'create-task-ai',
      title: 'Crear tarea para Codex/IA',
      category: 'tareas-ia',
      text: 'Estructura:\nObjetivo: [1 frase del cambio visible]\nContexto: [Código actual pega aquí]\nPasos: [3-5 pasos pequeños]\nVerificación: [Cómo probar]\nRiesgos: [Qué no romper]\nCopla cada tarea en tu proyecto brain, no solo en chat.',
      icon: '✍️'
    },
    {
      key: 'review-checklist',
      title: 'Revisar proyecto estilo bootcamp',
      category: 'revision',
      text: 'Valida cada punto de la checklist de revisión:\n☐ Idea específica y real\n☐ Versión pequeña y enviarle\n☐ Repositorio + URL visible\n☐ Mock data etiquetado\n☐ Tareas rastreadas\n☐ Cambios que entiendes\n☐ Siguiente paso sin incógnitas\nSi fallas 3+, detente y define.',
      icon: '✅'
    },
    {
      key: 'deploy-publicamente',
      title: 'Desplegar públicamente',
      category: 'deploy',
      text: 'Si es HTML/CSS/JS:\n1. Sube tu código a un repositorio (GitHub, GitLab).\n2. Ve a un servicio de hosting y conecta tu repo.\n3. Configura rama: main.\n4. Deploy automático cada push.\nEn minutos tienes URL pública. ¡Eso es real!',
      icon: '🚀'
    },
    {
      key: 'project-brain-prompt',
      title: 'Crear project brain en Linear/Trello',
      category: 'project-brain',
      text: 'Para cada tarea:\n- Objetivo (qué cambia visualmente)\n- Contexto (código + restricciones)\n- Pasos (pequeños y numerados)\n- Aceptación (cómo verificar)\n- Riesgos (qué no romper)\nMantén esto fuera del chat. Es el registro oficial.',
      icon: '🧠'
    },
    {
      key: 'bootcamp-flow',
      title: 'Guía general: Flujo bootcamp',
      category: 'idea',
      text: '1. Define idea clara y usuario real.\n2. Reduce alcance a versión mínima (1 pantalla).\n3. Crea prototipo con mock data.\n4. Publica URL pública (repositorio + servicio de hosting).\n5. Crea project brain con tareas.\n6. Reemplaza mock data con APIs/BDs reales.\n7. Valida cada cambio; no dejes roto.',
      icon: '🎯'
    }
  ],

  actions: [
    {
      title: 'Crear repositorio en GitHub',
      category: 'proyecto',
      steps: [
        '1. Ve a github.com',
        '2. Haz clic en "New repository"',
        '3. Nombra tu repo (ej: "mi-app-bootcamp")',
        '4. Elige: Public (si quieres compartirlo)',
        '5. Haz clic en "Create repository"',
        '6. GitHub mostrará instrucciones para vincular desde tu máquina'
      ],
      icon: '🏗️'
    },
    {
      title: 'Desplegar públicamente',
      category: 'deploy',
      steps: [
        '1. Sube tu código a un repositorio (GitHub o similar)',
        '2. Ve a un servicio de hosting e inicia sesión',
        '3. Busca opción "Nuevo sitio desde Git" o similar',
        '4. Conecta tu repositorio',
        '5. Configura rama: main. Build: vacío si es solo HTML/CSS/JS',
        '6. Haz clic en Deploy — tu URL pública estará lista en minutos'
      ],
      icon: '🌐'
    },
    {
      title: 'Crear lista de tareas en Trello',
      category: 'project-brain',
      steps: [
        '1. trello.com → Crea un board nuevo',
        '2. Columnas: "Por hacer", "En progreso", "Hecho"',
        '3. Cada tarea es una tarjeta con: Objetivo, Contexto, Pasos, Aceptación',
        '4. Comparte el link con tu equipo',
        '5. Mueve tarjetas a medida que avanzas'
      ],
      icon: '📋'
    },
    {
      title: 'Validar incremento (antes de siguiente tarea)',
      category: 'validacion',
      steps: [
        '1. Abre la app en el navegador (local o URL pública)',
        '2. Prueba el cambio que acabas de hacer',
        '3. Si no funciona: Describe el error, pide a AI que lo arregle',
        '4. Repite hasta que funcione',
        '5. Mueve tarea a "Hecho" en Trello',
        '6. Siguiente tarea'
      ],
      icon: '🔍'
    }
  ],

  checklist: {
    title: 'Checklist de Revisión Bootcamp-style',
    items: [
      { check: 'La idea es específica y atada a usuario/flujo real', key: 'idea' },
      { check: 'Primera versión es pequeña (puede enviarse rápido)', key: 'scope' },
      { check: 'Proyecto está en repositorio (GitHub)', key: 'repo' },
      { check: 'Hay URL visible o claro path a despliegue', key: 'url' },
      { check: 'Mock data está etiquetado (// TODO: datos reales)', key: 'mock' },
      { check: 'Tareas están rastreadas fuera del chat (Trello, Linear)', key: 'tasks' },
      { check: 'Instrucciones a IA incluyen contexto, límites, verificación', key: 'ai-context' },
      { check: 'Entiendes qué cambió después de cada paso de IA', key: 'transparency' },
      { check: 'Siguiente tarea NO depende de arquitectura no definida', key: 'clarity' }
    ]
  }
};
