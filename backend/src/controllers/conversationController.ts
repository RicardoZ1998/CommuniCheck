/**
 * CommuniCheck - Controlador de Conversación
 * 
 * Maneja las peticiones relacionadas con análisis de conversaciones
 */

import { Request, Response } from 'express';
import { analizadorConversacion } from '../services/conversation/conversationAnalyzer';

/**
 * POST /api/conversation/analyze
 * Analiza una conversación completa
 */
export async function analizarConversacion(req: Request, res: Response) {
    try {
        const { mensajes, usuarioId } = req.body;

        const resultado = analizadorConversacion.analizarConversacion(mensajes, usuarioId);

        res.json({
            exito: true,
            datos: resultado
        });
    } catch (error) {
        console.error('Error al analizar conversación:', error);
        res.status(500).json({
            error: true,
            mensaje: 'Error al analizar la conversación'
        });
    }
}
