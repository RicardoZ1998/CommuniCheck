# CommuniCheck 💬

**Plataforma inteligente para analizar y mejorar la comunicación escrita**

CommuniCheck es una aplicación web que utiliza análisis heurístico avanzado para ayudarte a comunicarte de forma más clara, asertiva y efectiva. Analiza tus mensajes en tiempo real y te proporciona retroalimentación instantánea sobre el tono, emoción, claridad e intención de tus textos.

---

## 🎯 ¿Qué es CommuniCheck?

CommuniCheck es tu asistente personal de comunicación que:

- **Analiza** el tono, emoción y claridad de tus mensajes
- **Identifica** frases problemáticas que pueden causar malentendidos
- **Sugiere** mejoras y reescrituras más efectivas
- **Detecta** niveles de tensión en conversaciones completas
- **Entrena** tus habilidades comunicativas con ejercicios prácticos
- **Rastrea** tu evolución y patrones de comunicación

---

## 🚀 Inicio Rápido

### Requisitos Previos

- **Node.js** v16 o superior
- **npm** v7 o superior

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd CommuniCheck

# Instalar dependencias del backend
cd backend
npm install

# Instalar dependencias del frontend
cd ../frontend
npm install
```

### Ejecutar la Aplicación

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
El servidor estará disponible en `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

---

## 📖 Guía de Uso

### 1. Análisis de Texto Individual

**¿Qué hace?**
Analiza un mensaje antes de enviarlo para entender cómo puede ser percibido.

**Cómo usar:**
1. Navega a la vista **"Análisis"** (vista principal)
2. Escribe o pega tu mensaje en el área de texto
3. Haz clic en **"Analizar Texto"**

**Ejemplo:**
```
Texto: "¿Por qué NUNCA respondes mis mensajes? Esto es inaceptable."
```

**Resultado que obtendrás:**
- **Tono:** Agresivo (alta confianza)
- **Emoción:** Enojo (intensidad alta, valencia negativa)
- **Claridad:** 45% - Mensaje poco claro con lenguaje emocional
- **Intención:** Queja
- **Frases Problemáticas:**
  - "NUNCA" - Generalización absoluta que puede generar defensividad
  - "inaceptable" - Lenguaje categórico y confrontacional
- **Consejos:**
  - Evita palabras absolutas como "nunca" o "siempre"
  - Usa lenguaje específico en vez de generalizaciones
  - Expresa tus necesidades sin atacar

**Reescrituras sugeridas:**
```
✅ Asertiva: "Noté que no he recibido respuesta a mis últimos mensajes. 
¿Podríamos establecer un tiempo de respuesta que funcione para ambos?"

✅ Clara: "He enviado 3 mensajes en los últimos 2 días sin respuesta. 
Me gustaría saber cuándo podemos hablar sobre esto."

✅ Profesional: "Me gustaría confirmar que recibiste mis mensajes anteriores. 
¿Cuándo sería un buen momento para discutir este tema?"
```

### 2. Dashboard Emocional

**¿Qué hace?**
Muestra tus patrones de comunicación a lo largo del tiempo.

**Cómo usar:**
1. Navega a **"Dashboard"**
2. Visualiza tus tendencias automáticamente

**Información que verás:**
- **Total de análisis** realizados
- **Claridad promedio** de tus mensajes
- **Emoción principal** más frecuente
- **Distribución de tonos:** % de mensajes agresivos, pasivos y asertivos
- **Emociones frecuentes:** Qué emociones predominan en tu comunicación
- **Resumen personalizado:** Insights sobre tu estilo de comunicación

**Interpretación:**
```
Ejemplo de perfil:
- Tono predominante: Asertivo (65%)
- Claridad promedio: 72%
- Emoción principal: Neutral

Interpretación:
✅ Bueno: Tu comunicación es mayormente asertiva
⚠️ Mejorable: La claridad puede aumentar - considera ser más específico
✅ Bueno: Mantienes un tono profesional y equilibrado
```

### 3. Modo Conversación

**¿Qué hace?**
Analiza conversaciones completas para detectar tensiones y momentos críticos.

**Cómo usar:**
1. Navega a **"Conversación"**
2. Pega la conversación completa
3. Haz clic en **"Analizar Conversación"**

**Formatos aceptados:**

**Formato 1 - Una línea:**
```
Juan: Hola, ¿cómo estás?
María: Bien gracias, ¿y tú?
Juan: Todo bien, quería hablar sobre el proyecto
```

**Formato 2 - Multilínea:**
```
Alex:
¿En serio volviste a subir el módulo sin revisar las dependencias?
¡Lo dejaste todo roto otra vez!

Sam:
No exageres. Funcionaba en mi entorno.
Si el servidor no soporta la versión nueva, no es mi culpa.

Alex:
¿No es tu culpa? ¡Por supuesto que lo es!
Te dije tres veces que validaras la compatibilidad.
```

