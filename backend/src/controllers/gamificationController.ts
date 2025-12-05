/**
 * CommuniCheck - Controlador de Gamificación
 * 
 * Maneja las peticiones relacionadas con gamificación y entrenamiento
 */

import { Request, Response } from 'express';
import { servicioGamificacion } from '../services/gamification/gamificationService';

/**
 * GET /api/gamification/:usuarioId
 * Obtiene los datos de gamificación de un usuario
 */
export async function obtenerDatosGamificacion(req: Request, res: Response) {
    try {
        const { usuarioId } = req.params;

        const datos = servicioGamificacion.obtenerDatos(usuarioId);

        res.json({
            exito: true,
            datos
        });
    } catch (error) {
        console.error('Error al obtener datos de gamificación:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al obtener datos de gamificación'
        });
    }
}

/**
 * GET /api/training/exercise/random
 * Obtiene un ejercicio aleatorio
 */
export async function obtenerEjercicioAleatorio(req: Request, res: Response) {
    try {
        const ejercicio = servicioGamificacion.obtenerEjercicioAleatorio();

        res.json({
            exito: true,
            datos: ejercicio
        });
    } catch (error) {
        console.error('Error al obtener ejercicio:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al obtener ejercicio'
        });
    }
}

/**
 * GET /api/training/exercises/:tipo
 * Obtiene ejercicios por tipo
 */
export async function obtenerEjerciciosPorTipo(req: Request, res: Response) {
    try {
        const { tipo } = req.params;

        const ejercicios = servicioGamificacion.obtenerEjerciciosPorTipo(
            tipo as any
        );

        res.json({
            exito: true,
            datos: ejercicios
        });
    } catch (error) {
        console.error('Error al obtener ejercicios:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al obtener ejercicios'
        });
    }
}

/**
 * POST /api/training/exercise
 * Procesa la respuesta de un ejercicio
 */
export async function procesarEjercicio(req: Request, res: Response) {
    try {
        const { ejercicioId, usuarioId, respuesta } = req.body;

        const resultado = servicioGamificacion.procesarEjercicio(
            ejercicioId,
            usuarioId,
            respuesta
        );

        // Obtener datos actualizados de gamificación
        const datosActualizados = servicioGamificacion.obtenerDatos(usuarioId);

        res.json({
            exito: true,
            datos: {
                resultado,
                gamificacion: datosActualizados
            }
        });
    } catch (error) {
        console.error('Error al procesar ejercicio:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al procesar ejercicio'
        });
    }
}
