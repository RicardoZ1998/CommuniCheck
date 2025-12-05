/**
 * CommuniCheck - Analizador de Texto Principal
 * 
 * Este servicio implementa el mot or de análisis heurístico que detecta:
 * - Tono (agresivo, pasivo, asertivo)
 * - Estilo (formal, informal, técnico, coloquial)
 * - Emoción predominante
 * - Claridad del mensaje
 * - Ambigüedades y problemas
 * - Intención comunicativa
 */

import {
    ResultadoAnalisis,
    AnalisisTono,
    AnalisisEstilo,
    AnalisisEmocion,
    AnalisisClaridad,
    AnalisisIntencion,
    FraseProblematica,
    TipoTono,
    TipoEstilo,
    TipoEmocion,
    TipoIntencion,
    NivelConfianza
} from '../../models/types';
import { v4 as uuidv4 } from 'uuid';

// ========================================
// DICCIONARIOS DE PALABRAS
// ========================================

// Palabras que indican tono agresivo
const PALABRAS_AGRESIVAS = [
    'nunca', 'siempre', 'jamás', 'obviamente', 'deberías', 'tienes que',
    'malo', 'pésimo', 'horrible', 'ridículo', 'estúpido', 'tonto',
    'incompetente', 'inútil', 'patético', 'qué diablos', 'maldito'
];

// Palabras que indican tono pasivo
const PALABRAS_PASIVAS = [
    'quizás', 'tal vez', 'puede ser', 'no sé', 'supongo', 'creo que',
    'me parece', 'disculpa', 'perdón', 'lamento', 'no estoy seguro',
    'podría', 'ojalá', 'espero', 'si no te molesta'
];

// Palabras que indican tono asertivo
const PALABRAS_ASERTIVAS = [
    'necesito', 'prefiero', 'considero', 'propongo', 'sugiero',
    'me gustaría', 'pienso', 'mi opinión', 'entiendo', 'comprendo',
    'acordemos', 'dialoguemos', 'conversemos'
];

// Palabras formales
const PALABRAS_FORMALES = [
    'estimado', 'cordialmente', 'atentamente', 'distinguido', 'señor',
    'usted', 'mediante', 'debido', 'respectivamente', 'asimismo',
    'no obstante', 'sin embargo', 'por consiguiente'
];

// Palabras informales
const PALABRAS_INFORMALES = [
    'hola', 'che', 'tipo', 'cosa', 'bueno', 'ok', 'vale', 'claro',
    'genial', 'super', 'total', 'osea', 'posta', 'mirá', 'sabés'
];

// Palabras téc nicas
const PALABRAS_TECNICAS = [
    'implementar', 'desarrollar', 'protocolo', 'algoritmo', 'función',
    'parámetro', 'variable', 'sistema', 'proceso', 'metodología',
    'análisis', 'diagnóstico', 'evaluación', 'especificación'
];

// Emociones - Palabras positivas
const PALABRAS_ALEGRIA = [
    'feliz', 'contento', 'alegre', 'emocionado', 'genial', 'excelente',
    'maravilloso', 'perfecto', 'increíble', 'fantástico', 'amor', 'encanta'
];

// Emociones - Palabras de tristeza
const PALABRAS_TRISTEZA = [
    'triste', 'deprimido', 'desanimado', 'melancólico', 'desilusionado',
    'decepcionado', 'lamento', 'pena', 'dolor', 'llorar'
];

// Emociones - Palabras de enojo
const PALABRAS_ENOJO = [
    'enojado', 'furioso', 'molesto', 'irritado', 'enfadado', 'hartó',
    'indignado', 'frustrado', 'rabia', 'ira', 'odio', 'detesto'
];

// Emociones - Palabras de miedo
const PALABRAS_MIEDO = [
    'miedo', 'temor', 'asustado', 'nervioso', 'ansioso', 'preocupado',
    'inquieto', 'pánico', 'terror', 'angustia'
];

// Palabras ambiguas o vagas
const PALABRAS_VAGAS = [
    'cosa', 'algo', 'eso', 'aquello', 'cierto', 'algún', 'varios',
    'algunos', 'muchos', 'poco', 'bastante', 'más o menos'
];

