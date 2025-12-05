/**
 * CommuniCheck - Servidor Backend
 * 
 * Servidor Express que expone la API REST para el análisis de comunicación
 */

import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/api';
import { manejadorErrores, manejadorNoEncontrado } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 5000;

// ========================================
// MIDDLEWARE
// ========================================

// CORS - permitir peticiones desde el frontend
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true
}));

// Parser de JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging simple de requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

// ========================================
// RUTAS
// ========================================

// Ruta raíz
app.get('/', (req, res) => {
    res.json({
        nombre: 'CommuniCheck API',
        version: '1.0.0',
        descripcion: 'API para análisis de tono y estilo de comunicación',
        endpoints: '/api',
        documentacion: '/api/health'
    });
});

// Rutas de la API
app.use('/api', apiRoutes);

// ========================================
// MANEJO DE ERRORES
// ========================================

// Ruta no encontrada
app.use(manejadorNoEncontrado);

// Manejador de errores
app.use(manejadorErrores);

// ========================================
// INICIAR SERVIDOR
// ========================================

app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 CommuniCheck Backend Iniciado');
    console.log('='.repeat(50));
    console.log(`📡 Servidor corriendo en: http://localhost:${PORT}`);
    console.log(`📚 API disponible en: http://localhost:${PORT}/api`);
    console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
    console.log('='.repeat(50) + '\n');
});

export default app;
