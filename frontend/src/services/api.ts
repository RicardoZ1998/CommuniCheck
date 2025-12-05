/**
 * CommuniCheck - Cliente API
 * 
 * Servicio para comunicarse con el backend
 */

import axios, { AxiosInstance } from 'axios';
import type {
    ResultadoAnalisis,
    ResultadoReescritura,
    PerfilUsuario,
    DatosGamificacion,
    Ejercicio,
    ResponseExito,
    Mensaje,
    ResultadoAnalisisConversacion
} from '../types';

// Configuración base de axios
const apiClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor para logging (development)
apiClient.interceptors.request.use(
    (config) => {
        console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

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

// ========================================
// SERVICIOS DE ANÁLISIS
// ========================================

/**
 * Analiza un texto
 */
export async function analizarTexto(
    texto: string,
    usuarioId?: string
): Promise<ResultadoAnalisis> {
    const response = await apiClient.post<ResponseExito<ResultadoAnalisis>>('/analyze', {
        texto,
        usuarioId
    });
    return response.data.datos;
}

/**
 * Obtiene reescrituras de un texto
 */
export async function reescribirTexto(
    texto: string,
    analisisId?: string
): Promise<ResultadoReescritura> {
    const response = await apiClient.post<ResponseExito<ResultadoReescritura>>('/rewrite', {
        texto,
        analisisId
    });
    return response.data.datos;
}

// ========================================
// SERVICIOS DE PERFIL
// ========================================

/**
 * Obtiene el perfil de un usuario
 */
export async function obtenerPerfil(usuarioId: string): Promise<{
    perfil: PerfilUsuario;
    insights: string[];
}> {
    const response = await apiClient.get<ResponseExito<{
        perfil: PerfilUsuario;
        insights: string[];
    }>>(`/profile/${usuarioId}`);
    return response.data.datos;
}

// Alias para compatibilidad
export const obtenerPerfilUsuario = obtenerPerfil;

/**
 * Obtiene el historial de análisis
 */
export async function obtenerHistorial(
    usuarioId: string,
    limite: number = 10
): Promise<ResultadoAnalisis[]> {
    const response = await apiClient.get<ResponseExito<ResultadoAnalisis[]>>(
        `/profile/${usuarioId}/historial`,
        { params: { limite } }
    );
    return response.data.datos;
}

// ========================================
// SERVICIOS DE GAMIFICACIÓN
// ========================================

/**
 * Obtiene datos de gamificación
 */
export async function obtenerGamificacion(usuarioId: string): Promise<DatosGamificacion> {
    const response = await apiClient.get<ResponseExito<DatosGamificacion>>(
        `/gamification/${usuarioId}`
    );
    return response.data.datos;
}

/**
 * Obtiene un ejercicio aleatorio
 */
export async function obtenerEjercicioAleatorio(): Promise<Ejercicio> {
    const response = await apiClient.get<ResponseExito<Ejercicio>>(
        '/training/exercise/random'
    );
    return response.data.datos;
}

/**
 * Procesa la respuesta de un ejercicio
 */
export async function enviarRespuestaEjercicio(
    ejercicioId: string,
    usuarioId: string,
    respuesta: string
): Promise<{
    resultado: any;
    gamificacion: DatosGamificacion;
}> {
    const response = await apiClient.post<ResponseExito<{
        resultado: any;
        gamificacion: DatosGamificacion;
    }>>('/training/exercise', {
        ejercicioId,
        usuarioId,
        respuesta
    });
    return response.data.datos;
}

// ========================================
// HEALTH CHECK
// ========================================

/**
 * Verifica que el servidor esté funcionando
 */
export async function healthCheck(): Promise<boolean> {
    try {
        const response = await apiClient.get('/health');
        return response.status === 200;
    } catch (error) {
        return false;
    }
}

// ========================================
// SERVICIOS DE CONVERSACIÓN
// ========================================

/**
 * Analiza una conversación completa
 */
export async function analizarConversacion(
    mensajes: Mensaje[],
    usuarioId?: string
): Promise<ResultadoAnalisisConversacion> {
    const response = await apiClient.post<ResponseExito<ResultadoAnalisisConversacion>>(
        '/conversation/analyze',
        { mensajes, usuarioId }
    );
    return response.data.datos;
}

export default {
    analizarTexto,
    reescribirTexto,
    obtenerPerfil,
    obtenerHistorial,
    obtenerGamificacion,
    obtenerEjercicioAleatorio,
    enviarRespuestaEjercicio,
    healthCheck
};
