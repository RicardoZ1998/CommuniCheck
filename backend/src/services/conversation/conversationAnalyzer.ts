/**
 * CommuniCheck - Analizador de Conversaciones
 * 
 * Analiza conversaciones completas entre múltiples participantes:
 * - Detecta niveles de tensión
 * - Identifica frases detonantes
 * - Sugiere respuestas apropiadas
 */

import {
    ResultadoAnalisisConversacion,
    Mensaje,
    AnalisisTension,
    FraseProblematica,
    ResultadoAnalisis
} from '../../models/types';
import { analizadorTexto } from '../analysis/textAnalyzer';
import { v4 as uuidv4 } from 'uuid';

export class AnalizadorConversacion {

    /**
     * Analiza una conversación completa
     */
    public analizarConversacion(mensajes: Mensaje[], usuarioId?: string): ResultadoAnalisisConversacion {
        // Analizar cada mensaje individualmente
        const analisisPorMensaje: ResultadoAnalisis[] = mensajes.map(mensaje =>
            analizadorTexto.analizarTexto(mensaje.texto, usuarioId)
        );

        // Analizar tensión global
        const tension = this.analizarTension(mensajes, analisisPorMensaje);

        // Generar respuesta sugerida
        const ultimoMensaje = mensajes[mensajes.length - 1];
        const ultimoAnalisis = analisisPorMensaje[analisisPorMensaje.length - 1];
        const respuestaSugerida = this.generarRespuestaSugerida(ultimoMensaje, ultimoAnalisis, tension);

        // Generar explicación
        const explicacion = this.generarExplicacion(ultimoAnalisis, tension);

        return {
            id: uuidv4(),
            mensajes,
            analisisPorMensaje,
            tension,
            respuestaSugerida,
            explicacion,
            timestamp: new Date()
        };
    }

    /**
     * Analiza el nivel de tensión en la conversación
     */
    private analizarTension(mensajes: Mensaje[], analisis: ResultadoAnalisis[]): AnalisisTension {
        let nivelTension = 0;
        const frasesDetonantes: FraseProblematica[] = [];
        const momentosCriticos: number[] = [];

        analisis.forEach((analisisMensaje, index) => {
            // Incrementar tensión por tono agresivo
            if (analisisMensaje.tono.tipo === 'agresivo') {
                nivelTension += 30;
                momentosCriticos.push(index);
            }

            // Incrementar tensión por emociones negativas intensas
            if (analisisMensaje.emocion.valencia === 'negativa' && analisisMensaje.emocion.intensidad > 60) {
                nivelTension += 20;
                if (!momentosCriticos.includes(index)) {
                    momentosCriticos.push(index);
                }
            }

            // Incrementar tensión por riesgo de malinterpretación
            if (analisisMensaje.riesgoMalinterpretacion > 60) {
                nivelTension += 15;
            }

            // Recopilar frases problemáticas como detonantes
            if (analisisMensaje.frasesProblematicas.length > 0 && frasesDetonantes.length < 10) {
                frasesDetonantes.push(...analisisMensaje.frasesProblematicas.slice(0, 3));
            }
        });

        // Normalizar nivel de tensión a 0-100
        nivelTension = Math.min(100, nivelTension);

        return {
            nivelTension,
            frasesDetonantes: frasesDetonantes.slice(0, 10), // Máximo 10
            momentosCriticos: momentosCriticos.slice(0, 5)   // Máximo 5
        };
    }

    /**
     * Genera una respuesta sugerida apropiada
     */
    private generarRespuestaSugerida(
        ultimoMensaje: Mensaje,
        ultimoAnalisis: ResultadoAnalisis,
        tension: AnalisisTension
    ): string {
        // Si la tensión es alta, sugerir respuesta calmada
        if (tension.nivelTension > 70) {
            return this.generarRespuestaCalmada(ultimoAnalisis);
        }

        // Si el último mensaje es una pregunta
        if (ultimoAnalisis.intencion.intencionPrincipal === 'pregunta') {
            return this.generarRespuestaPregunta(ultimoMensaje.texto);
        }

        // Si el último mensaje es una queja
        if (ultimoAnalisis.intencion.intencionPrincipal === 'queja') {
            return this.generarRespuestaQueja(ultimoAnalisis);
        }

        // Si el último mensaje es una disculpa
        if (ultimoAnalisis.intencion.intencionPrincipal === 'disculpa') {
            return 'Agradezco tu disculpa. Podemos hablar sobre cómo avanzar juntos.';
        }

        // Si el último mensaje es agradecimiento
        if (ultimoAnalisis.intencion.intencionPrincipal === 'agradecimiento') {
            return 'Es un placer ayudar. Estoy disponible si necesitas algo más.';
        }

        // Respuesta asertiva general
        return 'Entiendo tu punto de vista. Me gustaría compartir mi perspectiva también.';
    }

