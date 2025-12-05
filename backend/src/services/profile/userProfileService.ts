/**
 * CommuniCheck - Servicio de Perfil de Usuario
 * 
 * Gestiona el perfil comunicacional del usuario:
 * - Rastrea tendencias de comunicación
 * - Calcula promedios de tono, estilo, emoción
 * - Genera insights y evolución temporal
 */

import {
    PerfilUsuario,
    TendenciasComunicacion,
    EvolucionTemporal,
    ResultadoAnalisis,
    TipoTono,
    TipoEstilo,
    TipoEmocion
} from '../../models/types';

// Almacenamiento en memoria (simula base de datos)
const perfilesUsuarios = new Map<string, PerfilUsuario>();
const historiales = new Map<string, ResultadoAnalisis[]>();

export class ServicioPerfilUsuario {

    /**
     * Obtiene o crea el perfil de un usuario
     */
    public obtenerPerfil(usuarioId: string): PerfilUsuario {
        let perfil = perfilesUsuarios.get(usuarioId);

        if (!perfil) {
            perfil = this.crearPerfilNuevo(usuarioId);
            perfilesUsuarios.set(usuarioId, perfil);
        }

        return perfil;
    }

    /**
     * Actualiza el perfil del usuario con un nuevo análisis
     */
    public actualizarConAnalisis(usuarioId: string, analisis: ResultadoAnalisis): PerfilUsuario {
        // Agregar al historial
        let historial = historiales.get(usuarioId) || [];
        historial.push(analisis);
        historiales.set(usuarioId, historial);

        // Recalcular perfil
        const perfil = this.calcularPerfil(usuarioId, historial);
        perfilesUsuarios.set(usuarioId, perfil);

        return perfil;
    }

    /**
     * Obtiene el historial de análisis de un usuario
     */
    public obtenerHistorial(usuarioId: string, limite: number = 10): ResultadoAnalisis[] {
        const historial = historiales.get(usuarioId) || [];
        return historial.slice(-limite).reverse(); // Últimos N análisis
    }

    /**
     * Crea un perfil nuevo para un usuario
     */
    private crearPerfilNuevo(usuarioId: string): PerfilUsuario {
        return {
            usuarioId,
            tendencias: {
                tonosPredominantes: {
                    agresivo: 0,
                    pasivo: 0,
                    asertivo: 0
                },
                estilosPredominantes: {
                    formal: 0,
                    informal: 0,
                    tecnico: 0,
                    coloquial: 0
                },
                emocionesComunes: {
                    alegria: 0,
                    tristeza: 0,
                    enojo: 0,
                    miedo: 0,
                    neutral: 0,
                    sorpresa: 0
                },
                claridadPromedio: 0,
                formalidadPromedio: 0
            },
            evolucion: [],
            totalAnalisis: 0,
            estadisticas: {
                mejorClaridad: 0,
                peorClaridad: 100,
                textoMasLargo: 0,
                textoMasCorto: Number.MAX_SAFE_INTEGER
            }
        };
    }

    /**
     * Calcula el perfil completo basado en el historial
     */
    private calcularPerfil(usuarioId: string, historial: ResultadoAnalisis[]): PerfilUsuario {
        const perfil = this.crearPerfilNuevo(usuarioId);

        if (historial.length === 0) return perfil;

        // Contadores
        const conteosTonosMap: Record<TipoTono, number> = { agresivo: 0, pasivo: 0, asertivo: 0 };
        const conteosEstilosMap: Record<TipoEstilo, number> = { formal: 0, informal: 0, tecnico: 0, coloquial: 0 };
        const conteosEmocionesMap: Record<TipoEmocion, number> = {
            alegria: 0, tristeza: 0, enojo: 0, miedo: 0, neutral: 0, sorpresa: 0
        };

        let sumaClaridad = 0;
        let sumaFormalidad = 0;

        // Procesar cada análisis
        historial.forEach(analisis => {
            // Contar tonos
            conteosTonosMap[analisis.tono.tipo]++;

            // Contar estilos
            conteosEstilosMap[analisis.estilo.tipo]++;

            // Contar emociones
            conteosEmocionesMap[analisis.emocion.emocionPrincipal]++;

            // Sumar claridad
            sumaClaridad += analisis.claridad.puntuacion;

            // Calcular formalidad (basado en estilo)
            const formalidad = analisis.estilo.tipo === 'formal' ? 80 :
                analisis.estilo.tipo === 'tecnico' ? 70 :
                    analisis.estilo.tipo === 'informal' ? 30 : 50;
            sumaFormalidad += formalidad;

            // Actualizar estadísticas
            if (analisis.claridad.puntuacion > perfil.estadisticas.mejorClaridad) {
                perfil.estadisticas.mejorClaridad = analisis.claridad.puntuacion;
            }
            if (analisis.claridad.puntuacion < perfil.estadisticas.peorClaridad) {
                perfil.estadisticas.peorClaridad = analisis.claridad.puntuacion;
            }
            if (analisis.metadatos.longitudTexto > perfil.estadisticas.textoMasLargo) {
                perfil.estadisticas.textoMasLargo = analisis.metadatos.longitudTexto;
            }
            if (analisis.metadatos.longitudTexto < perfil.estadisticas.textoMasCorto) {
                perfil.estadisticas.textoMasCorto = analisis.metadatos.longitudTexto;
            }
        });

        const total = historial.length;

        // Calcular porcentajes de tonos
        Object.keys(conteosTonosMap).forEach(tono => {
            perfil.tendencias.tonosPredominantes[tono as TipoTono] =
                Math.round((conteosTonosMap[tono as TipoTono] / total) * 100);
        });

        // Calcular porcentajes de estilos
        Object.keys(conteosEstilosMap).forEach(estilo => {
            perfil.tendencias.estilosPredominantes[estilo as TipoEstilo] =
                Math.round((conteosEstilosMap[estilo as TipoEstilo] / total) * 100);
        });

        // Calcular porcentajes de emociones
        Object.keys(conteosEmocionesMap).forEach(emocion => {
            perfil.tendencias.emocionesComunes[emocion as TipoEmocion] =
                Math.round((conteosEmocionesMap[emocion as TipoEmocion] / total) * 100);
        });

        // Calcular promedios
        perfil.tendencias.claridadPromedio = Math.round(sumaClaridad / total);
        perfil.tendencias.formalidadPromedio = Math.round(sumaFormalidad / total);

        // Calcular evolución temporal (últimas 4 semanas)
        perfil.evolucion = this.calcularEvolucion(historial);

        // Metadata
        perfil.totalAnalisis = total;
        perfil.ultimoAnalisis = historial[historial.length - 1].timestamp;

        return perfil;
    }

