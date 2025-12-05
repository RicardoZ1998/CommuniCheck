/**
 * CommuniCheck - Middleware de Manejo de Errores
 * 
 * Captura y formatea errores de manera consistente
 */

import { Request, Response, NextFunction } from 'express';

/**
 * Middleware de manejo de errores centralizado
 */
export function manejadorErrores(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    // Log del error (en producción iría a un servicio de logging)
    console.error('Error:', err.message);
    console.error('Stack:', err.stack);

    // Respuesta de error al cliente
    res.status(500).json({
        error: true,
        mensaje: 'Error interno del servidor',
        detalles: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
}

/**
 * Middleware para rutas no encontradas
 */
export function manejadorNoEncontrado(req: Request, res: Response) {
    res.status(404).json({
        error: true,
        mensaje: `Ruta no encontrada: ${req.method} ${req.path}`
    });
}