**Resultado que obtendrás:**
- **Nivel de Tensión:** 85% (Alto) - con barra visual
- **Mensajes individuales:** Cada mensaje con su tono y emoción
- **Momentos críticos:** Mensajes que escalaron la tensión (marcados en rojo)
- **Frases detonantes:**
  - "¿En serio volviste a...?" - Sarcasmo confrontacional
  - "SIEMPRE/NUNCA" - Generalizaciones absolutas
  - "no es mi culpa" - Evasión de responsabilidad
- **Respuesta sugerida:**
  ```
  "Entiendo que hay frustración por el deploy fallido. 
  Propongo que revisemos juntos el procedimiento de validación 
  y hagamos un rollback mientras encontramos la causa raíz. 
  ¿Podemos programar 30 minutos para esto?"
  ```
- **Explicación:** Análisis de la dinámica de la conversación

### 4. Entrenamiento (MicroCoach)

**¿Qué hace?**
Ejercicios prácticos para mejorar tus habilidades de comunicación.

**Cómo usar:**
1. Navega a **"Entrenamiento"**
2. Haz clic en **"Nuevo Ejercicio"**
3. Lee el escenario y escribe tu respuesta
4. Envía para recibir retroalimentación

**Tipos de ejercicios:**

**1. Convertir mensaje agresivo:**
```
Escenario: "¡Esto es ridículo! Nadie me avisó del cambio."

Tu tarea: Reescribe de forma asertiva

Ejemplo de buena respuesta:
"No recibí notificación sobre el cambio. 
¿Podrías compartir cómo se comunicó para que no me lo pierda en el futuro?"

Puntos ganados: 25
```

**2. Mejorar mensaje vago:**
```
Escenario: "Hay problemas con la cosa esa del sistema."

Tu tarea: Hazlo más claro y específico

Ejemplo de buena respuesta:
"El módulo de autenticación está generando errores 500 
cuando los usuarios intentan iniciar sesión desde Chrome."

Puntos ganados: 20
```

**3. Responder a mensaje tenso:**
```
Escenario: "¿Por qué SIEMPRE llegas tarde? ¡Esto es inaceptable!"

Tu tarea: Responde de forma calmada y constructiva

Ejemplo de buena respuesta:
"Tienes razón en señalarlo. He llegado tarde 3 veces este mes. 
Voy a ajustar mi salida 15 minutos antes para asegurarme de llegar a tiempo."

Puntos ganados: 35
```

**Sistema de Gamificación:**
- **Puntos:** Gana puntos por completar ejercicios
- **Niveles:** Sube de nivel al acumular puntos
- **Logros:** Desbloquea logros especiales
- **Racha:** Mantén una racha de días consecutivos
- **Progreso:** Ve tu mejora en tono y claridad

### 5. Tu Perfil Comunicacional

**¿Qué hace?**
Muestra un análisis profundo de tus patrones de comunicación.

**Cómo usar:**
1. Navega a **"Perfil"**
2. Revisa tus tendencias y estadísticas

**Información detallada:**
- **Tendencias de tono:** Distribución entre agresivo, pasivo y asertivo
- **Estilos predominantes:** Formal, informal, técnico, coloquial
- **Emociones comunes:** Qué emociones transmites más
- **Indicadores clave:**
  - Claridad promedio
  - Nivel de formalidad
  - Riesgo de malinterpretación
- **Áreas de mejora:** Insights personalizados sobre dónde enfocarte

---

## 🧠 Lógica de Negocio y Análisis

### Análisis de Tono

**Tipos de tono:**
- **Agresivo:** Confrontacional, usa imperativo, palabras absolutas, mayúsculas
- **Pasivo:** Indirecto, exceso de disculpas, falta de firmeza
- **Asertivo:** Directo pero respetuoso, usa "yo" en vez de "tú", específico

**Cómo se detecta:**
```
Indicadores de tono agresivo:
- Palabras clave: "NUNCA", "SIEMPRE", "DEBES", "TIENES QUE"
- Signos de exclamación múltiples: "!!!"
- Mayúsculas sostenidas: "ESTO ES INACEPTABLE"
- Acusaciones directas: "Tú nunca..."

Indicadores de tono pasivo:
- Disculpas excesivas: "perdón", "disculpa", "lo siento"
- Lenguaje indirecto: "tal vez", "quizás", "si no es molestia"
- Falta de posición clara

Indicadores de tono asertivo:
- Uso de "yo" statements: "Yo necesito", "Me gustaría"
- Lenguaje específico y claro
- Propuestas constructivas
- Respeto mutuo
```

