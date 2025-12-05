/**
 * CommuniCheck - Rutas de API
 * 
 * Define todos los endpoints de la API REST
 */

import { Router } from 'express';
import * as analysisController from '../controllers/analysisController';
import * as profileController from '../controllers/profileController';
import * as conversationController from '../controllers/conversationController';
import * as gamificationController from '../controllers/gamificationController';
import {
    validar,
    schemaAnalisisTexto,
    schemaReescritura,
    schemaAnalisisConversacion,
    schemaEjercicio
} from '../middleware/validation';

const router = Router();

// ========================================
// RUTAS DE ANÁLISIS DE TEXTO
// ========================================

/**
 * POST /api/analyze
 * Analiza un texto individual
 */
router.post(
    '/analyze',
    validar(schemaAnalisisTexto),
    analysisController.analizarTexto
);

/**
 * POST /api/rewrite
 * Genera variaciones de reescritura
 */
router.post(
    '/rewrite',
    validar(schemaReescritura),
    analysisController.reescribirTexto
);

// ========================================
// RUTAS DE PERFIL DE USUARIO
// ========================================

/**
 * GET /api/profile/:usuarioId
 * Obtiene perfil de comunicación del usuario
 */
router.get(
    '/profile/:usuarioId',
    profileController.obtenerPerfil
);

/**
 * GET /api/profile/:usuarioId/historial
 * Obtiene historial de análisis
 */
router.get(
    '/profile/:usuarioId/historial',
    profileController.obtenerHistorial
);

// ========================================
// RUTAS DE CONVERSACIÓN
// ========================================

/**
 * POST /api/conversation/analyze
 * Analiza una conversación completa
 */
router.post(
    '/conversation/analyze',
    validar(schemaAnalisisConversacion),
    conversationController.analizarConversacion
);

// ========================================
// RUTAS DE GAMIFICACIÓN
// ========================================

/**
 * GET /api/gamification/:usuarioId
 * Obtiene datos de gamificación (puntos, nivel, logros)
 */
router.get(
    '/gamification/:usuarioId',
    gamificationController.obtenerDatosGamificacion
);

// ========================================
// RUTAS DE ENTRENAMIENTO
// ========================================

/**
 * GET /api/training/exercise/random
 * Obtiene un ejercicio aleatorio
 */
router.get(
    '/training/exercise/random',
    gamificationController.obtenerEjercicioAleatorio
);

/**
 * GET /api/training/exercises/:tipo
 * Obtiene ejercicios por tipo
 */
router.get(
    '/training/exercises/:tipo',
    gamificationController.obtenerEjerciciosPorTipo
);

/**
 * POST /api/training/exercise
 * Envía respuesta a un ejercicio
 */
router.post(
    '/training/exercise',
    validar(schemaEjercicio),
    gamificationController.procesarEjercicio
);

// ========================================
// RUTA DE HEALTH CHECK
// ========================================

/**
 * GET /api/health
 * Verifica que el servidor esté funcionando
 */
router.get('/health', (req, res) => {
    res.json({
        exito: true,
        mensaje: 'CommuniCheck API está funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

export default router;
