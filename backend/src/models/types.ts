/**
 * CommuniCheck - Tipos y Modelos de Datos
 * 
 * Este archivo contiene todas las interfaces y tipos TypeScript
 * utilizados a lo largo de la aplicación para el análisis de comunicación.
 */

// ========================================
// TIPOS BASE
// ========================================

/**
 * Tipos de tono detectados en el texto
 */
export type TipoTono = 'agresivo' | 'pasivo' | 'asertivo';

/**
 * Tipos de estilo de comunicación
 */
export type TipoEstilo = 'formal' | 'informal' | 'tecnico' | 'coloquial';

/**
 * Tipos de emociones detectables
 */
export type TipoEmocion = 'alegria' | 'tristeza' | 'enojo' | 'miedo' | 'neutral' | 'sorpresa';

/**
 * Tipos de intención comunicativa
 */
export type TipoIntencion = 'pregunta' | 'queja' | 'propuesta' | 'orden' | 'disculpa' | 'agradecimiento';

/**
 * Niveles de confianza para las detecciones
 */
export type NivelConfianza = 'bajo' | 'medio' | 'alto';

// ========================================
// INTERFACES DE ANÁLISIS
// ========================================

/**
 * Palabra o frase problemática detectada en el texto
 */
export interface FraseProblematica {
    texto: string;           // La frase o palabra problemática
    inicio: number;          // Posición de inicio en el texto original
    fin: number;             // Posición de fin
    tipo: 'ambigua' | 'agresiva' | 'poco_clara' | 'negativa';
    explicacion: string;     // Por qué es problemática
    sugerencia?: string;     // Sugerencia de corrección
}

/**
 * Resultado del análisis de tono
 */
export interface AnalisisTono {
    tipo: TipoTono;
    confianza: NivelConfianza;
    puntuacion: number;      // 0-100
    razonamiento: string;    // Explicación de por qué se detectó este tono
}

/**
 * Resultado del análisis de estilo
 */
export interface AnalisisEstilo {
    tipo: TipoEstilo;
    confianza: NivelConfianza;
    puntuacion: number;      // 0-100
    caracteristicas: string[]; // Características específicas detectadas
}

/**
 * Resultado del análisis emocional
 */
export interface AnalisisEmocion {
    emocionPrincipal: TipoEmocion;
    distribucion: Record<TipoEmocion, number>; // Distribución porcentual de emociones
    intensidad: number;      // 0-100
    valencia: 'positiva' | 'negativa' | 'neutral'; // Polaridad emocional general
}

/**
 * Resultado del análisis de claridad
 */
export interface AnalisisClaridad {
    puntuacion: number;      // 0-100 (más alto = más claro)
    problemas: string[];     // Lista de problemas de claridad
    sugerencias: string[];   // Sugerencias para mejorar claridad
}

/**
 * Resultado del análisis de intención
 */
export interface AnalisisIntencion {
    intencionPrincipal: TipoIntencion;
    intencionesSecundarias: TipoIntencion[];
    confianza: NivelConfianza;
}

/**
 * Resultado completo del análisis de un texto
 */
export interface ResultadoAnalisis {
    id: string;                              // ID único del análisis
    textoOriginal: string;                   // Texto analizado
    timestamp: Date;                         // Fecha y hora del análisis
    tono: AnalisisTono;
    estilo: AnalisisEstilo;
    emocion: AnalisisEmocion;
    claridad: AnalisisClaridad;
    intencion: AnalisisIntencion;
    frasesProblematicas: FraseProblematica[];
    riesgoMalinterpretacion: number;        // 0-100
    consejosPracticos: string[];            // Consejos personalizados
    metadatos: {
        longitudTexto: number;
        cantidadPalabras: number;
        cantidadOraciones: number;
    };
}

// ========================================
// INTERFACES DE REESCRITURA
// ========================================

/**
 * Una variación de reescritura del texto
 */
export interface VariacionReescritura {
    tipo: 'clara' | 'asertiva' | 'formal' | 'informal' | 'profesional';
    texto: string;
    cambios: string[];       // Lista de cambios principales realizados
    explicacion: string;     // Por qué esta versión es mejor para el tipo
}

/**
 * Resultado completo de reescritura
 */
export interface ResultadoReescritura {
    analisisId: string;      // ID del análisis original
    variaciones: VariacionReescritura[];
    timestamp: Date;
}

// ========================================
// INTERFACES DE CONVERSACIÓN
// ========================================

/**
 * Un mensaje dentro de una conversación
 */