### Análisis de Emoción

**Emociones detectadas:**
- **Alegría:** Palabras positivas, emoticones felices
- **Tristeza:** Lenguaje melancólico, desesperanza
- **Enojo:** Frustración, palabras intensas
- **Miedo:** Incertidumbre, preocupación
- **Neutral:** Objetivo, factual
- **Sorpresa:** Exclamaciones, preguntas

**Intensidad y Valencia:**
- **Intensidad:** Qué tan fuerte es la emoción (0-100%)
- **Valencia:** Positiva, negativa o neutral

### Análisis de Claridad

**Factores evaluados:**
1. **Especificidad:** ¿Es concreto o vago?
2. **Estructura:** ¿Está bien organizado?
3. **Longitud de oraciones:** ¿Son comprensibles?
4. **Jerga o tecnicismos:** ¿Apropiados para la audiencia?
5. **Contexto:** ¿Proporciona información suficiente?

**Puntuación:**
- **80-100%:** Muy claro - Fácil de entender
- **60-79%:** Claro - Comprensible con mínimo esfuerzo
- **40-59%:** Poco claro - Puede causar confusión
- **0-39%:** Muy poco claro - Alta probabilidad de malentendido

### Detección de Frases Problemáticas

**Categorías:**

**1. Ambiguas:**
```
❌ "La cosa esa no funciona"
✅ "El botón de envío en el formulario de contacto no responde"

❌ "Después lo vemos"
✅ "Revisaremos esto en la reunión del viernes a las 3pm"
```

**2. Agresivas:**
```
❌ "¡Esto es ridículo!"
✅ "Veo que hay un problema que necesita atención"

❌ "¿En serio hiciste eso?"
✅ "Noté que el enfoque fue diferente al que discutimos"
```

**3. Poco claras:**
```
❌ "Hay varios problemas"
✅ "Identifiqué 3 bugs: login falla, imágenes no se cargan, y el checkout da error"

❌ "Como sea"
✅ "Estoy de acuerdo con proceder de esa manera"
```

**4. Negativas:**
```
❌ "Nunca funciona nada aquí"
✅ "He experimentado 3 problemas esta semana que quisiera reportar"

❌ "No sirves para esto"
✅ "Creo que esta tarea requiere habilidades diferentes a las tuyas actuales"
```

### Análisis de Conversaciones

**Detección de Tensión:**

El nivel de tensión se calcula basándose en:
1. **Frecuencia de frases problemáticas**
2. **Escalada emocional** (si la intensidad aumenta mensaje a mensaje)
3. **Reciprocidad negativa** (si ambos participantes usan tono agresivo)
4. **Uso de lenguaje absoluto** ("nunca", "siempre")

**Niveles:**
- **0-30%:** Baja - Conversación saludable
- **31-60%:** Media - Requiere atención
- **61-100%:** Alta - Intervención necesaria

**Momentos Críticos:**
Mensajes que:
- Elevan significativamente la tensión
- Contienen ataques personales
- Usan sarcasmo o burla
- Introducen nuevos conflictos

### Sugerencias de Reescritura

**Estrategias aplicadas:**

**1. Para tono agresivo → Asertivo:**
```
Técnicas:
- Reemplazar "TÚ" con "YO"
- Eliminar absolutos y generalizaciones
- Agregar contexto y hechos específicos
- Proponer soluciones en vez de acusaciones
```

**2. Para claridad baja → Clara:**
```
Técnicas:
- Ser específico con números, fechas, nombres
- Dividir oraciones largas
- Usar estructura: Contexto → Situación → Solicitud
- Evitar jerga innecesaria
```

**3. Para formalidad:**
```
Informal → Formal:
- "¿Qué onda?" → "¿Cómo estás?"
- "Ya merito" → "Estará listo pronto"
- "Sale" → "De acuerdo"

Formal → Informal:
- "Solicito su colaboración" → "¿Podrías ayudarme?"
- "En relación a..." → "Sobre..."
```

---

## 📊 Casos de Uso Reales

### Caso 1: Email Profesional

**Antes (análisis: agresivo, poco claro):**
```
Asunto: URGENTE

Necesito que me envíes el reporte YA. 
Siempre entregas todo tarde y esto no puede seguir así.
```

**Análisis:**
- Tono: Agresivo (90% confianza)
- Claridad: 35% - No especifica qué reporte ni cuándo
- Frases problemáticas: "URGENTE", "YA", "siempre", "no puede seguir"

