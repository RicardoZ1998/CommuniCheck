/**
 * CommuniCheck - Servicio de Gamificación
 * 
 * Gestiona el sistema de gamificación:
 * - Puntos y niveles
 * - Logros y achievements
 * - Ejercicios de entrenamiento
 * - Rachas de uso
 */

import {
    DatosGamificacion,
    Logro,
    Ejercicio,
    ResultadoEjercicio,
    ResultadoAnalisis
} from '../../models/types';
import { v4 as uuidv4 } from 'uuid';

// Almacenamiento en memoria
const datosGamificacionUsuarios = new Map<string, DatosGamificacion>();
const ejerciciosDisponibles: Ejercicio[] = [];
const resultadosEjercicios = new Map<string, ResultadoEjercicio[]>();

// Definir logros disponibles
const LOGROS_DISPONIBLES: Omit<Logro, 'desbloqueado' | 'fechaDesbloqueo'>[] = [
    {
        id: 'primer_analisis',
        nombre: 'Primer Paso',
        descripcion: 'Realizaste tu primer análisis de texto',
        icono: '🎯',
        requisito: 'Analizar 1 texto'
    },
    {
        id: 'analisis_10',
        nombre: 'Comunicador Activo',
        descripcion: 'Realizaste 10 análisis',
        icono: '📊',
        requisito: 'Analizar 10 textos'
    },
    {
        id: 'asertivo_5',
        nombre: 'Maestro Asertivo',
        descripcion: 'Lograste 5 mensajes con tono asertivo',
        icono: '💬',
        requisito: '5 mensajes asertivos'
    },
    {
        id: 'claridad_alta',
        nombre: 'Comunicación Clara',
        descripcion: 'Alcanzaste 90+ de claridad en un mensaje',
        icono: '✨',
        requisito: 'Claridad 90+'
    },
    {
        id: 'racha_7',
        nombre: 'Compromiso Semanal',
        descripcion: 'Usaste la app 7 días consecutivos',
        icono: '🔥',
        requisito: '7 días de racha'
    },
    {
        id: 'ejercicios_10',
        nombre: 'Estudiante Dedicado',
        descripcion: 'Completaste 10 ejercicios de entrenamiento',
        icono: '🎓',
        requisito: 'Completar 10 ejercicios'
    },
    {
        id: 'mejora_claridad',
        nombre: 'Evolución Positiva',
        descripcion: 'Mejoraste tu claridad promedio en 20 puntos',
        icono: '📈',
        requisito: 'Mejorar claridad +20 puntos'
    }
];

export class ServicioGamificacion {

    /**
     * Inicializa ejercicios al crear la clase
     */
    constructor() {
        this.inicializarEjercicios();
    }

    /**
     * Obtiene los datos de gamificación de un usuario
     */
    public obtenerDatos(usuarioId: string): DatosGamificacion {
        let datos = datosGamificacionUsuarios.get(usuarioId);

        if (!datos) {
            datos = this.crearDatosNuevos(usuarioId);
            datosGamificacionUsuarios.set(usuarioId, datos);
        }

        return datos;
    }

    /**
     * Otorga puntos a un usuario por una acción
     */
    public otorgarPuntos(usuarioId: string, puntos: number, razon: string): DatosGamificacion {
        const datos = this.obtenerDatos(usuarioId);

        datos.puntos += puntos;

        // Calcular nuevo nivel (cada 100 puntos = 1 nivel)
        const nuevoNivel = Math.floor(datos.puntos / 100) + 1;
        if (nuevoNivel > datos.nivel) {
            datos.nivel = nuevoNivel;
            console.log(`¡Usuario ${usuarioId} subió al nivel ${nuevoNivel}!`);
        }

        // Calcular puntos para siguiente nivel
        datos.puntosParaSiguienteNivel = (datos.nivel * 100) - datos.puntos;

        datosGamificacionUsuarios.set(usuarioId, datos);

        return datos;
    }

    /**
     * Actualiza datos de gamificación basándose en un análisis
     */
    public procesarAnalisis(usuarioId: string, analisis: ResultadoAnalisis): DatosGamificacion {
        let datos = this.obtenerDatos(usuarioId);

        // Otorgar puntos base por hacer un análisis
        datos = this.otorgarPuntos(usuarioId, 10, 'Análisis realizado');

        // Puntos extra por alta claridad
        if (analisis.claridad.puntuacion >= 90) {
            datos = this.otorgarPuntos(usuarioId, 20, 'Alta claridad');
        }

        // Puntos extra por tono asertivo
        if (analisis.tono.tipo === 'asertivo') {
            datos = this.otorgarPuntos(usuarioId, 15, 'Tono asertivo');
        }

        // Verificar logros
        datos = this.verificarLogros(usuarioId, datos, analisis);

        return datos;
    }

