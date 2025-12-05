/**
 * CommuniCheck - Controlador de Análisis
 * 
 * Maneja las peticiones relacionadas con el análisis de textos
 */

import { Request, Response } from 'express';
import { analizadorTexto } from '../services/analysis/textAnalyzer';
import { reescritorTexto } from '../services/rewrite/textRewriter';
import { servicioPerfilUsuario } from '../services/profile/userProfileService';

/**
 * POST /api/analyze
 * Analiza un texto y retorna todos los resultados
 */
export async function analizarTexto(req: Request, res: Response) {
    try {
        const { texto, usuarioId } = req.body;

        // Realizar análisis
        const resultado = analizadorTexto.analizarTexto(texto, usuarioId);

        // Si hay usuarioId, actualizar perfil
        if (usuarioId) {
            servicioPerfilUsuario.actualizarConAnalisis(usuarioId, resultado);
        }

        res.json({
            exito: true,
            datos: resultado
        });
    } catch (error) {
        console.error('Error en análisis:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al analizar el texto'
        });
    }
}

/**
 * POST /api/rewrite
 * Genera variaciones de reescritura para un texto
 */
export async function reescribirTexto(req: Request, res: Response) {
    try {
        const { texto, analisisId } = req.body;

        // Generar variaciones
        const resultado = reescritorTexto.generarVariaciones(texto);

        res.json({
            exito: true,
            datos: resultado
        });
    } catch (error) {
        console.error('Error en reescritura:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al reescribir el texto'
        });
    }
}
