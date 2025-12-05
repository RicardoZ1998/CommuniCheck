/**
 * CommuniCheck - Controlador de Perfil de Usuario
 * 
 * Maneja las peticiones relacionadas con perfiles de usuario
 */

import { Request, Response } from 'express';
import { servicioPerfilUsuario } from '../services/profile/userProfileService';

/**
 * GET /api/profile/:usuarioId
 * Obtiene el perfil de comunicación de un usuario
 */
export async function obtenerPerfil(req: Request, res: Response) {
    try {
        const { usuarioId } = req.params;

        const perfil = servicioPerfilUsuario.obtenerPerfil(usuarioId);
        const insights = servicioPerfilUsuario.generarInsights(usuarioId);

        res.json({
            exito: true,
            datos: {
                perfil,
                insights
            }
        });
    } catch (error) {
        console.error('Error al obtener perfil:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al obtener el perfil'
        });
    }
}

/**
 * GET /api/profile/:usuarioId/historial
 * Obtiene el historial de análisis de un usuario
 */
export async function obtenerHistorial(req: Request, res: Response) {
    try {
        const { usuarioId } = req.params;
        const limite = parseInt(req.query.limite as string) || 10;

        const historial = servicioPerfilUsuario.obtenerHistorial(usuarioId, limite);

        res.json({
            exito: true,
            datos: historial
        });
    } catch (error) {
        console.error('Error al obtener historial:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al obtener el historial'
        });
    }
}