// Intensificadores (hacen más agresivo el tono)
const INTENSIFICADORES = [
    'muy', 'demasiado', 'extremadamente', 'totalmente', 'completamente',
    'absolutamente', 'realmente', 'definitivamente'
];

// ========================================
// CLASE PRINCIPAL DEL ANALIZADOR
// ========================================

export class AnalizadorTexto {

    /**
     * Analiza un texto completo y retorna todos los resultados
     */
    public analizarTexto(texto: string, usuarioId?: string): ResultadoAnalisis {
        const textoLimpio = texto.trim();
        const textoBajo = textoLimpio.toLowerCase();

        // Generar ID único para este análisis
        const id = uuidv4();

        // Realizar todos los análisis
        const tono = this.analizarTono(textoBajo, textoLimpio);
        const estilo = this.analizarEstilo(textoBajo);
        const emocion = this.analizarEmocion(textoBajo);
        const claridad = this.analizarClaridad(textoBajo, textoLimpio);
        const intencion = this.analizarIntencion(textoBajo);
        const frasesProblematicas = this.detectarFrasesProblematicas(textoLimpio, textoBajo);

        // Calcular riesgo de malinterpretación
        const riesgoMalinterpretacion = this.calcularRiesgoMalinterpretacion(
            tono, claridad, frasesProblematicas
        );

        // Generar consejos prácticos
        const consejosPracticos = this.generarConsejos(
            tono, estilo, emocion, claridad, frasesProblematicas
        );

        // Calcular metadatos
        const metadatos = this.calcularMetadatos(textoLimpio);

        return {
            id,
            textoOriginal: textoLimpio,
            timestamp: new Date(),
            tono,
            estilo,
            emocion,
            claridad,
            intencion,
            frasesProblematicas,
            riesgoMalinterpretacion,
            consejosPracticos,
            metadatos
        };
    }