    /**
     * Verifica y desbloquea logros
     */
    private verificarLogros(
        usuarioId: string,
        datos: DatosGamificacion,
        analisis?: ResultadoAnalisis
    ): DatosGamificacion {

        // Verificar cada logro
        datos.logros.forEach(logro => {
            if (logro.desbloqueado) return; // Ya desbloqueado

            let desbloqueado = false;

            switch (logro.id) {
                case 'primer_analisis':
                    desbloqueado = true; // Si está procesando análisis, ya hizo al menos uno
                    break;

                case 'analisis_10':
                    // Esto debería venir del perfil de usuario, simplificamos con puntos
                    desbloqueado = datos.puntos >= 100; // ~10 análisis
                    break;

                case 'claridad_alta':
                    if (analisis && analisis.claridad.puntuacion >= 90) {
                        desbloqueado = true;
                    }
                    break;

                case 'racha_7':
                    desbloqueado = datos.racha >= 7;
                    break;

                case 'ejercicios_10':
                    desbloqueado = datos.ejerciciosCompletados >= 10;
                    break;

                case 'asertivo_5':
                    // Simplificado: si tiene suficientes puntos de asertividad
                    desbloqueado = datos.puntos >= 75; // ~5 mensajes asertivos
                    break;

                case 'mejora_claridad':
                    desbloqueado = datos.mejoras.mejoraClaridad >= 20;
                    break;
            }

            if (desbloqueado) {
                logro.desbloqueado = true;
                logro.fechaDesbloqueo = new Date();
                console.log(`¡Logro desbloqueado para ${usuarioId}: ${logro.nombre}!`);

                // Otorgar puntos bonus por logro
                this.otorgarPuntos(usuarioId, 50, `Logro: ${logro.nombre}`);
            }
        });

        return datos;
    }

    /**
     * Obtiene un ejercicio aleatorio
     */
    public obtenerEjercicioAleatorio(): Ejercicio {
        const indice = Math.floor(Math.random() * ejerciciosDisponibles.length);
        return ejerciciosDisponibles[indice];
    }

    /**
     * Obtiene ejercicios por tipo
     */
    public obtenerEjerciciosPorTipo(tipo: Ejercicio['tipo']): Ejercicio[] {
        return ejerciciosDisponibles.filter(e => e.tipo === tipo);
    }

    /**
     * Procesa la respuesta de un usuario a un ejercicio
     */
    public procesarEjercicio(
        ejercicioId: string,
        usuarioId: string,
        respuestaUsuario: string
    ): ResultadoEjercicio {

        const ejercicio = ejerciciosDisponibles.find(e => e.id === ejercicioId);

        if (!ejercicio) {
            throw new Error('Ejercicio no encontrado');
        }

        // Evaluar respuesta (simplificado - en producción sería más complejo)
        let correcto = false;
        let feedback = '';
        let puntosGanados = 0;

        if (ejercicio.respuestaCorrecta) {
            // Ejercicio con respuesta específica
            const similitud = this.calcularSimilitud(
                respuestaUsuario.toLowerCase(),
                ejercicio.respuestaCorrecta.toLowerCase()
            );

            correcto = similitud > 0.7;

            if (correcto) {
                feedback = '¡Correcto! Excelente trabajo.';
                puntosGanados = ejercicio.puntos;
            } else {
                feedback = `Casi. La respuesta esperada era: "${ejercicio.respuestaCorrecta}"`;
                puntosGanados = Math.floor(ejercicio.puntos / 2);
            }
        } else {
            // Ejercicio abierto - dar puntos por completar
            correcto = true;
            puntosGanados = ejercicio.puntos;
            feedback = 'Gracias por tu respuesta. Los ejercicios abiertos te ayudan a practicar.';
        }

        // Otorgar puntos
        this.otorgarPuntos(usuarioId, puntosGanados, `Ejercicio: ${ejercicio.instruccion}`);

        // Incrementar contador de ejercicios
        const datos = this.obtenerDatos(usuarioId);
        datos.ejerciciosCompletados++;
        datosGamificacionUsuarios.set(usuarioId, datos);

        // Verificar logros
        this.verificarLogros(usuarioId, datos);

        // Guardar resultado
        const resultado: ResultadoEjercicio = {
            ejercicioId,
            usuarioId,
            respuestaUsuario,
            correcto,
            puntosGanados,
            feedback,
            timestamp: new Date()
        };

        let historial = resultadosEjercicios.get(usuarioId) || [];
        historial.push(resultado);
        resultadosEjercicios.set(usuarioId, historial);

        return resultado;
    }

    /**
     * Actualiza la racha de días consecutivos
     */
    public actualizarRacha(usuarioId: string): DatosGamificacion {
        const datos = this.obtenerDatos(usuarioId);

        // En producción, verificaríamos la última fecha de uso
        // Por ahora, simplemente incrementamos
        datos.racha++;

        datosGamificacionUsuarios.set(usuarioId, datos);

        // Verificar logro de racha
        this.verificarLogros(usuarioId, datos);

        return datos;
    }