    /**
     * Genera una respuesta calmada para situaciones tensas
     */
    private generarRespuestaCalmada(analisis: ResultadoAnalisis): string {
        const respuestas = [
            'Entiendo que esto puede ser frustrante. ¿Podemos tomarnos un momento para discutirlo con calma?',
            'Aprecio que compartas tu perspectiva. Me gustaría entender mejor tu punto de vista.',
            'Veo que esto es importante para ti. ¿Podemos hablar sobre cómo encontrar una solución juntos?',
            'Entiendo tu preocupación. Hablemos para encontrar la mejor forma de abordar esto.'
        ];

        // Seleccionar respuesta basada en la emoción predominante
        if (analisis.emocion.emocionPrincipal === 'enojo') {
            return respuestas[0];
        } else if (analisis.emocion.emocionPrincipal === 'tristeza') {
            return 'Lamento que te sientas así. Estoy aquí para escucharte y apoyarte.';
        } else {
            return respuestas[1];
        }
    }

    /**
     * Genera respuesta apropiada a una pregunta
     */
    private generarRespuestaPregunta(texto: string): string {
        // Detectar tipo de pregunta
        const textoLower = texto.toLowerCase();

        if (textoLower.includes('por qué') || textoLower.includes('porque')) {
            return 'Permíteme explicar el razonamiento detrás de esto...';
        } else if (textoLower.includes('cómo')) {
            return 'Con gusto puedo describir el proceso paso a paso...';
        } else if (textoLower.includes('cuándo')) {
            return 'Déjame verificar los plazos y te respondo con precisión...';
        } else {
            return 'Es una buena pregunta. Déjame darte una respuesta completa...';
        }
    }

    /**
     * Genera respuesta empática a una queja
     */
    private generarRespuestaQueja(analisis: ResultadoAnalisis): string {
        return 'Entiendo tu frustración, y es válida. Me gustaría trabajar contigo para mejorar la situación. ¿Qué te parece si discutimos posibles soluciones?';
    }

    /**
     * Genera explicación del análisis de conversación
     */
    private generarExplicacion(ultimoAnalisis: ResultadoAnalisis, tension: AnalisisTension): string {
        const partes: string[] = [];

        // Explicar nivel de tensión
        if (tension.nivelTension > 70) {
            partes.push(`La conversación tiene un nivel de tensión alto (${tension.nivelTension}/100).`);
            partes.push('Se recomienda una respuesta calmada y empática.');
        } else if (tension.nivelTension > 40) {
            partes.push(`Hay cierta tensión en la conversación (${tension.nivelTension}/100).`);
            partes.push('Mantén un tono asertivo y constructivo.');
        } else {
            partes.push(`La conversación mantiene un tono constructivo (tensión: ${tension.nivelTension}/100).`);
        }

        // Explicar tono del último mensaje
        if (ultimoAnalisis.tono.tipo === 'agresivo') {
            partes.push('El último mensaje tiene un tono agresivo, así que es importante responder sin escalar el conflicto.');
        } else if (ultimoAnalisis.tono.tipo === 'pasivo') {
            partes.push('El último mensaje es pasivo, una respuesta asertiva puede ayudar a clarificar las cosas.');
        }

        // Explicar intención
        partes.push(`La intención principal parece ser: ${ultimoAnalisis.intencion.intencionPrincipal}.`);

        return partes.join(' ');
    }
}

// Exportar instancia singleton
export const analizadorConversacion = new AnalizadorConversacion();
