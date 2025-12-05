/**
 * CommuniCheck - Tipos del Frontend
 * 
 * Tipos TypeScript que coinciden con el backend
 */

// ========================================
// TIPOS BASE
// ========================================

export type TipoTono = 'agresivo' | 'pasivo' | 'asertivo';
export type TipoEstilo = 'formal' | 'informal' | 'tecnico' | 'coloquial';
export type TipoEmocion = 'alegria' | 'tristeza' | 'enojo' | 'miedo' | 'neutral' | 'sorpresa';
export type TipoIntencion = 'pregunta' | 'queja' | 'propuesta' | 'orden' | 'disculpa' | 'agradecimiento';
export type NivelConfianza = 'bajo' | 'medio' | 'alto';

// ========================================
// INTERFACES DE ANÁLISIS
// ========================================

export interface FraseProblematica {
    texto: string;
    inicio: number;
    fin: number;
    tipo: 'ambigua' | 'agresiva' | 'poco_clara' | 'negativa';
    explicacion: string;
    sugerencia?: string;
}

export interface AnalisisTono {
    tipo: TipoTono;
    confianza: NivelConfianza;
    puntuacion: number;
    razonamiento: string;
}

export interface AnalisisEstilo {
    tipo: TipoEstilo;
    confianza: NivelConfianza;
    puntuacion: number;
    caracteristicas: string[];
}

export interface AnalisisEmocion {
    emocionPrincipal: TipoEmocion;
    distribucion: Record<TipoEmocion, number>;
    intensidad: number;
    valencia: 'positiva' | 'negativa' | 'neutral';
}

export interface AnalisisClaridad {
    puntuacion: number;
    problemas: string[];
    sugerencias: string[];
}

export interface AnalisisIntencion {
    intencionPrincipal: TipoIntencion;
    intencionesSecundarias: TipoIntencion[];
    confianza: NivelConfianza;
}

export interface ResultadoAnalisis {
    id: string;
    textoOriginal: string;
    timestamp: string | Date;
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

// ========================================
// INTERFACES DE REESCRITURA
// ========================================

export interface VariacionReescritura {
    tipo: 'clara' | 'asertiva' | 'formal' | 'informal' | 'profesional';
    texto: string;
    cambios: string[];
    explicacion: string;
}

export interface ResultadoReescritura {
    analisisId: string;
    variaciones: VariacionReescritura[];
    timestamp: string | Date;
}

// ========================================
// INTERFACES PERFIL
// ========================================

export interface PerfilUsuario {
    usuarioId: string;
    nombre?: string;
    tendencias: {
        tonosPredominantes: Record<TipoTono, number>;
        estilosPredominantes: Record<TipoEstilo, number>;
        emocionesComunes: Record<TipoEmocion, number>;
        claridadPromedio: number;
        formalidadPromedio: number;
    };
    evolucion: {
        fecha: string | Date;
        claridadPromedio: number;
        tonoAsertivoPorcentaje: number;
        emocionPositivaPorcentaje: number;
    }[];
    totalAnalisis: number;
    ultimoAnalisis?: string | Date;
    estadisticas: {
        mejorClaridad: number;
        peorClaridad: number;
        textoMasLargo: number;
        textoMasCorto: number;
    };
}

// ========================================
// INTERFACES GAMIFICACIÓN
// ========================================

export interface Logro {
    id: string;
    nombre: string;
    descripcion: string;
    icono: string;
    desbloqueado: boolean;
    fechaDesbloqueo?: string | Date;
    requisito: string;
}

export interface DatosGamificacion {
    usuarioId: string;
    puntos: number;
    nivel: number;
    puntosParaSiguienteNivel: number;
    logros: Logro[];
    racha: number;
    ejerciciosCompletados: number;
    mejoras: {
        mejoraTono: number;
        mejoraClaridad: number;
    };
}

export interface Ejercicio {
    id: string;
    tipo: 'convertir_agresivo' | 'mejorar_vago' | 'responder_tenso';
    instruccion: string;
    textoOriginal: string;
    respuestaCorrecta?: string;
    pistas: string[];
    puntos: number;
    dificultad: 'facil' | 'medio' | 'dificil';
}

// ========================================
// RESPONSES API
// ========================================

export interface ResponseExito<T> {
    exito: boolean;
    datos: T;
}

export interface ResponseError {
    error: boolean;
    mensaje: string;
    detalles?: any;
}

// ========================================
// INTERFACES CONVERSACIÓN
// ========================================

export interface Mensaje {
    id?: string;
    autor?: string;
    emisor: string;
    texto: string;
    timestamp: string | Date;
}

export interface AnalisisTension {
    nivelTension: number;
    frasesDetonantes: FraseProblematica[];
    momentosCriticos: number[];
}

export interface ResultadoAnalisisConversacion {
    id: string;
    mensajes: Mensaje[];
    analisisPorMensaje: ResultadoAnalisis[];
    tension: AnalisisTension;
    respuestaSugerida: string;
    explicacion: string;
    timestamp: string | Date;
}