**Después (reescritura asertiva):**
```
Asunto: Solicitud de Reporte Q4 - Plazo Viernes 3pm

Hola,

Necesito el reporte de ventas Q4 para la junta del lunes. 
¿Podrías enviarlo antes del viernes a las 3pm?

Si tienes algún impedimento, por favor avísame hoy 
para buscar alternativas.

Gracias
```

### Caso 2: Mensaje de Soporte

**Antes (análisis: vago, poco útil):**
```
Hola, no me funciona bien la app. 
¿Me pueden ayudar?
```

**Análisis:**
- Claridad: 25% - No especifica qué app, qué no funciona, qué error
- Consejos: Falta contexto, pasos reproducibles, detalles del error

**Después (reescritura clara):**
```
Hola equipo de soporte,

Al abrir la app móvil (iOS 16.4) e intentar iniciar sesión:
1. Ingreso mi email y contraseña
2. Presiono "Entrar"
3. Aparece error: "Credenciales inválidas"

Confirmé que:
- Mi contraseña es correcta (funciona en web)
- Tengo conexión a internet
- App actualizada a versión 2.3.1

¿Pueden ayudarme a resolverlo?

Gracias
```

### Caso 3: Conversación de Equipo Tensa

**Conversación original:**
```
Manager: ¿Por qué no está listo el feature?
Dev: Porque me cambiaron los requisitos 5 veces.
Manager: Eso no es excusa. Necesito que esté hoy.
Dev: Imposible. Necesito mínimo 2 días más.
```

**Análisis de CommuniCheck:**
- Tensión: 75% (Alta)
- Momentos críticos: Mensaje 2 (excusa defensiva) y 3 (presión agresiva)
- Frases detonantes: "Eso no es excusa", "Imposible"

**Respuesta sugerida para Dev:**
```
"Entiendo la urgencia. Los 5 cambios de requisitos 
agregaron aproximadamente 16 horas de trabajo adicional. 

Propongo:
1. Entregar versión básica funcional hoy a las 6pm
2. Agregar mejoras restantes para el miércoles

¿Te parece viable este enfoque?"
```

---

## 🎓 Mejores Prácticas

### Para Comunicación Efectiva

1. **Sé específico:** Usa números, fechas, nombres concretos
2. **Usa "yo" en vez de "tú":** "Yo necesito" vs "Tú nunca"
3. **Propón soluciones:** No solo señales problemas
4. **Evita absolutos:** Reemplaza "siempre/nunca" con ejemplos específicos
5. **Contextualiza:** Da suficiente información de fondo
6. **Confirma recepción:** "¿Recibiste este mensaje?" vs asumir

### Para Reducir Tensión

1. **Reconoce emociones:** "Veo que esto te frustró"
2. **Separa persona de problema:** Crítica constructiva vs ataque
3. **Busca ganar-ganar:** Colaboración vs confrontación
4. **Pausa estratégica:** Si estás muy enojado, espera antes de responder
5. **Pregunta en vez de acusar:** "¿Qué pasó?" vs "¿Por qué no lo hiciste?"

### Para Claridad

1. **BLUF (Bottom Line Up Front):** Empieza con lo más importante
2. **Estructura:** Usa listas numeradas o viñetas
3. **Una idea por oración:** Evita oraciones complejas
4. **Define acrónimos:** No asumas que todos saben la jerga
5. **Call to action claro:** ¿Qué necesitas que hagan?

---

## 🔧 Arquitectura Técnica

### Stack Tecnológico

**Backend:**
- Node.js + Express + TypeScript
- Zod para validación
- Almacenamiento en memoria (Maps)

**Frontend:**
- React + TypeScript + Vite
- TailwindCSS para estilos
- Axios para APIS
- Lucide React para iconos

### Endpoints API

Ver documentación técnica en:
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

---

## 📝 Notas de Desarrollo

### Estado Actual

✅ **Implementado:**
- Análisis de texto individual
- Análisis de conversaciones
- Dashboard emocional
- Sistema de entrenamiento
- Perfil de usuario
- Reescrituras sugeridas
- Gamificación básica

⚠️ **En memoria (sin persistencia):**
- Datos de usuario
- Historial de análisis
- Puntos y logros

### Próximas Mejoras

- [ ] Base de datos persistente
- [ ] Autenticación de usuarios
- [ ] Exportar reportes en PDF
- [ ] Integración con Slack/Teams
- [ ] API pública
- [ ] Análisis en tiempo real mientras escribes
- [ ] Soporte multiidioma

---

## 📄 Licencia

Este proyecto es de código abierto bajo licencia MIT.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el repositorio
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Push a la rama
5. Abre un Pull Request

---

## 📧 Soporte

Para reportar bugs o solicitar features, por favor abre un issue en GitHub.

---

**¡Gracias por usar CommuniCheck! Mejoremos juntos la comunicación. 💬✨**