    /**
     * Crea datos de gamificación nuevos
     */
    private crearDatosNuevos(usuarioId: string): DatosGamificacion {
        return {
            usuarioId,
            puntos: 0,
            nivel: 1,
            puntosParaSiguienteNivel: 100,
            logros: LOGROS_DISPONIBLES.map(logro => ({
                ...logro,
                desbloqueado: false
            })),
            racha: 0,
            ejerciciosCompletados: 0,
            mejoras: {
                mejoraTono: 0,
                mejoraClaridad: 0
            }
        };
    }

    /**
     * Inicializa los ejercicios de entrenamiento
     */
    private inicializarEjercicios(): void {
        // Ejercicios de convertir agresivo a asertivo
        ejerciciosDisponibles.push({
            id: uuidv4(),
            tipo: 'convertir_agresivo',
            instruccion: 'Convierte este mensaje agresivo en uno asertivo',
            textoOriginal: 'Tú NUNCA escuchas lo que digo. SIEMPRE haces lo que quieres.',
            respuestaCorrecta: 'Me gustaría que consideraras mi opinión cuando tomamos decisiones juntos.',
            pistas: [
                'Elimina "nunca" y "siempre"',
                'Usa "yo" en lugar de "tú"',
                'Expresa lo que necesitas, no lo que el otro hace mal'
            ],
            puntos: 30,
            dificultad: 'medio'
        });

        ejerciciosDisponibles.push({
            id: uuidv4(),
            tipo: 'convertir_agresivo',
            instruccion: 'Reescribe este mensaje de forma asertiva',
            textoOriginal: '¡Esto es RIDÍCULO! ¿Cómo pudiste hacer algo tan ESTÚPIDO?',
            respuestaCorrecta: 'Esta situación me preocupa. ¿Podemos hablar sobre qué sucedió?',
            pistas: [
                'Elimina insultos',
                'Expresa preocupación en lugar de enojo',
                'Invita al diálogo'
            ],
            puntos: 40,
            dificultad: 'dificil'
        });

        // Ejercicios de mejorar vaguedad
        ejerciciosDisponibles.push({
            id: uuidv4(),
            tipo: 'mejorar_vago',
            instruccion: 'Haz este mensaje más específico y claro',
            textoOriginal: 'Necesito que hagas esa cosa que hablamos para más o menos la semana que viene.',
            respuestaCorrecta: 'Necesito que completes el informe del proyecto antes del viernes 15 de diciembre.',
            pistas: [
                'Especifica qué es "esa cosa"',
                'Da una fecha exacta',
                'Sé preciso en los detalles'
            ],
            puntos: 25,
            dificultad: 'facil'
        });

        ejerciciosDisponibles.push({
            id: uuidv4(),
            tipo: 'mejorar_vago',
            instruccion: 'Mejora la claridad de este mensaje',
            textoOriginal: 'Algunos de los clientes están algo molestos por ciertas cosas.',
            respuestaCorrecta: '3 clientes reportaron problemas con los tiempos de entrega durante esta semana.',
            pistas: [
                'Cuantifica "algunos"',
                'Especifica la razón exacta',
                'Da contexto temporal'
            ],
            puntos: 30,
            dificultad: 'medio'
        });

        // Ejercicios de responder a mensajes tensos
        ejerciciosDisponibles.push({
            id: uuidv4(),
            tipo: 'responder_tenso',
            instruccion: 'Responde de forma calmada y constructiva a este mensaje',
            textoOriginal: '¿Por qué SIEMPRE llegas tarde? ¡Esto es inaceptable!',
            respuestaCorrecta: undefined, // Respuesta abierta
            pistas: [
                'Reconoce el problema',
                'No te pongas a la defensiva',
                'Ofrece una solución'
            ],
            puntos: 35,
            dificultad: 'medio'
        });

        ejerciciosDisponibles.push({
            id: uuidv4(),
            tipo: 'responder_tenso',
            instruccion: 'Responde asertivamente a esta crítica',
            textoOriginal: 'Tu trabajo es pésimo. No entiendo cómo te contrataron.',
            respuestaCorrecta: undefined, // Respuesta abierta
            pistas: [
                'No tomes la crítica personal',
                'Pide feedback específico',
                'Mantén la profesionalidad'
            ],
            puntos: 40,
            dificultad: 'dificil'
        });
    }

    /**
     * Calcula similitud básica entre dos textos
     */
    private calcularSimilitud(texto1: string, texto2: string): number {
        const palabras1 = texto1.split(/\s+/);
        const palabras2 = texto2.split(/\s+/);

        let coincidencias = 0;
        palabras1.forEach(palabra => {
            if (palabras2.includes(palabra)) coincidencias++;
        });

        return coincidencias / Math.max(palabras1.length, palabras2.length);
    }
}

// Exportar instancia singleton
export const servicioGamificacion = new ServicioGamificacion();