export interface Mensaje {
    emisor: string;          // Identificador del emisor (ej: "A", "B", "usuario", "otro")
    texto: string;
    timestamp?: Date;
}

/**
 * Análisis de tensión en una conversación
 */
export interface AnalisisTension {
    nivelTension: number;    // 0-100
    frasesDetonantes: FraseProblematica[];
    momentosCriticos: number[]; // Índices de los mensajes más tensos
}

/**
 * Resultado del análisis de conversación
 */
export interface ResultadoAnalisisConversacion {
    id: string;
    mensajes: Mensaje[];
    analisisPorMensaje: ResultadoAnalisis[];
    tension: AnalisisTension;
    respuestaSugerida: string;
    explicacion: string;     // Por qué se sugiere esa respuesta
    timestamp: Date;
}

// ========================================
// INTERFACES DE PERFIL DE USUARIO
// ========================================

/**
 * Tendencias comunicacionales del usuario
 */
export interface TendenciasComunicacion {
    tonosPredominantes: Record<TipoTono, number>;    // Frecuencia de cada tono
    estilosPredominantes: Record<TipoEstilo, number>; // Frecuencia de cada estilo
    emocionesComunes: Record<TipoEmocion, number>;    // Frecuencia de emociones
    claridadPromedio: number;                         // Claridad promedio
    formalidadPromedio: number;                       // Nivel de formalidad (0-100)
}

/**
 * Evolución temporal de la comunicación
 */
export interface EvolucionTemporal {
    fecha: Date;
    claridadPromedio: number;
    tonoAsertivoPorcentaje: number;
    emocionPositivaPorcentaje: number;
}

/**
 * Perfil completo de comunicación del usuario
 */
export interface PerfilUsuario {
    usuarioId: string;
    nombre?: string;
    tendencias: TendenciasComunicacion;
    evolucion: EvolucionTemporal[];
    totalAnalisis: number;
    ultimoAnalisis?: Date;
    estadisticas: {
        mejorClaridad: number;
        peorClaridad: number;
        textoMasLargo: number;
        textoMasCorto: number;
    };
}

// ========================================
// INTERFACES DE GAMIFICACIÓN
// ========================================

/**
 * Un logro desbloqueado
 */
export interface Logro {
    id: string;
    nombre: string;
    descripcion: string;
    icono: string;           // Emoji o identificador de icono
    desbloqueado: boolean;
    fechaDesbloqueo?: Date;
    requisito: string;       // Descripción del requisito
}

/**
 * Datos de gamificación del usuario
 */
export interface DatosGamificacion {
    usuarioId: string;
    puntos: number;
    nivel: number;
    puntosParaSiguienteNivel: number;
    logros: Logro[];
    racha: number;           // Días consecutivos de uso
    ejerciciosCompletados: number;
    mejoras: {
        mejoraTono: number;    // Porcentaje de mejora en asertividad
        mejoraClaridad: number; // Porcentaje de mejora en claridad
    };
}

/**
 * Un ejercicio de entrenamiento
 */
export interface Ejercicio {
    id: string;
    tipo: 'convertir_agresivo' | 'mejorar_vago' | 'responder_tenso';
    instruccion: string;
    textoOriginal: string;
    respuestaCorrecta?: string; // Puede ser null para ejercicios abiertos
    pistas: string[];
    puntos: number;
    dificultad: 'facil' | 'medio' | 'dificil';
}

/**
 * Resultado de un ejercicio completado
 */
export interface ResultadoEjercicio {
    ejercicioId: string;
    usuarioId: string;
    respuestaUsuario: string;
    correcto: boolean;
    puntosGanados: number;
    feedback: string;
    timestamp: Date;
}

// ========================================
// TIPOS DE REQUEST/RESPONSE API
// ========================================

/**
 * Request para analizar un texto
 */
export interface RequestAnalisis {
    texto: string;
    usuarioId?: string;      // Opcional para tracking
}

/**
 * Request para obtener reescrituras
 */
export interface RequestReescritura {
    texto: string;
    analisisId?: string;     // Opcional si ya se analizó antes
}

/**
 * Request para analizar conversación
 */
export interface RequestAnalisisConversacion {
    mensajes: Mensaje[];
    usuarioId?: string;
}

/**
 * Request para ejercicio de entrenamiento
 */
export interface RequestEjercicio {
    ejercicioId: string;
    usuarioId: string;
    respuesta: string;
}

/**
 * Response genérica de error
 */
export interface ResponseError {
    error: boolean;
    mensaje: string;
    codigo?: string;
}

/**
 * Response exitosa genérica
 */
export interface ResponseExito<T> {
    exito: boolean;
    datos: T;
}