    /**
     * Analiza el tono del texto (agresivo, pasivo, asertivo)
     */
    private analizarTono(textoBajo: string, textoOriginal: string): AnalisisTono {
        let puntuacionAgresivo = 0;
        let puntuacionPasivo = 0;
        let puntuacionAsertivo = 0;

        // Contar palabras agresivas
        PALABRAS_AGRESIVAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) {
                puntuacionAgresivo += matches.length * 15;
            }
        });

        // Contar palabras pasivas
        PALABRAS_PASIVAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) {
                puntuacionPasivo += matches.length * 10;
            }
        });

        // Contar palabras asertivas
        PALABRAS_ASERTIVAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) {
                puntuacionAsertivo += matches.length * 12;
            }
        });

        // Detectar mayúsculas (indica agresividad)
        const palabrasMayusculas = textoOriginal.match(/\b[A-ZÁÉÍÓÚÑ]{3,}\b/g);
        if (palabrasMayusculas) {
            puntuacionAgresivo += palabrasMayusculas.length * 20;
        }

        // Detectar signos de exclamación múltiples
        const exclamacionesMultiples = textoOriginal.match(/!{2,}/g);
        if (exclamacionesMultiples) {
            puntuacionAgresivo += exclamacionesMultiples.length * 15;
        }

        // Determinar el tono predominante
        const maxPuntuacion = Math.max(puntuacionAgresivo, puntuacionPasivo, puntuacionAsertivo);

        let tipo: TipoTono;
        let puntuacion: number;
        let razonamiento: string;

        if (maxPuntuacion === 0) {
            // Neutral, consideramos asertivo por defecto
            tipo = 'asertivo';
            puntuacion = 50;
            razonamiento = 'El texto es neutral, sin indicadores claros de agresividad o pasividad.';
        } else if (puntuacionAgresivo === maxPuntuacion) {
            tipo = 'agresivo';
            puntuacion = Math.min(puntuacionAgresivo, 100);
            razonamiento = this.generarRazonamientoAgresivo(textoOriginal);
        } else if (puntuacionPasivo === maxPuntuacion) {
            tipo = 'pasivo';
            puntuacion = Math.min(puntuacionPasivo, 100);
            razonamiento = 'El texto contiene lenguaje dubitativo y poco firme, sugiriendo un tono pasivo.';
        } else {
            tipo = 'asertivo';
            puntuacion = Math.min(puntuacionAsertivo, 100);
            razonamiento = 'El texto comunica de manera clara y respetuosa, mostrando un tono asertivo.';
        }

        // Determinar nivel de confianza
        const confianza = this.calcularConfianza(puntuacion);

        return { tipo, confianza, puntuacion, razonamiento };
    }

    /**
     * Genera razonamiento específico para tono agresivo
     */
    private generarRazonamientoAgresivo(texto: string): string {
        const razones: string[] = [];

        if (texto.match(/\b[A-ZÁÉÍÓÚÑ]{3,}\b/g)) {
            razones.push('uso de mayúsculas que indica gritos');
        }
        if (texto.match(/!{2,}/g)) {
            razones.push('múltiples signos de exclamación');
        }
        if (texto.toLowerCase().includes('nunca') || texto.toLowerCase().includes('siempre')) {
            razones.push('uso de absolutos como "nunca" o "siempre"');
        }

        return `El texto tiene un tono agresivo debido a: ${razones.join(', ')}.`;
    }

    /**
     * Analiza el estilo comunicativo
     */
    private analizarEstilo(textoBajo: string): AnalisisEstilo {
        let puntuacionFormal = 0;
        let puntuacionInformal = 0;
        let puntuacionTecnico = 0;

        // Contar palabras formales
        PALABRAS_FORMALES.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            if (regex.test(textoBajo)) puntuacionFormal += 15;
        });

        // Contar palabras informales
        PALABRAS_INFORMALES.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            if (regex.test(textoBajo)) puntuacionInformal += 15;
        });

        // Contar palabras técnicas
        PALABRAS_TECNICAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            if (regex.test(textoBajo)) puntuacionTecnico += 12;
        });

        const caracteristicas: string[] = [];
        let tipo: TipoEstilo;
        let puntuacion: number;

        if (puntuacionTecnico > puntuacionFormal && puntuacionTecnico > puntuacionInformal) {
            tipo = 'tecnico';
            puntuacion = Math.min(puntuacionTecnico, 100);
            caracteristicas.push('Vocabulario especializado', 'Lenguaje preciso');
        } else if (puntuacionFormal > puntuacionInformal) {
            tipo = 'formal';
            puntuacion = Math.min(puntuacionFormal, 100);
            caracteristicas.push('Tratamiento de usted', 'Vocabulario cortés');
        } else if (puntuacionInformal > 0) {
            tipo = 'informal';
            puntuacion = Math.min(puntuacionInformal, 100);
            caracteristicas.push('Lenguaje coloquial', 'Tono cercano');
        } else {
            tipo = 'coloquial';
            puntuacion = 50;
            caracteristicas.push('Comunicación cotidiana');
        }

        const confianza = this.calcularConfianza(puntuacion);

        return { tipo, confianza, puntuacion, caracteristicas };
    }

    /**
     * Analiza la emoción predominante en el texto
     */
    private analizarEmocion(textoBajo: string): AnalisisEmocion {
        const distribucion: Record<TipoEmocion, number> = {
            alegria: 0,
            tristeza: 0,
            enojo: 0,
            miedo: 0,
            neutral: 0,
            sorpresa: 0
        };

        // Contar palabras de cada emoción
        PALABRAS_ALEGRIA.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) distribucion.alegria += matches.length;
        });

        PALABRAS_TRISTEZA.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) distribucion.tristeza += matches.length;
        });

        PALABRAS_ENOJO.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) distribucion.enojo += matches.length;
        });

        PALABRAS_MIEDO.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) distribucion.miedo += matches.length;
        });

        // Detectar sorpresa por signos de interrogación/exclamación
        if (textoBajo.includes('¿') || textoBajo.includes('¡')) {
            distribucion.sorpresa += 1;
        }

        // Calcular total
        const total = Object.values(distribucion).reduce((sum, val) => sum + val, 0);

        if (total === 0) {
            distribucion.neutral = 100;
        } else {
            // Convertir a porcentajes
            Object.keys(distribucion).forEach(emocion => {
                distribucion[emocion as TipoEmocion] =
                    Math.round((distribucion[emocion as TipoEmocion] / total) * 100);
            });
        }

        // Determinar emoción principal
        const emocionPrincipal = (Object.keys(distribucion) as TipoEmocion[])
            .reduce((a, b) => distribucion[a] > distribucion[b] ? a : b);

        // Calcular intensidad
        const intensidad = distribucion[emocionPrincipal];

        // Determinar valencia
        let valencia: 'positiva' | 'negativa' | 'neutral';
        if (emocionPrincipal === 'alegria') {
            valencia = 'positiva';
        } else if (['tristeza', 'enojo', 'miedo'].includes(emocionPrincipal)) {
            valencia = 'negativa';
        } else {
            valencia = 'neutral';
        }

        return { emocionPrincipal, distribucion, intensidad, valencia };
    }

    /**
     * Analiza la claridad del mensaje
     */
    private analizarClaridad(textoBajo: string, textoOriginal: string): AnalisisClaridad {
        let puntuacion = 100; // Empezamos con 100 y restamos
        const problemas: string[] = [];
        const sugerencias: string[] = [];

        // Penalizar por uso de palabras vagas
        PALABRAS_VAGAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            const matches = textoBajo.match(regex);
            if (matches) {
                puntuacion -= matches.length * 5;
                problemas.push(`Uso de palabras vagas como "${palabra}"`);
                sugerencias.push(`Reemplazar "${palabra}" con términos más específicos`);
            }
        });

        // Penalizar oraciones muy largas
        const oraciones = textoOriginal.split(/[.!?]+/);
        oraciones.forEach(oracion => {
            const palabras = oracion.trim().split(/\s+/).length;
            if (palabras > 30) {
                puntuacion -= 10;
                problemas.push('Oraciones demasiado largas');
                sugerencias.push('Dividir oraciones largas en oraciones más cortas');
            }
        });

        // Verificar si hay párrafos (bueno para claridad en textos largos)
        if (textoOriginal.length > 200 && !textoOriginal.includes('\n')) {
            puntuacion -= 10;
            problemas.push('Falta de estructura en párrafos');
            sugerencias.push('Organizar el texto en párrafos');
        }

        puntuacion = Math.max(0, Math.min(100, puntuacion));

        return { puntuacion, problemas, sugerencias };
    }

    /**
     * Detecta la intención comunicativa
     */
    private analizarIntencion(textoBajo: string): AnalisisIntencion {
        const intenciones: Partial<Record<TipoIntencion, number>> = {};

        // Detectar preguntas
        if (textoBajo.includes('?') || textoBajo.includes('¿')) {
            intenciones.pregunta = (intenciones.pregunta || 0) + 20;
        }
        if (/\b(qué|cómo|cuándo|dónde|por qué|quién)\b/.test(textoBajo)) {
            intenciones.pregunta = (intenciones.pregunta || 0) + 15;
        }

        // Detectar quejas
        if (/\b(problema|mal|nunca|siempre|harto|cansado)\b/.test(textoBajo)) {
            intenciones.queja = (intenciones.queja || 0) + 15;
        }

        // Detectar propuestas
        if (/\b(propongo|sugiero|podríamos|deberíamos|qué tal si)\b/.test(textoBajo)) {
            intenciones.propuesta = (intenciones.propuesta || 0) + 20;
        }

        // Detectar órdenes
        if (/\b(debes|tienes que|hay que|necesitas|hazlo)\b/.test(textoBajo)) {
            intenciones.orden = (intenciones.orden || 0) + 20;
        }

        // Detectar disculpas
        if (/\b(perdón|disculpa|lamento|siento|perdona)\b/.test(textoBajo)) {
            intenciones.disculpa = (intenciones.disculpa || 0) + 25;
        }

        // Detectar agradecimiento
        if (/\b(gracias|agradez co|agradecido|agradecer)\b/.test(textoBajo)) {
            intenciones.agradecimiento = (intenciones.agradecimiento || 0) + 25;
        }

        // Ordenar por puntuación
        const intencionesOrdenadas = Object.entries(intenciones)
            .sort(([, a], [, b]) => (b || 0) - (a || 0))
            .map(([intencion]) => intencion as TipoIntencion);

        const intencionPrincipal = intencionesOrdenadas[0] || 'propuesta';
        const intencionesSecundarias = intencionesOrdenadas.slice(1, 3);

        const maxPuntuacion = Object.values(intenciones)[0] || 0;
        const confianza = this.calcularConfianza(maxPuntuacion);

        return { intencionPrincipal, intencionesSecundarias, confianza };
    }

    /**
     * Detecta frases o palabras problemáticas
     */
    private detectarFrasesProblematicas(textoOriginal: string, textoBajo: string): FraseProblematica[] {
        const problematicas: FraseProblematica[] = [];

        // Detectar palabras agresivas
        PALABRAS_AGRESIVAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            let match;
            while ((match = regex.exec(textoBajo)) !== null) {
                problematicas.push({
                    texto: match[0],
                    inicio: match.index,
                    fin: match.index + match[0].length,
                    tipo: 'agresiva',
                    explicacion: `La palabra "${match[0]}" puede sonar agresiva o acusatoria`,
                    sugerencia: 'Usar un lenguaje más neutral y descriptivo'
                });
            }
        });

        // Detectar palabras vagas
        PALABRAS_VAGAS.forEach(palabra => {
            const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
            let match;
            while ((match = regex.exec(textoBajo)) !== null) {
                problematicas.push({
                    texto: match[0],
                    inicio: match.index,
                    fin: match.index + match[0].length,
                    tipo: 'poco_clara',
                    explicacion: `"${match[0]}" es una palabra vaga que reduce la claridad`,
                    sugerencia: 'Ser más específico'
                });
            }
        });

        // Limitar a las 10 más importantes
        return problematicas.slice(0, 10);
    }

    /**
     * Calcula el riesgo de malinterpretación (0-100)
     */
    private calcularRiesgoMalinterpretacion(
        tono: AnalisisTono,
        claridad: AnalisisClaridad,
        frases: FraseProblematica[]
    ): number {
        let riesgo = 0;

        // Incrementar riesgo según el tono
        if (tono.tipo === 'agresivo') riesgo += 40;
        if (tono.tipo === 'pasivo') riesgo += 20;

        // Incrementar riesgo según claridad
        riesgo += (100 - claridad.puntuacion) * 0.3;

        // Incrementar por frases problemáticas
        riesgo += frases.length * 5;

        return Math.min(100, Math.round(riesgo));
    }

    /**
     * Genera consejos prácticos personalizados
     */
    private generarConsejos(
        tono: AnalisisTono,
        estilo: AnalisisEstilo,
        emocion: AnalisisEmocion,
        claridad: AnalisisClaridad,
        frases: FraseProblematica[]
    ): string[] {
        const consejos: string[] = [];

        // Consejos sobre el tono
        if (tono.tipo === 'agresivo') {
            consejos.push('Intenta reformular usando "yo" en lugar de "tú" (ej: "Me siento..." en lugar de "Tú nunca...")');
            consejos.push('Evita palabras absolutas como "nunca" o "siempre"');
        } else if (tono.tipo === 'pasivo') {
            consejos.push('Sé más directo: reemplaza "quizás podría" por "prefiero" o "necesito"');
            consejos.push('No es necesario disculparse tanto, comunica con confianza');
        }

        // Consejos sobre emociones
        if (emocion.valencia === 'negativa' && emocion.intensidad > 60) {
            consejos.push('El mensaje tiene una carga emocional negativa fuerte. Considera esperar antes de enviarlo.');
        }

        // Consejos sobre claridad
        if (claridad.puntuacion < 60) {
            consejos.push('Usa ejemplos concretos en lugar de términos vagos');
            consejos.push('Divide el mensaje en puntos numerados para mayor claridad');
        }

        // Consejo sobre frases problemáticas
        if (frases.length > 5) {
            consejos.push('Revisa las palabras resaltadas y considera alternativas más neutrales');
        }

        return consejos;
    }

    /**
     * Calcula metadatos del texto
     */
    private calcularMetadatos(texto: string) {
        const palabras = texto.split(/\s+/).filter(p => p.length > 0);
        const oraciones = texto.split(/[.!?]+/).filter(o => o.trim().length > 0);

        return {
            longitudTexto: texto.length,
            cantidadPalabras: palabras.length,
            cantidadOraciones: oraciones.length
        };
    }

    /**
     * Calcula el nivel de confianza según la puntuación
     */
    private calcularConfianza(puntuacion: number): NivelConfianza {
        if (puntuacion >= 70) return 'alto';
        if (puntuacion >= 40) return 'medio';
        return 'bajo';
    }
}

// Exportar instancia singleton
export const analizadorTexto = new AnalizadorTexto();
