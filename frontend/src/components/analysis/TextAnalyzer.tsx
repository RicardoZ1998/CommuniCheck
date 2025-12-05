/**
 * TextAnalyzer - Componente principal para analizar textos
 */

import { useState } from 'react';
import { Loader2, Send, Copy, CheckCircle2 } from 'lucide-react';
import { analizarTexto, reescribirTexto } from '../../services/api';
import type { ResultadoAnalisis, ResultadoReescritura } from '../../types';

interface Props {
    usuarioId: string;
}

export default function TextAnalyzer({ usuarioId }: Props) {
    const [texto, setTexto] = useState('');
    const [analizando, setAnalizando] = useState(false);
    const [resultado, setResultado] = useState<ResultadoAnalisis | null>(null);
    const [reescrituras, setReescrituras] = useState<ResultadoReescritura | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiado, setCopiado] = useState<string | null>(null);

    const handleAnalizar = async () => {
        if (!texto.trim()) {
            setError('Por favor ingresa un texto para analizar');
            return;
        }

        setAnalizando(true);
        setError(null);

        try {
            // Analizar texto
            const resAnalisis = await analizarTexto(texto, usuarioId);
            setResultado(resAnalisis);

            // Obtener reescrituras
            const resReescritura = await reescribirTexto(texto);
            setReescrituras(resReescritura);
        } catch (err) {
            setError('Error al analizar el texto. Por favor intenta de nuevo.');
            console.error(err);
        } finally {
            setAnalizando(false);
        }
    };

    const handleCopiar = (texto: string, id: string) => {
        navigator.clipboard.writeText(texto);
        setCopiado(id);
        setTimeout(() => setCopiado(null), 2000);
    };

    const getTonoColor = (tono: string) => {
        if (tono === 'agresivo') return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
        if (tono === 'pasivo') return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
    };

    const getEmocionEmoji = (emocion: string) => {
        const emojis: Record<string, string> = {
            alegria: '😊',
            tristeza: '😢',
            enojo: '😠',
            miedo: '😰',
            neutral: '😐',
            sorpresa: '😮'
        };
        return emojis[emocion] || '😐';
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Input de Texto */}
            <div className="card">
                <h2 className="text-2xl font-bold mb-4">Analiza tu texto</h2>
                <textarea
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    placeholder="Escribe o pega tu texto aquí..."
                    className="textarea w-full min-h-[200px]"
                    disabled={analizando}
                />

                <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500">
                        {texto.length} caracteres | {texto.trim().split(/\s+/).filter(w => w).length} palabras
                    </span>

                    <button
                        onClick={handleAnalizar}
                        disabled={analizando || !texto.trim()}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {analizando ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Analizando...
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                Analizar
                            </>
                        )}
                    </button>
                </div>

                {error && (
                    <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">
                        {error}
                    </div>
                )}
            </div>

            {/* Resultados del Análisis */}
            {resultado && (
                <div className="space-y-6 animate-slide-up">
                    {/* Resumen Principal */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Tono */}
                        <div className="card">
                            <h3 className="font-semibold text-gray-600 dark:text-gray-400 mb-2">Tono</h3>
                            <div className={`badge ${getTonoColor(resultado.tono.tipo)} text-lg px-4 py-2`}>
                                {resultado.tono.tipo.toUpperCase()}
                            </div>
                            <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
                                Confianza: {resultado.tono.confianza}
                            </p>
                        </div>

                        {/* Emoción */}
                        <div className="card">
                            <h3 className="font-semibold text-gray-600 dark:text-gray-400 mb-2">Emoción</h3>
                            <div className="text-4xl mb-2">{getEmocionEmoji(resultado.emocion.emocionPrincipal)}</div>
                            <p className="font-semibold capitalize">{resultado.emocion.emocionPrincipal}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Intensidad: {resultado.emocion.intensidad}%
                            </p>
                        </div>

                        {/* Claridad */}
                        <div className="card">
                            <h3 className="font-semibold text-gray-600 dark:text-gray-400 mb-2">Claridad</h3>
                            <div className="text-3xl font-bold text-primary-500">
                                {resultado.claridad.puntuacion}/100
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                                <div
                                    className="gradient-primary h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${resultado.claridad.puntuacion}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Análisis Detallado */}
                    <div className="card">
                        <h3 className="text-xl font-bold mb-4">Análisis Detallado</h3>

                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold mb-2">Razonamiento del Tono:</h4>
                                <p className="text-gray-700 dark:text-gray-300">{resultado.tono.razonamiento}</p>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-2">Estilo: <span className="text-primary-500 capitalize">{resultado.estilo.tipo}</span></h4>
                                <div className="flex flex-wrap gap-2">
                                    {resultado.estilo.caracteristicas.map((car, i) => (
                                        <span key={i} className="badge-primary">{car}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold mb-2">Intención: <span className="text-secondary-500 capitalize">{resultado.intencion.intencionPrincipal}</span></h4>
                            </div>

                            {resultado.frasesProblematicas.length > 0 && (
                                <div>
                                    <h4 className="font-semibold mb-2 text-warning">⚠️ Frases Problemáticas:</h4>
                                    <div className="space-y-2">
                                        {resultado.frasesProblematicas.slice(0, 5).map((frase, i) => (
                                            <div key={i} className="p-3 bg-warning/10 rounded-lg">
                                                <p className="font-mono text-sm text-warning">&quot;{frase.texto}&quot;</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{frase.explicacion}</p>
                                                {frase.sugerencia && (
                                                    <p className="text-sm text-success mt-1">💡 {frase.sugerencia}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div>
                                <h4 className="font-semibold mb-2">Riesgo de Malinterpretación:</h4>
                                <div className="flex items-center gap-4">
                                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                        <div
                                            className={`h-3 rounded-full transition-all duration-500 ${resultado.riesgoMalinterpretacion > 70 ? 'bg-red-500' :
                                                    resultado.riesgoMalinterpretacion > 40 ? 'bg-yellow-500' :
                                                        'bg-green-500'
                                                }`}
                                            style={{ width: `${resultado.riesgoMalinterpretacion}%` }}
                                        />
                                    </div>
                                    <span className="font-semibold">{resultado.riesgoMalinterpretacion}%</span>
                                </div>
                            </div>

                            {resultado.consejosPracticos.length > 0 && (
                                <div>
                                    <h4 className="font-semibold mb-2">💡 Consejos Prácticos:</h4>
                                    <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                        {resultado.consejosPracticos.map((consejo, i) => (
                                            <li key={i}>{consejo}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Reescrituras */}
                    {reescrituras && (
                        <div className="card">
                            <h3 className="text-xl font-bold mb-4">✨ Versiones Mejoradas</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                {reescrituras.variaciones.map((variacion, i) => (
                                    <div key={i} className="p-4 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-700 dark:to-gray-800 rounded-lg">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="font-semibold capitalize">{variacion.tipo}</h4>
                                            <button
                                                onClick={() => handleCopiar(variacion.texto, variacion.tipo)}
                                                className="p-2 hover:bg-white/50 dark:hover:bg-black/20 rounded-lg transition-colors"
                                                title="Copiar"
                                            >
                                                {copiado === variacion.tipo ? (
                                                    <CheckCircle2 size={18} className="text-green-500" />
                                                ) : (
                                                    <Copy size={18} />
                                                )}
                                            </button>
                                        </div>
                                        <p className="text-gray-700 dark:text-gray-200 mb-3">{variacion.texto}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 italic">{variacion.explicacion}</p>
                                        {variacion.cambios.length > 0 && (
                                            <div className="mt-2">
                                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">Cambios:</p>
                                                <ul className="text-xs space-y-0.5">
                                                    {variacion.cambios.map((cambio, j) => (
                                                        <li key={j} className="text-gray-600 dark:text-gray-400">• {cambio}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
