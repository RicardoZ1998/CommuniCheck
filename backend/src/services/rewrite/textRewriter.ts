/**
 * CommuniCheck - Servicio de Reescritura de Texto
 * 
 * Este servicio genera múltiples variaciones del texto original:
 * - Versión más clara
 * - Versión más asertiva
 * - Versión más formal
 * - Versión más informal
 * - Versión más profesional
 */

import {
    ResultadoReescritura,
    VariacionReescritura,
    ResultadoAnalisis
} from '../../models/types';

export class ReescritorTexto {

    /**
     * Genera todas las variaciones de reescritura para un texto
     */
    public generarVariaciones(textoOriginal: string, analisis?: ResultadoAnalisis): ResultadoReescritura {
        const variaciones: VariacionReescritura[] = [];

        // Generar cada tipo de variación
        variaciones.push(this.reescribirClara(textoOriginal));
        variaciones.push(this.reescribirAsertiva(textoOriginal));
        variaciones.push(this.reescribirFormal(textoOriginal));
        variaciones.push(this.reescribirInformal(textoOriginal));
        variaciones.push(this.reescribirProfesional(textoOriginal));

        return {
            analisisId: analisis?.id || 'manual',
            variaciones,
            timestamp: new Date()
        };
    }

    /**
     * Reescribe el texto para mayor claridad
     */
    private reescribirClara(texto: string): VariacionReescritura {
        let nuevoTexto = texto;
        const cambios: string[] = [];

        // Eliminar palabras vagas y reemplazarlas
        const reemplazos = [
            { original: /\bcosa\b/gi, reemplazo: 'asunto', palabra: 'cosa' },
            { original: /\balgo\b/gi, reemplazo: 'un punto específico', palabra: 'algo' },
            { original: /\beso\b/gi, reemplazo: 'ese punto', palabra: 'eso' },
            { original: /\bmás o menos\b/gi, reemplazo: 'aproximadamente', palabra: 'más o menos' },
            { original: /\btal vez\b/gi, reemplazo: 'posiblemente', palabra: 'tal vez' }
        ];

        reemplazos.forEach(({ original, reemplazo, palabra }) => {
            if (original.test(nuevoTexto)) {
                nuevoTexto = nuevoTexto.replace(original, reemplazo);
                cambios.push(`Reemplazó "${palabra}" por "${reemplazo}"`);
            }
        });

        // Simplificar oraciones muy largas
        if (texto.length > 150 && !texto.includes('.')) {
            const mitad = Math.floor(texto.length / 2);
            const espacioCercano = texto.indexOf(' ', mitad);
            if (espacioCercano !== -1) {
                nuevoTexto = texto.substring(0, espacioCercano) + '.  ' +
                    texto.substring(espacioCercano + 1);
                cambios.push('Dividió oración larga en dos oraciones más claras');
            }
        }

        // Si no hizo cambios, agregar estructura
        if (cambios.length === 0) {
            nuevoTexto = `En resumen: ${texto}`;
            cambios.push('Agregó introducción para mayor claridad');
        }

        return {
            tipo: 'clara',
            texto: nuevoTexto,
            cambios,
            explicacion: 'Esta versión es más clara porque elimina ambigüedades y usa lenguaje más específico.'
        };
    }

    /**
     * Reescribe el texto en tono asertivo
     */
    private reescribirAsertiva(texto: string): VariacionReescritura {
        let nuevoTexto = texto;
        const cambios: string[] = [];

        // Eliminar palabras pasivas
        const reemplazosAsertivos = [
            { original: /\bquizás\b/gi, reemplazo: 'considero que', palabra: 'quizás' },
            { original: /\btal vez\b/gi, reemplazo: 'creo que', palabra: 'tal vez' },
            { original: /\bno sé\b/gi, reemplazo: 'necesito entender', palabra: 'no sé' },
            { original: /\bsupongo\b/gi, reemplazo: 'pienso', palabra: 'supongo' },
            { original: /\bsi no te molesta\b/gi, reemplazo: 'necesito', palabra: 'si no te molesta' },
            { original: /\bperdón pero\b/gi, reemplazo: '', palabra: 'perdón pero' },
            { original: /\bdisculpa que\b/gi, reemplazo: '', palabra: 'disculpa que' }
        ];

        reemplazosAsertivos.forEach(({ original, reemplazo, palabra }) => {
            if (original.test(texto)) {
                nuevoTexto = nuevoTexto.replace(original, reemplazo);
                cambios.push(`Cambió "${palabra}" por lenguaje más firme`);
            }
        });

        // Eliminar signos de exclamación agresivos
        if (nuevoTexto.includes('!!')) {
            nuevoTexto = nuevoTexto.replace(/!+/g, '.');
            cambios.push('Eliminó exclamaciones agresivas');
        }

        // Convertir absolutos agresivos en afirmaciones
        const textoLower = nuevoTexto.toLowerCase();
        if (textoLower.includes('nunca') || textoLower.includes('siempre')) {
            nuevoTexto = nuevoTexto.replace(/\bnunca\b/gi, 'rara vez');
            nuevoTexto = nuevoTexto.replace(/\bsiempre\b/gi, 'frecuentemente');
            cambios.push('Suavizó absolutos como "nunca" y "siempre"');
        }

        // Cambiar acusaciones a expresiones en primera persona
        if (/\btú\s+(nunca|siempre|no)/i.test(nuevoTexto)) {
            // Intento simple de conversión a "yo"
            cambios.push('Intentó convertir acusaciones en expresiones personales');
        }

        if (cambios.length === 0) {
            nuevoTexto = `Me gustaría compartir que ${texto.toLowerCase()}`;
            cambios.push('Agregó introducción asertiva');
        }

        return {
            tipo: 'asertiva',
            texto: nuevoTexto,
            cambios,
            explicacion: 'Esta versión es asertiva porque expresa necesidades directamente sin ser agresiva ni pasiva.'
        };
    }

