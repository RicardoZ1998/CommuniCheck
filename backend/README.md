# CommuniCheck Backend 🔧

Documentación técnica completa del servidor backend de CommuniCheck.

---

## 📋 Tabla de Contenidos

- [Arquitectura](#arquitectura)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Configuración](#configuración)
- [API Reference](#api-reference)
- [Modelos de Datos](#modelos-de-datos)
- [Servicios](#servicios)
- [Validación](#validación)
- [Testing](#testing)

---

## 🏗️ Arquitectura

### Stack Tecnológico

- **Runtime:** Node.js v16+
- **Framework:** Express.js
- **Lenguaje:** TypeScript
- **Validación:** Zod
- **IDs:** UUID v4
- **Almacenamiento:** In-memory Maps (desarrollo)

### Patrón de Diseño

```
Cliente → Routes → Middleware → Controller → Service → Model
```

**Capas:**
1. **Routes:** Define endpoints y aplica middleware
2. **Middleware:** Validación de requests con Zod
3. **Controller:** Maneja HTTP request/response
4. **Service:** Lógica de negocio
5. **Model:** Definición de tipos TypeScript

---

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── server.ts              # Configuración principal del servidor
│   ├── routes/
│   │   └── api.ts            # Definición de rutas API
│   ├── controllers/
│   │   ├── analysisController.ts        # Análisis de textos
│   │   ├── conversationController.ts    # Análisis de conversaciones
│   │   ├── profileController.ts         # Perfiles de usuario
│   │   └── gamificationController.ts    # Gamificación y ejercicios
│   ├── services/
│   │   ├── analysis/
│   │   │   └── textAnalyzer.ts         # Motor de análisis heurístico
│   │   ├── rewrite/
│   │   │   └── textRewriter.ts         # Generador de reescritas
│   │   ├── conversation/
│   │   │   └── conversationAnalyzer.ts # Análisis de conversaciones
│   │   ├── profile/
│   │   │   └── userProfileService.ts   # Gestión de perfiles
│   │   └── gamification/
│   │       └── gamificationService.ts  # Sistema de ejercicios
│   ├── middleware/
│   │   └── validation.ts     # Schemas Zod y middleware de validación
│   └── models/
│       └── types.ts          # Tipos TypeScript compartidos
├── package.json
├── tsconfig.json
├── nodemon.json
└── README.md
```

---

## ⚙️ Configuración

### Instalación

```bash
cd backend
npm install
```

### Variables de Entorno

Actualmente no se requieren. Puerto por defecto: `5000`

Para cambiar puerto:
```bash
export PORT=3000
npm run dev
```

### Scripts Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Build para producción
npm run build

# Ejecutar build de producción
npm start
```

---

## 🌐 API Reference

### Base URL

```
http://localhost:5000/api
```

### Headers Comunes

```http
Content-Type: application/json
```

---

### Endpoints de Análisis

#### POST /api/analyze

Analiza un texto individual.

**Request:**
```json
{
  "texto": "string (1-5000 chars)",
  "usuarioId": "string (opcional)"
}
```

**Response:**
```json
{
  "exito": true,
  "datos": {
    "id": "uuid",
    "textoOriginal": "string",
    "timestamp": "ISO 8601",
    "tono": {
      "tipo": "agresivo" | "pasivo" | "asertivo",
      "confianza": "bajo" | "medio" | "alto",
      "puntuacion": 0-100,
      "razonamiento": "string"
    },
    "estilo": {
      "tipo": "formal" | "informal" | "tecnico" | "coloquial",
      "confianza": "bajo" | "medio" | "alto",
      "puntuacion": 0-100,
      "caracteristicas": ["string"]
    },
    "emocion": {
      "emocionPrincipal": "alegria" | "tristeza" | "enojo" | "miedo" | "neutral" | "sorpresa",
      "distribucion": {
        "alegria": 0-100,
        "tristeza": 0-100,
        "enojo": 0-100,
        "miedo": 0-100,
        "neutral": 0-100,
        "sorpresa": 0-100
      },
      "intensidad": 0-100,
      "valencia": "positiva" | "negativa" | "neutral"
    },
    "claridad": {
      "puntuacion": 0-100,
      "problemas": ["string"],
      "sugerencias": ["string"]
    },
    "intencion": {
      "intencionPrincipal": "pregunta" | "queja" | "propuesta" | "orden" | "disculpa" | "agradecimiento",
      "intencionesSecundarias": ["string"],
      "confianza": "bajo" | "medio" | "alto"
    },
    "frasesProblematicas": [{
      "texto": "string",
      "inicio": number,
      "fin": number,
      "tipo": "ambigua" | "agresiva" | "poco_clara" | "negativa",
      "explicacion": "string",
      "sugerencia": "string (opcional)"
    }],
    "riesgoMalinterpretacion": 0-100,
    "consejosPracticos": ["string"],
    "metadatos": {
      "longitudTexto": number,
      "cantidadPalabras": number,
      "cantidadOraciones": number
    }
  }
}
```

**Ejemplo:**
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "texto": "¿Por qué NUNCA respondes? Esto es inaceptable.",
    "usuarioId": "user-123"
  }'
```

---

#### POST /api/rewrite

Genera variaciones de reescritura del texto.

**Request:**
```json
{
  "texto": "string (1-5000 chars)",
  "analisisId": "string (opcional)"
}
```

**Response:**
```json
{
  "exito": true,
  "datos": {
    "analisisId": "uuid",
    "variaciones": [{
      "tipo": "clara" | "asertiva" | "formal" | "informal" | "profesional",
      "texto": "string",
      "cambios": ["string"],
      "explicacion": "string"
    }],
    "timestamp": "ISO 8601"
  }
}
```

---

### Endpoints de Conversación

#### POST /api/conversation/analyze

Analiza una conversación completa.

**Request:**
```json
{
  "mensajes": [{
    "emisor": "string",
    "texto": "string",
    "timestamp": "ISO 8601 (opcional)"
  }],
  "usuarioId": "string (opcional)"
}
```

**Response:**
```json
{
  "exito": true,
  "datos": {
    "id": "uuid",
    "mensajes": [/* array de mensajes */],
    "analisisPorMensaje": [/* array de ResultadoAnalisis */],
    "tension": {
      "nivelTension": 0-100,
      "frasesDetonantes": [{
        "texto": "string",
        "inicio": number,
        "fin": number,
        "tipo": "ambigua" | "agresiva" | "poco_clara" | "negativa",
        "explicacion": "string"
      }],
      "momentosCriticos": [number] // Índices de mensajes críticos
    },
    "respuestaSugerida": "string",
    "explicacion": "string",
    "timestamp": "ISO 8601"
  }
}
```

**Ejemplo:**
```bash
curl -X POST http://localhost:5000/api/conversation/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "mensajes": [
      {"emisor": "Alex", "texto": "¿Por qué no funciona?"},
      {"emisor": "Sam", "texto": "Funciona en mi máquina"}
    ]
  }'
```

---

### Endpoints de Perfil

#### GET /api/profile/:usuarioId

Obtiene el perfil comunicacional del usuario.

**Response:**
```json
{
  "exito": true,
  "datos": {
    "perfil": {
      "usuarioId": "string",
      "nombre": "string (opcional)",
      "tendencias": {
        "tonosPredominantes": {
          "agresivo": 0-100,
          "pasivo": 0-100,
          "asertivo": 0-100
        },
        "estilosPredominantes": {
          "formal": 0-100,
          "informal": 0-100,
          "tecnico": 0-100,
          "coloquial": 0-100
        },
        "emocionesComunes": {
          "alegria": 0-100,
          "tristeza": 0-100,
          "enojo": 0-100,
          "miedo": 0-100,
          "neutral": 0-100,
          "sorpresa": 0-100
        },
        "claridadPromedio": 0-100,
        "formalidadPromedio": 0-100
      },
      "evolucion": [{
        "fecha": "ISO 8601",
        "claridadPromedio": 0-100,
        "tonoAsertivoPorcentaje": 0-100,
        "emocionPositivaPorcentaje": 0-100
      }],
      "totalAnalisis": number,
      "ultimoAnalisis": "ISO 8601",
      "estadisticas": {
        "mejorClaridad": 0-100,
        "peorClaridad": 0-100,
        "textoMasLargo": number,
        "textoMasCorto": number
      }
    },
    "insights": ["string"]
  }
}
```

---

#### GET /api/profile/:usuarioId/historial

Obtiene historial de análisis.

**Query Params:**
- `limite`: number (default: 10, max: 100)

**Response:**
```json
{
  "exito": true,
  "datos": [/* array de ResultadoAnalisis */]
}
```

---

### Endpoints de Gamificación

#### GET /api/gamification/:usuarioId

Obtiene datos de gamificación del usuario.

**Response:**
```json
{
  "exito": true,
  "datos": {
    "usuarioId": "string",
    "puntos": number,
    "nivel": number,
    "puntosParaSiguienteNivel": number,
    "logros": [{
      "id": "string",
      "nombre": "string",
      "descripcion": "string",
      "icono": "string",
      "desbloqueado": boolean,
      "fechaDesbloqueo": "ISO 8601 (opcional)",
      "requisito": "string"
    }],
    "racha": number,
    "ejerciciosCompletados": number,
    "mejoras": {
      "mejoraTono": 0-100,
      "mejoraClaridad": 0-100
    }
  }
}
```

---

#### GET /api/training/exercise/random

Obtiene un ejercicio aleatorio.

**Response:**
```json
{
  "exito": true,
  "datos": {
    "id": "uuid",
    "tipo": "convertir_agresivo" | "mejorar_vago" | "responder_tenso",
    "instruccion": "string",
    "textoOriginal": "string",
    "respuestaCorrecta": "string (opcional)",
    "pistas": ["string"],
    "puntos": number,
    "dificultad": "facil" | "medio" | "dificil"
  }
}
```

---

#### POST /api/training/exercise

Procesa la respuesta a un ejercicio.

**Request:**
```json
{
  "ejercicioId": "string",
  "usuarioId": "string",
  "respuesta": "string"
}
```

**Response:**
```json
{
  "exito": true,
  "datos": {
    "resultado": {
      "correcto": boolean,
      "puntuacion": 0-100,
      "puntosGanados": number,
      "feedback": "string",
      "mejoras": ["string"]
    },
    "gamificacion": {/* DatosGamificacion actualizado */}
  }
}
```

---

#### GET /api/training/exercises/:tipo

Obtiene ejercicios por tipo.

**Params:**
- `tipo`: "convertir_agresivo" | "mejorar_vago" | "responder_tenso"

**Response:**
```json
{
  "exito": true,
  "datos": [/* array de Ejercicio */]
}
```

---

### Health Check

#### GET /api/health

Verifica que el servidor esté funcionando.

**Response:**
```json
{
  "exito": true,
  "mensaje": "CommuniCheck API está funcionando correctamente",
  "timestamp": "ISO 8601"
}
```

---

## 📦 Modelos de Datos

### ResultadoAnalisis

```typescript
interface ResultadoAnalisis {
  id: string;
  textoOriginal: string;
  timestamp: Date;
  tono: AnalisisTono;
  estilo: AnalisisEstilo;
  emocion: AnalisisEmocion;
  claridad: AnalisisClaridad;
  intencion: AnalisisIntencion;
  frasesProblematicas: FraseProblematica[];
  riesgoMalinterpretacion: number;
  consejosPracticos: string[];
  metadatos: {
    longitudTexto: number;
    cantidadPalabras: number;
    cantidadOraciones: number;
  };
}
```

### AnalisisTono

```typescript
interface AnalisisTono {
  tipo: TipoTono; // 'agresivo' | 'pasivo' | 'asertivo'
  confianza: NivelConfianza; // 'bajo' | 'medio' | 'alto'
  puntuacion: number; // 0-100
  razonamiento: string;
}
```

### AnalisisEmocion

```typescript
interface AnalisisEmocion {
  emocionPrincipal: TipoEmocion;
  distribucion: Record<TipoEmocion, number>;
  intensidad: number; // 0-100
  valencia: 'positiva' | 'negativa' | 'neutral';
}
```

### FraseProblematica

```typescript
interface FraseProblematica {
  texto: string;
  inicio: number;
  fin: number;
  tipo: 'ambigua' | 'agresiva' | 'poco_clara' | 'negativa';
  explicacion: string;
  sugerencia?: string;
}
```

Ver `src/models/types.ts` para todos los tipos.

---

## 🔧 Servicios

### Text Analyzer (`textAnalyzer.ts`)

**Responsabilidad:** Motor de análisis heurístico principal.

**Métodos principales:**

```typescript
class AnalizadorTexto {
  // Analiza un texto completo
  analizarTexto(texto: string, usuarioId?: string): ResultadoAnalisis

  // Métodos internos de análisis
  private analizarTono(texto: string): AnalisisTono
  private analizarEstilo(texto: string): AnalisisEstilo
  private analizarEmocion(texto: string): AnalisisEmocion
  private analizarClaridad(texto: string): AnalisisClaridad
  private analizarIntencion(texto: string): AnalisisIntencion
  private detectarFrasesProblematicas(texto: string): FraseProblematica[]
  private calcularRiesgoMalinterpretacion(analisis: ResultadoAnalisis): number
  private generarConsejosPracticos(analisis: ResultadoAnalisis): string[]
}
```

**Algoritmo de análisis de tono:**

```typescript
// Paso 1: Detectar palabras clave
const palabrasAgresivas = ['NUNCA', 'SIEMPRE', 'DEBES', 'TIENES QUE'];
const palabrasPasivas = ['perdón', 'disculpa', 'tal vez', 'quizás'];

// Paso 2: Analizar estructura
- Uso de mayúsculas sostenidas
- Signos de exclamación múltiples
- Lenguaje imperativo vs. sugerente

// Paso 3: Calcular puntuación
puntuacion = (palabrasClave * 30) + (estructura * 40) + (contexto * 30)

// Paso 4: Determinar tipo y confianza
if (puntuacion > 70) return { tipo: 'agresivo', confianza: 'alto' }
```

**Diccionarios utilizados:**

```typescript
const PALABRAS_AGRESIVAS = ['ridículo', 'estúpido', 'incompetente', ...];
const PALABRAS_EMOCIONALES = {
  alegria: ['feliz', 'genial', 'excelente', ...],
  enojo: ['molesto', 'furioso', 'indignado', ...],
  // ... etc
};
const PALABRAS_FORMALES = ['solicito', 'considero', 'cordialmente', ...];
```

---

### Text Rewriter (`textRewriter.ts`)

**Responsabilidad:** Genera variaciones mejoradas del texto.

**Métodos principales:**

```typescript
class ReescritorTexto {
  reescribirTexto(texto: string, analisisId?: string): ResultadoReescritura

  private generarVariacionClara(texto: string): VariacionReescritura
  private generarVariacionAsertiva(texto: string): VariacionReescritura
  private generarVariacionFormal(texto: string): VariacionReescritura
  private generarVariacionInformal(texto: string): VariacionReescritura
  private generarVariacionProfesional(texto: string): VariacionReescritura
}
```

**Estrategias de reescritura:**

```typescript
// Variación Asertiva
1. Reemplazar "tú" con "yo" statements
2. Eliminar palabras absolutas (nunca, siempre)
3. Agregar contexto específico
4. Proponer soluciones constructivas

// Variación Clara
1. Ser específico (fechas, números, nombres)
2. Dividir oraciones largas
3. Usar estructura: Contexto → Situación → Solicitud
4. Eliminar ambigüedades

// Variación Profesional
1. Usar lenguaje formal
2. Estructura cortés
3. Evitar coloquialismos
4. Mantener tono respetuoso
```

---

### Conversation Analyzer (`conversationAnalyzer.ts`)

**Responsabilidad:** Analiza conversaciones completas y detecta patrones.

**Métodos principales:**

```typescript
class AnalizadorConversacion {
  analizarConversacion(mensajes: Mensaje[], usuarioId?: string): ResultadoAnalisisConversacion

  private calcularNivelTension(mensajes: Mensaje[], analisis: ResultadoAnalisis[]): number
  private detectarMomentosCriticos(mensajes: Mensaje[], analisis: ResultadoAnalisis[]): number[]
  private generarRespuestaSugerida(conversacion: ResultadoAnalisisConversacion): string
}
```

**Cálculo de tensión:**

```typescript
// Factores considerados:
1. Frecuencia de tonos agresivos
2. Escalada emocional (intensidad creciente)
3. Reciprocidad negativa (ambos agresivos)
4. Uso de lenguaje absoluto
5. Presencia de frases detonantes

// Fórmula:
nivelTension = (
  (frecuenciaAgresivo * 0.3) +
  (escaladaEmocional * 0.25) +
  (reciprocidadNegativa * 0.25) +
  (lenguajeAbsoluto * 0​.1) +
  (frasesDetonantes * 0.1)
) * 100
```

---

### User Profile Service (`userProfileService.ts`)

**Responsabilidad:** Gestión de perfiles y tendencias.

**Almacenamiento:**

```typescript
// In-memory Maps
const perfilesUsuarios = new Map<string, PerfilUsuario>();
const historiales = new Map<string, ResultadoAnalisis[]>();
```

**Métodos principales:**

```typescript
class ServicioPerfilUsuario {
  obtenerPerfil(usuarioId: string): { perfil: PerfilUsuario; insights: string[] }
  actualizarPerfilConAnalisis(usuarioId: string, analisis: ResultadoAnalisis): void
  obtenerHistorial(usuarioId: string, limite: number): ResultadoAnalisis[]
  
  private calcularTendencias(historial: ResultadoAnalisis[]): Tendencias
  private generarInsights(perfil: PerfilUsuario): string[]
}
```

**Cálculo de tendencias:**

```typescript
// Tendencias de tono
tonosPredominantes = {
  agresivo: (mensajesAgresivos / total) * 100,
  pasivo: (mensajesPasivos / total) * 100,
  asertivo: (mensajesAsertivos / total) * 100
}

// Claridad promedio
claridadPromedio = sum(claridades) / historial.length

// Evolución temporal
evolucion = historial
  .groupBy(mes)
  .map(grupo => ({
    fecha: mes,
    claridadPromedio: avg(grupo.claridades),
    tonoAsertivoPorcentaje: (asertivos / total) * 100
  }))
```

---

### Gamification Service (`gamificationService.ts`)

**Responsabilidad:** Sistema de ejercicios y recompensas.

**Almacenamiento:**

```typescript
const datosGamificacion = new Map<string, DatosGamificacion>();
const ejerciciosDisponibles: Ejercicio[] = [...];
```

**Sistema de puntos:**

```typescript
// Puntos por ejercicio
facil: 15-20 puntos
medio: 25-35 puntos
dificil: 40-50 puntos

// Niveles
nivel = Math.floor(puntosTotales / 100) + 1
puntosParaSiguiente = (nivel * 100) - puntosTotales

// Logros
logros = [
  { nombre: "Primer Mensaje", requisito: "1 análisis" },
  { nombre: "Comunicador", requisito: "10 análisis" },
  { nombre: "Experto en Claridad", requisito: "Promedio 80%+" },
  // ... 25+ logros
]
```

**Evaluación de respuestas:**

```typescript
function evaluarRespuesta(ejercicio: Ejercicio, respuesta: string): Resultado {
  // 1. Analizar respuesta con TextAnalyzer
  const analisis = analizadorTexto.analizarTexto(respuesta);
  
  // 2. Verificar criterios según tipo
  switch (ejercicio.tipo) {
    case 'convertir_agresivo':
      return evaluarTonoAsertivo(analisis);
    case 'mejorar_vago':
      return evaluarClaridad(analisis);
    case 'responder_tenso':
      return evaluarRespuestaConstructiva(analisis);
  }
  
  // 3. Generar feedback
  return {
    correcto: criteriosCumplidos,
    puntuacion: calcularpuntuacion(),
    feedback: generarFeedback(),
    mejoras: sugerirMejoras()
  };
}
```

---

## ✅ Validación

### Schemas Zod

Todos los requests son validados con Zod antes de llegar al controller.

**Schema de análisis de texto:**

```typescript
const schemaAnalisisTexto = z.object({
  texto: z.string()
    .min(1, 'El texto no puede estar vacío')
    .max(5000, 'El texto es demasiado largo'),
  usuarioId: z.string().optional()
});
```

**Schema de conversación:**

```typescript
const mensajeSchema = z.object({
  emisor: z.string(),
  texto: z.string().min(1),
  timestamp: z.string().datetime().optional().or(z.date().optional())
});

const schemaAnalisisConversacion = z.object({
  mensajes: z.array(mensajeSchema)
    .min(1, 'Debe haber al menos un mensaje'),
  usuarioId: z.string().optional()
});
```

**Middleware de validación:**

```typescript
function validar(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: true,
          mensaje: 'Error de validación',
          detalles: error.errors.map(e => ({
            campo: e.path.join('.'),
            mensaje: e.message
          }))
        });
      }
      next(error);
    }
  };
}
```

**Errores de validación:**

```json
{
  "error": true,
  "mensaje": "Error de validación",
  "detalles": [
    {
      "campo": "texto",
      "mensaje": "El texto es demasiado largo"
    }
  ]
}
```

---

## 🧪 Testing

### Estructura de Tests (Propuesta)

```
backend/
├── tests/
│   ├── unit/
│   │   ├── textAnalyzer.test.ts
│   │   ├── textRewriter.test.ts
│   │   └── conversationAnalyzer.test.ts
│   ├── integration/
│   │   ├── api.test.ts
│   │   └── validation.test.ts
│   └── fixtures/
│       └── sampleTexts.ts
```

### Tests Unitarios (Ejemplo)

```typescript
describe('TextAnalyzer', () => {
  describe('analizarTono', () => {
    it('debe detectar tono agresivo', () => {
      const texto = '¡NUNCA haces nada bien!';
      const resultado = analizador.analizarTexto(texto);
      
      expect(resultado.tono.tipo).toBe('agresivo');
      expect(resultado.tono.confianza).toBe('alto');
      expect(resultado.tono.puntuacion).toBeGreaterThan(70);
    });
    
    it('debe detectar tono asertivo', () => {
      const texto = 'Necesito que esto esté listo para el viernes a las 3pm';
      const resultado = analizador.analizarTexto(texto);
      
      expect(resultado.tono.tipo).toBe('asertivo');
    });
  });
  
  describe('detectarFrasesProblematicas', () => {
    it('debe detectar palabras absolutas', () => {
      const texto = 'Siempre llegas tarde';
      const resultado = analizador.analizarTexto(texto);
      
      const tieneAbsolutos = resultado.frasesProblematicas
        .some(f => f.tipo === 'agresiva');
      
      expect(tieneAbsolutos).toBe(true);
    });
  });
});
```

### Tests de Integración (Ejemplo)

```typescript
describe('API /api/analyze', () => {
  it('debe analizar texto correctamente', async () => {
    const response = await request(app)
      .post('/api/analyze')
      .send({ texto: 'Hola, ¿cómo estás?' })
      .expect(200);
    
    expect(response.body.exito).toBe(true);
    expect(response.body.datos).toHaveProperty('id');
    expect(response.body.datos).toHaveProperty('tono');
  });
  
  it('debe rechazar texto vacío', async () => {
    const response = await request(app)
      .post('/api/analyze')
      .send({ texto: '' })
      .expect(400);
    
    expect(response.body.error).toBe(true);
  });
});
```

### Ejecutar Tests

```bash
# Instalar dependencias de testing
npm install --save-dev jest @types/jest ts-jest supertest @types/supertest