    /**
     * Calcula la evolución temporal agrupando por semanas
     */
    private calcularEvolucion(historial: ResultadoAnalisis[]): EvolucionTemporal[] {
        // Agrupar por semanas (simplificado: agrupamos los últimos 4 grupos)
        const evolucion: EvolucionTemporal[] = [];

        if (historial.length === 0) return evolucion;

        // Tomar grupos de análisis
        const tamañoGrupo = Math.max(1, Math.floor(historial.length / 4));

        for (let i = 0; i < historial.length; i += tamañoGrupo) {
            const grupo = historial.slice(i, i + tamañoGrupo);

            if (grupo.length === 0) continue;

            const sumaClaridad = grupo.reduce((sum, a) => sum + a.claridad.puntuacion, 0);
            const asertivos = grupo.filter(a => a.tono.tipo === 'asertivo').length;
            const emocionesPositivas = grupo.filter(a =>
                a.emocion.emocionPrincipal === 'alegria' || a.emocion.valencia === 'positiva'
            ).length;

            evolucion.push({
                fecha: grupo[grupo.length - 1].timestamp,
                claridadPromedio: Math.round(sumaClaridad / grupo.length),
                tonoAsertivoPorcentaje: Math.round((asertivos / grupo.length) * 100),
                emocionPositivaPorcentaje: Math.round((emocionesPositivas / grupo.length) * 100)
            });
        }

        return evolucion;
    }

    /**
     * Genera insights personalizados para el usuario
     */
    public generarInsights(usuarioId: string): string[] {
        const perfil = this.obtenerPerfil(usuarioId);
        const insights: string[] = [];

        if (perfil.totalAnalisis === 0) {
            return ['Aún no hay suficientes datos. ¡Analiza más textos para obtener insights!'];
        }

        // Insight sobre tono predominante
        const tonoPredominante = (Object.keys(perfil.tendencias.tonosPredominantes) as TipoTono[])
            .reduce((a, b) =>
                perfil.tendencias.tonosPredominantes[a] > perfil.tendencias.tonosPredominantes[b] ? a : b
            );

        if (tonoPredominante === 'agresivo' && perfil.tendencias.tonosPredominantes.agresivo > 40) {
            insights.push(`⚠️ Tu tono tiende a ser agresivo (${perfil.tendencias.tonosPredominantes.agresivo}% de las veces). Practica la comunicación asertiva.`);
        } else if (tonoPredominante === 'asertivo') {
            insights.push(`✅ ¡Excelente! Mantienes un tono asertivo en ${perfil.tendencias.tonosPredominantes.asertivo}% de tus mensajes.`);
        }

        // Insight sobre claridad
        if (perfil.tendencias.claridadPromedio < 60) {
            insights.push(`💡 Tu claridad promedio es ${perfil.tendencias.claridadPromedio}/100. Intenta ser más específico en tus mensajes.`);
        } else if (perfil.tendencias.claridadPromedio > 80) {
            insights.push(`🎯 Tu claridad promedio es excelente: ${perfil.tendencias.claridadPromedio}/100.`);
        }

        // Insight sobre evolución
        if (perfil.evolucion.length >= 2) {
            const primera = perfil.evolucion[0];
            const ultima = perfil.evolucion[perfil.evolucion.length - 1];

            if (ultima.claridadPromedio > primera.claridadPromedio + 10) {
                insights.push(`📈 ¡Progreso! Tu claridad ha mejorado de ${primera.claridadPromedio} a ${ultima.claridadPromedio}.`);
            }
        }

        return insights;
    }
}

// Exportar instancia singleton
export const servicioPerfilUsuario = new ServicioPerfilUsuario();