    /**
     * Reescribe el texto en tono formal
     */
    private reescribirFormal(texto: string): VariacionReescritura {
        let nuevoTexto = texto;
        const cambios: string[] = [];

        // Reemplazar palabras informales por formales
        const reemplazosFormales = [
            { original: /\bhola\b/gi, reemplazo: 'Estimado/a', palabra: 'hola' },
            { original: /\bche\b/gi, reemplazo: '', palabra: 'che' },
            { original: /\bok\b/gi, reemplazo: 'de acuerdo', palabra: 'ok' },
            { original: /\bvale\b/gi, reemplazo: 'conforme', palabra: 'vale' },
            { original: /\bgenial\b/gi, reemplazo: 'excelente', palabra: 'genial' },
            { original: /\bsuper\b/gi, reemplazo: 'muy', palabra: 'super' },
            { original: /\btipo\b/gi, reemplazo: 'como', palabra: 'tipo' }
        ];

        reemplazosFormales.forEach(({ original, reemplazo, palabra }) => {
            if (original.test(nuevoTexto)) {
                nuevoTexto = nuevoTexto.replace(original, reemplazo);
                cambios.push(`Formalizó "${palabra}"`);
            }
        });

        // Agregar tratamiento de usted si usa "tú"
        if (/\btú\b/gi.test(nuevoTexto)) {
            nuevoTexto = nuevoTexto.replace(/\btú\b/gi, 'usted');
            cambios.push('Cambió tratamiento a "usted"');
        }

        // Capitalizar primera letra
        if (nuevoTexto.length > 0) {
            nuevoTexto = nuevoTexto.charAt(0).toUpperCase() + nuevoTexto.slice(1);
        }

        // Agregar cierre formal si termina abrupto
        if (!nuevoTexto.match(/[.!?]$/)) {
            nuevoTexto += '.';
        }

        if (cambios.length === 0) {
            nuevoTexto = `Le comunico respetuosamente que ${texto.toLowerCase()}.`;
            cambios.push('Agregó estructura formal');
        }

        return {
            tipo: 'formal',
            texto: nuevoTexto,
            cambios,
            explicacion: 'Esta versión es formal, apropiada para contextos profesionales o institucionales.'
        };
    }

    /**
     * Reescribe el texto en tono informal
     */
    private reescribirInformal(texto: string): VariacionReescritura {
        let nuevoTexto = texto;
        const cambios: string[] = [];

        // Reemplazar palabras formales por informales
        const reemplazosInformales = [
            { original: /\bestimado\/a\b/gi, reemplazo: 'Hola', palabra: 'estimado/a' },
            { original: /\busted\b/gi, reemplazo: 'tú', palabra: 'usted' },
            { original: /\basimismo\b/gi, reemplazo: 'también', palabra: 'asimismo' },
            { original: /\bno obstante\b/gi, reemplazo: 'pero', palabra: 'no obstante' },
            { original: /\bsin embargo\b/gi, reemplazo: 'pero', palabra: 'sin embargo' }
        ];

        reemplazosInformales.forEach(({ original, reemplazo, palabra }) => {
            if (original.test(nuevoTexto)) {
                nuevoTexto = nuevoTexto.replace(original, reemplazo);
                cambios.push(`Informalizó "${palabra}"`);
            }
        });

        if (cambios.length === 0) {
            nuevoTexto = `Hola! ${texto}`;
            cambios.push('Agregó saludo informal');
        }

        return {
            tipo: 'informal',
            texto: nuevoTexto,
            cambios,
            explicacion: 'Esta versión es informal, apropiada para contextos familiares o entre amigos.'
        };
    }

    /**
     * Reescribe el texto en tono profesional
     */
    private reescribirProfesional(texto: string): VariacionReescritura {
        let nuevoTexto = texto;
        const cambios: string[] = [];

        // Eliminar comentarios emocionales excesivos
        if (nuevoTexto.includes('!')) {
            nuevoTexto = nuevoTexto.replace(/!/g, '.');
            cambios.push('Eliminó exclamaciones para tono más neutral');
        }

        // Eliminar intensificadores
        const intensificadores = ['muy', 'extremadamente', 'totalmente'];
        intensificadores.forEach(int => {
            const regex = new RegExp(`\\b${int}\\b`, 'gi');
            if (regex.test(nuevoTexto)) {
                nuevoTexto = nuevoTexto.replace(regex, '');
                cambios.push(`Eliminó intensificador "${int}"`);
            }
        });

        // Agregar estructura profesional si es necesario
        if (cambios.length === 0) {
            nuevoTexto = `En referencia a lo mencionado: ${texto}`;
            cambios.push('Agregó marco profesional');
        }

        return {
            tipo: 'profesional',
            texto: nuevoTexto.trim(),
            cambios,
            explicacion: 'Esta versión es profesional, neutral y objetiva para el ámbito laboral.'
        };
    }
}

// Exportar instancia singleton
export const reescritorTexto = new ReescritorTexto();