# Ejecutar tests
npm test

# Con coverage
npm run test:coverage
```

---

## 🔒 Seguridad

### Validación de Entrada

- Todos los inputs son validados con Zod
- Límites de longitud para prevenir DoS
- Sanitización de caracteres especiales

### CORS

```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
```

### Rate Limiting (Propuesto)

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // límite de requests
});

app.use('/api/', limiter);
```

---

## 📊 Logging

### Sistema de Logs

```typescript
// Middleware de logging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Error logging
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  console.error(err.stack);
  res.status(500).json({ error: true, mensaje: 'Error interno del servidor' });
});
```

---

## 🚀 Deployment

### Build para Producción

```bash
npm run build
```

Genera archivos en `dist/`

### Ejecutar en Producción

```bash
npm start
```

### Variables de Entorno Recomendadas

```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://tu-frontend.com
```

---

## 📈 Performance

### Optimizaciones Actuales

- Análisis heurístico (sin ML) - rápido
- Caché de ejercicios en memoria
- Respuestas síncronas

### Métricas Típicas

- Análisis de texto: ~10-50ms
- Análisis de conversación: ~50-200ms
- Request total: <300ms

---

## 🔄 Futuras Mejoras

### Base de Datos

Migrar de Maps a PostgreSQL/MongoDB:

```typescript
// Actual
const perfiles = new Map<string, PerfilUsuario>();

// Futuro
const perfil = await db.perfiles.findOne({ usuarioId });
```

### Caché

Implementar Redis para análisis frecuentes:

```typescript
const cached = await redis.get(`analisis:${hash(texto)}`);
if (cached) return JSON.parse(cached);
```

### Machine Learning

Integrar modelos de NLP:
- Sentiment analysis con transformers
- Named Entity Recognition
- Detección de sarcasmo

---

## 🛠️ Troubleshooting

### Puerto ya en uso

```bash
# Cambiar puerto
PORT=3000 npm run dev
```

### TypeScript errors

```bash
# Limpiar y reinstalar
rm -rf node_modules dist
npm install
npm run build
```

### Imports no encontrados

Verificar `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

---

## 📞 Soporte

Para issues técnicos, consulta:
- GitHub Issues
- Documentación de TypeScript
- Documentación de Express

---

**¡Backend listo para desarrollar! 🚀**
