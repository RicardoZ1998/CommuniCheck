/**
 * CommuniCheck - Middleware de Validación
 * 
 * Valida los requests usando Zod schemas
 */

import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

// Schema para analizar texto
export const schemaAnalisisTexto = z.object({
    texto: z.string().min(1, 'El texto no puede estar vacío').max(5000, 'El texto es demasiado largo'),
    usuarioId: z.string().optional()
});

// Schema para reescritura
export const schemaReescritura = z.object({
    texto: z.string().min(1, 'El texto no puede estar vacío').max(5000, 'El texto es demasiado largo'),
    analisisId: z.string().optional()
});

// Schema para conversación
export const mensajeSchema = z.object({
    emisor: z.string(),
    texto: z.string().min(1),
    timestamp: z.string().datetime().optional().or(z.date().optional())
});

export const schemaAnalisisConversacion = z.object({
    mensajes: z.array(mensajeSchema).min(1, 'Debe haber al menos un mensaje'),
    usuarioId: z.string().optional()
});

// Schema para ejercicio
export const schemaEjercicio = z.object({
    ejercicioId: z.string(),
    usuarioId: z.string(),
    respuesta: z.string().min(1, 'La respuesta no puede estar vacía')
});

/**
 * Middleware genérico de validación
 */
export function validar(schema: z.ZodSchema) {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                return res.status(400).json({
                    error: true,
                    mensaje: 'Error de validación',
                    detalles: error.errors.map(e => ({
                        campo: e.path.join('.'),
                        mensaje: e.message
                    }))
                });
            }
            next(error);
        }
    };
}
