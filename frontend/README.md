# CommuniCheck Frontend ⚛️

Documentación técnica completa de la aplicación frontend de CommuniCheck.

---

## 📋 Tabla de Contenidos

- [Arquitectura](#arquitectura)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Configuración](#configuración)
- [Componentes](#componentes)
- [Servicios](#servicios)
- [Estilos y Diseño](#estilos-y-diseño)
- [Estado y Hooks](#estado-y-hooks)
- [Build y Deploy](#build-y-deploy)

---

## 🏗️ Arquitectura

### Stack Tecnológico

- **Framework:** React 18
- **Lenguaje:** TypeScript
- **Build Tool:** Vite
- **Estilos:** TailwindCSS + CSS personalizado
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Routing:** Single Page (sin router)

### Patrón de Diseño

```
Component → Service (API) → Backend
     ↓
  State Hook
     ↓
  Re-render
```

**Flujo de datos:**
1. Usuario interactúa con componente
2. Componente llama servicio API
3. Servicio hace request HTTP
4. Response actualiza estado
5. Componente re-renderiza con nuevos datos

---

## 📁 Estructura del Proyecto

```
frontend/
├── public/              # Archivos estáticos
├── src/
│   ├── main.tsx        # Entry point
│   ├── App.tsx         # Componente raíz y navegación
│   ├── components/     # Componentes React
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   └── Card.tsx
│   │   ├── analysis/
│   │   │   └── TextAnalyzer.tsx
│   │   ├── dashboard/
│   │   │   └── EmotionalDashboard.tsx
│   │   ├── conversation/
│   │   │   └── ConversationMode.tsx
│   │   ├── profile/
│   │   │   └── UserProfile.tsx
│   │   ├── training/
│   │   │   └── MicroCoach.tsx
│   │   └── layout/
│   │       └── Header.tsx
│   ├── services/
│   │   └── api.ts      # Cliente HTTP
│   ├── types/
│   │   └── index.ts    # Definiciones TypeScript
│   └── styles/
│       └── index.css   # Estilos globales
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

---

## ⚙️ Configuración

### Instalación

```bash
cd frontend
npm install
```

### Variables de Entorno

Crear `.env` en la raíz del frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

### Scripts Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

---

## Configuración de Vite

**vite.config.ts:**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default define Config({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
```

**Características:**
- Hot Module Replacement (HMR)
- Proxy para evitar CORS en desarrollo
- Source maps para debugging
- Optimización automática en build

---

## 🎨 Configuración de TailwindCSS

**tailwind.config.js:**

```javascript
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          // ... custom colors
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    }
  },
  plugins: []
};
```

**Utilidades personalizadas:**
- `.card` - Contenedor con glassmorphism
- `.gradient-text` - Texto con gradiente
- `.fade-in` - Animación de entrada
- `.glassmorphism` - Efecto de vidrio

---

## 🧩 Componentes

### App.tsx (Componente Raíz)

**Responsabilidades:**
- Gestión de navegación
- Estado global de vista actual
- Usuario demo

```typescript
function App() {
  const [vistaActual, setVistaActual] = useState<Vista>('analisis');
  
  return (
    <div>
      <Header vistaActual={vistaActual} setVista={setVistaActual} />
      <main>
        {vistaActual === 'analisis' && <TextAnalyzer />}
        {vistaActual === 'dashboard' && <EmotionalDashboard />}
        {/* ... otras vistas */}
      </main>
    </div>
  );
}
```

**Tipo Vista:**
```typescript
type Vista = 'analisis' | 'dashboard' | 'conversacion' | 'entrenamiento' | 'perfil';
```

---

### Layout Components

#### Header.tsx

**Props:**
```typescript
interface HeaderProps {
  vistaActual: Vista;
  setVista: (vista: Vista) => void;
}
```

**Características:**
- Navegación responsive
- Dark mode toggle
- Mobile menu (hamburger)
- Íconos de Lucide React

**Estructura:**
```tsx
<header className="sticky top-0 glassmorphism">
  <div className="container">
    <nav>
      <Logo />
      <NavLinks />
      <DarkModeToggle />
      <MobileMenu />
    </nav>
  </div>
</header>
```

**Dark Mode Implementation:**
```typescript
const toggleDarkMode = () => {
  if (document.documentElement.classList.contains('dark')) {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
};

// Cargar preferencia al montar
useEffect(() => {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  }
}, []);
```

---

### Common Components

#### Button.tsx

**Props:**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}
```

**Variantes:**
```css
primary: bg-blue-600 hover:bg-blue-700 text-white
secondary: bg-gray-200 hover:bg-gray-300 text-gray-900
ghost: bg-transparent hover:bg-gray-100
```

**Uso:**
```tsx
<Button variant="primary" onClick={handleClick}>
  Analizar
</Button>
```

#### Card.tsx

**Props:**
```typescript
interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}
```

**Estilo:**
- Glassmorphism effect
- Sombra suave
- Border radius
- Padding consistente

---

### Feature Components

#### TextAnalyzer.tsx

**Estado:**
```typescript
const [texto, setTexto] = useState('');
const [resultado, setResultado] = useState<ResultadoAnalisis | null>(null);
const [reescrituras, setReescrituras] = useState<ResultadoReescritura | null>(null);
const [cargando, setCargando] = useState(false);
```

**Flujo:**
```
Usuario escribe texto
    ↓
Click "Analizar"
    ↓
setCargando(true)
    ↓
API call analizarTexto()
    ↓
setResultado(datos)
    ↓
Auto-fetch reescrituras
    ↓
setCargando(false)
    ↓
Renderizar resultados
```

**Características:**
- Textarea con límite de caracteres (5000)
- Contador de caracteres
- Loading state con spinner
- Resultados con badges de colores
- Copy-to-clipboard para reescrituras
- Tabs para diferentes análisis

**Secciones de resultado:**
1. **Tono y Emoción** - Badges con colores
2. **Claridad** - Barra de progreso
3. **Frases Problemáticas** - Lista con iconos
4. **Consejos Prácticos** - Lista numerada
5. **Reescrituras** - Tabs con variaciones

**UI Patterns:**
```tsx
// Badge de tono
<span className={`px-3 py-1 rounded-full ${
  tono === 'agresivo' ? 'bg-red-100 text-red-700' :
  tono === 'pasivo' ? 'bg-blue-100 text-blue-700' :
  'bg-green-100 text-green-700'
}`}>
  {tono}
</span>

// Barra de claridad
<div className="w-full bg-gray-200 rounded-full h-4">
  <div 
    className="h-4 rounded-full bg-green-500"
    style={{ width: `${claridad}%` }}
  />
</div>
```

---

#### EmotionalDashboard.tsx

**Estado:**
```typescript
const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
const [cargando, setCargando] = useState(true);
```

**Datos visualizados:**

1. **Estadísticas rápidas:**
   - Total análisis
   - Claridad promedio
   - Emoción principal

2. **Distribución de tonos:**
   - Barras de progreso por tono
   - Colores distintivos

3. **Emociones frecuentes:**
   - Top 4 emociones
   - Porcentajes

4. **Resumen personalizado:**
   - Insights basados en datos

**Componentes visuales:**
```tsx
// Stat card
<Card>
  <div className="flex items-center">
    <IconWrapper>
      <BarChart3 />
    </IconWrapper>
    <div>
      <p className="text-sm">Total Análisis</p>
      <p className="text-2xl font-bold">{perfil.totalAnalisis}</p>
    </div>
  </div>
</Card>

// Progress bar
<div>
  <div className="flex justify-between">
    <span>Agresivo</span>
    <span>{valor}%</span>
  </div>
  <div className="w-full bg-gray-200 rounded-full h-2">
    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${valor}%` }} />
  </div>
</div>
```

---

#### ConversationMode.tsx

**Estado:**
```typescript
const [textoConversacion, setTextoConversacion] = useState('');
const [resultado, setResultado] = useState<ResultadoAnalisisConversacion | null>(null);
const [cargando, setCargando] = useState(false);
```

**Parser de mensajes:**
```typescript
// Soporta dos formatos:
// 1. "Autor: mensaje" en una línea
// 2. "Autor:" seguido de mensaje en líneas siguientes

for (const linea of lineas) {
  const matchAutor = linea.match(/^(.+):$/);
  if (matchAutor) {
    // Línea de autor
    emisorActual = matchAutor[1].trim();
  } else {
    const matchCompleto = linea.match(/^(.+?):\s*(.+)$/);
    if (matchCompleto) {
      // Formato completo en una línea
      mensajes.push({
        emisor: matchCompleto[1].trim(),
        texto: matchCompleto[2].trim()
      });
    } else {
      // Continuación del mensaje
      textoAcumulado += linea;
    }
  }
}
```

**Visualización de resultados:**

1. **Medidor de tensión:**
   - Porcentaje grande
   - Barra de progreso con colores
   - Niveles: Bajo (verde), Medio (amarillo), Alto (rojo)

2. **Mensajes analizados:**
   - Card por mensaje
   - Emisor destacado
   - Badges de tono y emoción
   - Marcador de momento crítico

3. **Frases detonantes:**
   - Lista con iconos de alerta
   - Explicación por frase

4. **Respuesta sugerida:**
   - Card destacado con ícono de bombilla
   - Texto en cursiva

**Código de niveles de tensión:**
```typescript
const getNivelTensionColor = (nivel: number) => {
  if (nivel >= 70) return 'text-red-600 dark:text-red-400';
  if (nivel >= 40) return 'text-yellow-600 dark:text-yellow-400';
  return 'text-green-600 dark:text-green-400';
};

const getNivelTensionBg = (nivel: number) => {
  if (nivel >= 70) return 'bg-red-100 dark:bg-red-900';
  if (nivel >= 40) return 'bg-yellow-100 dark:bg-yellow-900';
  return 'bg-green-100 dark:bg-green-900';
};
```

---

#### UserProfile.tsx

**Estado:**
```typescript
const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
const [insights, setInsights] = useState<string[]>([]);
const [cargando, setCargando] = useState(true);
```

**Secciones:**

1. **Tendencias de comunicación:**
   - Tonos predominantes (gráfico de barras)
   - Estilos frecuentes
   - Emociones comunes

2. **Estadísticas clave:**
   - Claridad promedio
   - Formalidad promedio
   - Total de análisis

3. **Insights personalizados:**
   - Lista de recomendaciones
   - Áreas de mejora

**Layout:**
```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card title="Tendencias de Tono">
    {/* Barras de progreso */}
  </Card>
  
  <Card title="Distribución Emocional">
    {/* Distributed emotions */}
  </Card>
  
  <Card title="Estadísticas">
    {/* Key metrics */}
  </Card>
  
  <Card title="Insights">
    {/* Recommendations */}
  </Card>
</div>
```

---

#### MicroCoach.tsx

**Estado:**
```typescript
const [ejercicioActual, setEjercicioActual] = useState<Ejercicio | null>(null);
const [respuesta, setRespuesta] = useState('');
const [feedback, setFeedback] = useState<Resultado | null>(null);
const [gamificacion, setGamificacion] = useState<DatosGamificacion | null>(null);
const [cargando, setCargando] = useState(false);
```

**Flujo de ejercicio:**
```
Cargar ejercicio aleatorio
    ↓
Usuario escribe respuesta
    ↓
Click "Enviar"
    ↓
API evalúa respuesta
    ↓
Mostrar feedback + puntos ganados
    ↓
Actualizar gamificación
    ↓
Botón "Siguiente Ejercicio"
```

**Componentes:**

1. **Panel de estadísticas:**
   ```tsx
   <div className="grid grid-cols-3 gap-4">
     <StatCard icon={<Trophy />} label="Puntos" value={puntos} />
     <StatCard icon={<Star />} label="Nivel" value={nivel} />
     <StatCard icon={<Flame />} label="Racha" value={racha} />
   </div>
   ```

2. **Ejercicio:**
   ```tsx
   <Card>
     <h3>{ejercicio.instruccion}</h3>
     <blockquote>{ejercicio.textoOriginal}</blockquote>
     <textarea 
       value={respuesta}
       onChange={e => setRespuesta(e.target.value)}
     />
     <Button onClick={enviarRespuesta}>Enviar</Button>
   </Card>
   ```

3. **Feedback:**
   ```tsx
   <Card className={correcto ? 'border-green-500' : 'border-yellow-500'}>
     <div className="flex items-center">
       {correcto ? <CheckCircle /> : <XCircle />}
       <span>+{puntosGanados} puntos</span>
     </div>
     <p>{feedback}</p>
     <ul>
       {mejoras.map(m => <li>{m}</li>)}
     </ul>
   </Card>
   ```

4. **Logros:**
   ```tsx
   <div className="grid grid-cols-3 gap-3">
     {logros.map(logro => (
       <div className={logro.desbloqueado ? 'opacity-100' : 'opacity-30'}>
         <span className="text-2xl">{logro.icono}</span>
         <p className="text-xs">{logro.nombre}</p>
       </div>
     ))}
   </div>
   ```

---

## 🔌 Servicios

### api.ts

**Cliente Axios:**

```typescript
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});
```

**Interceptors:**

```typescript
// Request logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  }
);

// Response logging y error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('[API Error]', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
```

**Funciones exportadas:**

```typescript
// Análisis
export async function analizarTexto(texto: string, usuarioId?: string): Promise<ResultadoAnalisis>
export async function reescribirTexto(texto: string, analisisId?: string): Promise<ResultadoReescritura>

// Conversación
export async function analizarConversacion(mensajes: any[], usuarioId?: string): Promise<ResultadoAnalisisConversacion>

// Perfil
export async function obtenerPerfil(usuarioId: string): Promise<{perfil: PerfilUsuario; insights: string[]}>
export const obtenerPerfilUsuario = obtenerPerfil; // Alias
export async function obtenerHistorial(usuarioId: string, limite?: number): Promise<ResultadoAnalisis[]>

// Gamificación
export async function obtenerGamificacion(usuarioId: string): Promise<DatosGamificacion>
export async function obtenerEjercicioAleatorio(): Promise<Ejercicio>
export async function enviarRespuestaEjercicio(ejercicioId, usuarioId, respuesta): Promise<{resultado, gamificacion}>

// Health
export async function healthCheck(): Promise<boolean>
```

**Manejo de errores:**

```typescript
try {
  const resultado = await analizarTexto(texto);
  setResultado(resultado);
} catch (error) {
  if (axios.isAxiosError(error)) {
    const mensaje = error.response?.data?.mensaje || 'Error de conexión';
    alert(mensaje);
  } else {
    alert('Error inesperado');
  }
}
```

---

## 🎨 Estilos y Diseño

### Sistema de Colores

**Paleta principal:**
```css
--color-primary: #3b82f6;
--color-secondary: #8b5cf6;
--color-success: #10b981;
--color-warning: #f59e0b;
--color-danger: #ef4444;
--color-neutral: #6b7280;
```

**Dark mode:**
```css
.dark {
  --bg-color: #111827;
  --text-color: #f9fafb;
  --card-bg: rgba(31, 41, 55, 0.5);
}
```

### Glassmorphism

```css
.glassmorphism {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
}

.dark .glassmorphism {
  background: rgba(17, 24, 39, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Animaciones

```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes pulse-soft {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

.animate-pulse-soft {
  animation: pulse-soft 2s ease-in-out infinite;
}
```

### Responsive Design

**Breakpoints (Tailwind):**
```
sm: 640px   - Mobile landscape
md: 768px   - Tablet
lg: 1024px  - Desktop
xl: 1280px  - Large desktop
```

**Patrón común:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols */}
</div>
```

---

## 🪝 Estado y Hooks

### Custom Hooks (Propuestos)

**useAnalysis:**
```typescript
function useAnalysis() {
  const [resultado, setResultado] = useState<ResultadoAnalisis | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const analizar = async (texto: string) => {
    setCargando(true);
    setError(null);
    try {
      const res = await analizarTexto(texto);
      setResultado(res);
    } catch (err) {
      setError('Error al analizar');
    } finally {
      setCargando(false);
    }
  };
  
  return { resultado, cargando, error, analizar };
}
```

**useLocalStorage:**
```typescript
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue] as const;
}
```

### Estado Global (Propuesto)

Para escalar, considerar Context API o Zustand:

```typescript
// UserContext.tsx
const UserContext = createContext<{
  usuarioId: string;
  perfil: PerfilUsuario | null;
  actualizarPerfil: () => void;
} | null>(null);

export function UserProvider({ children }) {
  const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
  
  const actualizarPerfil = async () => {
    const data = await obtenerPerfil(usuarioId);
    setPerfil(data.perfil);
  };
  
  return (
    <UserContext.Provider value={{ usuarioId, perfil, actualizarPerfil }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
```

---

## 🧪 Testing (Propuesto)

### Vitest + React Testing Library

**Instalación:**
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

**Test de componente:**
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
  
  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(onClick).toHaveBeenCalled();
  });
});
```

---

## 🚀 Build y Deploy

### Build para Producción

```bash
npm run build
```

Genera archivos optimizados en `dist/`:
- HTML minificado
- CSS con Tailwind purged
- JS con tree-shaking
- Assets con hashing

### Preview del Build

```bash
npm run preview
```

### Deploy a Netlify

```bash
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Deploy a Vercel

```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Variables de Entorno en Producción

```env
VITE_API_URL=https://api.tudominio.com
```

**Importante:** Las variables deben empezar con `VITE_` para ser expuestas al cliente.

---

## 🔍 Debugging

### React DevTools

1. Instalar extensión de Chrome/Firefox
2. Inspeccionar componentes
3. Ver props y state
4. Profiler para performance

### Vite Dev Server

```bash
# Ver requests de red
npm run dev -- --debug

# Limpiar caché
rm -rf node_modules/.vite
```

### Source Maps

En desarrollo están habilitados por defecto. Para producción:

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    sourcemap: true // o 'hidden' para source maps externos
  }
});
```

---

## ⚡ Optimización

### Code Splitting

Vite lo hace automáticamente. Para lazy loading manual:

```typescript
const TextAnalyzer = lazy(() => import('./components/analysis/TextAnalyzer'));

function App() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <TextAnalyzer />
    </Suspense>
  );
}
```

### Reducir Bundle Size

```bash
# Analizar bundle
npm run build -- --mode=analyze

# Ver qué ocupa más espacio
npx vite-bundle-visualizer
```

**Optimizaciones comunes:**
- Tree-shaking automático con Vite
- Import solo lo necesario de librerías
- Lazy load rutas/componentes pesados
- Comprimir imágenes

### Performance

```typescript
// Memoización
const MemoizedComponent = memo(({ data }) => {
  return <div>{/* expensive render */}</div>;
});

// useCallback para funciones
const handleClick = useCallback(() => {
  // ...
}, [dependencies]);

// useMemo para cálculos pesados
const expensiveValue = useMemo(() => {
  return computeExpensive(data);
}, [data]);
```

---

## 📱 PWA (Propuesto)

### Service Worker

```bash
npm install -D vite-plugin-pwa
```

```typescript
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'CommuniCheck',
        short_name: 'CommCheck',
        theme_color: '#3b82f6',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ]
});
```

---

## 🛠️ Troubleshooting

### Hot Reload no funciona

```bash
# Limpiar caché
rm -rf node_modules/.vite
npm run dev
```

### Errores de TypeScript

```bash
# Verificar configuración
npx tsc --noEmit

# Regenerar tipos
npm run build
```

### Tailwind no aplica estilos

Verificar `tailwind.config.js`:
```javascript
content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}' // Asegurar que incluye todos los archivos
]
```

### CORS en desarrollo

Asegurar proxy en `vite.config.ts`:
```typescript
server: {
  proxy: {
    '/api': 'http://localhost:5000'
  }
}
```

---

## 📚 Recursos

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**¡Frontend listo para desarrollar! ⚛️**
