/**
 * CommuniCheck - Modo Conversación
 */

import { useState } from 'react';
import { analizarConversacion } from '../../services/api';
import { ResultadoAnalisisConversacion } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';
import { MessageSquare, Send, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';

interface Props {
    usuarioId: string;
}

export default function ConversationMode({ usuarioId }: Props) {
    const [textoConversacion, setTextoConversacion] = useState('');
    const [resultado, setResultado] = useState<ResultadoAnalisisConversacion | null>(null);
    const [cargando, setCargando] = useState(false);

    const analizarConv = async () => {
        if (!textoConversacion.trim()) return;

        setCargando(true);
        try {
            const lineas = textoConversacion.split('\n');
            const mensajes: any[] = [];
            let emisorActual = '';
            let textoAcumulado = '';

            for (let i = 0; i < lineas.length; i++) {
                const linea = lineas[i].trim();
                if (!linea) continue;

                // Comprobar si es una línea de autor (termina con :)
                const matchAutor = linea.match(/^(.+):$/);
                if (matchAutor) {
                    // Guardar mensaje anterior si existe
                    if (emisorActual && textoAcumulado) {
                        mensajes.push({
                            emisor: emisorActual,
                            texto: textoAcumulado.trim(),
                            timestamp: new Date().toISOString()
                        });
                    }
                    // Nuevo emisor
                    emisorActual = matchAutor[1].trim();
                    textoAcumulado = '';
                }
                // Comprobar formato "Autor: mensaje" en una línea
                else {
                    const matchCompleto = linea.match(/^(.+?):\s*(.+)$/);
                    if (matchCompleto) {
                        // Guardar mensaje anterior si existe
                        if (emisorActual && textoAcumulado) {
                            mensajes.push({
                                emisor: emisorActual,
                                texto: textoAcumulado.trim(),
                                timestamp: new Date().toISOString()
                            });
                        }
                        // Mensaje completo en una línea
                        mensajes.push({
                            emisor: matchCompleto[1].trim(),
                            texto: matchCompleto[2].trim(),
                            timestamp: new Date().toISOString()
                        });
                        emisorActual = '';
                        textoAcumulado = '';
                    } else {
                        // Es parte del mensaje del emisor actual
                        if (textoAcumulado) textoAcumulado += ' ';
                        textoAcumulado += linea;
                    }
                }
            }

            // Agregar último mensaje si existe
            if (emisorActual && textoAcumulado) {
                mensajes.push({
                    emisor: emisorActual,
                    texto: textoAcumulado.trim(),
                    timestamp: new Date().toISOString()
                });
            }

            if (mensajes.length === 0) {
                alert('No se detectaron mensajes válidos. Usa formato: "Autor: mensaje"');
                return;
            }

            const analisis = await analizarConversacion(mensajes, usuarioId);
            setResultado(analisis);
        } catch (error) {
            console.error('Error:', error);
            alert('Error al analizar la conversación');
        } finally {
            setCargando(false);
        }
    };

    const getNivelTensionColor = (nivel: number) => {
        if (nivel >= 70) return 'text-red-600 dark:text-red-400';
        if (nivel >= 40) return 'text-yellow-600 dark:text-yellow-400';
        return 'text-green-600 dark:text-green-400';
    };

    const getNivelTensionBg = (nivel: number) => {
        if (nivel >= 70) return 'bg-red-100 dark:bg-red-900';
        if (nivel >= 40) return 'bg-yellow-100 dark:bg-yellow-900';
        return 'bg-green-100 dark:bg-green-900';
    };

    return (
        <div className="space-y-6">
            <Card title="Analizar Conversación">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Formatos aceptados: "Autor: mensaje" o "Autor:" seguido del mensaje
                        </label>
                        <textarea
                            value={textoConversacion}
                            onChange={(e) => setTextoConversacion(e.target.value)}
                            placeholder="Alex: Hola&#10;Sam: ¿Cómo estás?&#10;&#10;O también:&#10;&#10;Alex:&#10;Hola, ¿cómo te va?"
                            className="w-full h-48 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg 
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                       focus:ring-2 focus:ring-blue-500 resize-none"
                        />
                    </div>
                    <Button onClick={analizarConv} disabled={cargando} variant="primary" className="w-full">
                        {cargando ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white inline-block mr-2"></div>
                                Analizando...
                            </>
                        ) : (
                            <>
                                <Send className="w-5 h-5 mr-2 inline-block" />
                                Analizar Conversación
                            </>
                        )}
                    </Button>
                </div>
            </Card>

            {resultado && (
                <div className="space-y-4 fade-in">
                    <Card>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                                <div className={`p-3 rounded-lg ${getNivelTensionBg(resultado.tension.nivelTension)}`}>
                                    <AlertTriangle className={`w-6 h-6 ${getNivelTensionColor(resultado.tension.nivelTension)}`} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Nivel de Tensión</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {resultado.tension.nivelTension >= 70 ? 'Alto' : resultado.tension.nivelTension >= 40 ? 'Medio' : 'Bajo'}
                                    </p>
                                </div>
                            </div>
                            <div className={`text-4xl font-bold ${getNivelTensionColor(resultado.tension.nivelTension)}`}>
                                {resultado.tension.nivelTension}%
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                <div
                                    className={`h-3 rounded-full transition-all ${resultado.tension.nivelTension >= 70 ? 'bg-red-500' :
                                            resultado.tension.nivelTension >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                                        }`}
                                    style={{ width: `${resultado.tension.nivelTension}%` }}
                                ></div>
                            </div>
                        </div>
                    </Card>

                    <Card title="Mensajes de la Conversación">
                        <div className="space-y-3">
                            {resultado.mensajes.map((msg, i) => {
                                const analisis = resultado.analisisPorMensaje[i];
                                const esCritico = resultado.tension.momentosCriticos.includes(i);

                                return (
                                    <div
                                        key={i}
                                        className={`p-4 border-2 rounded-lg ${esCritico ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20' :
                                                'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800'
                                            }`}
                                    >
                                        <div className="flex justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <MessageSquare className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                                <span className="font-semibold text-gray-900 dark:text-gray-100">
                                                    {msg.emisor || 'Usuario'}
                                                </span>
                                                {esCritico && (
                                                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                                                        Momento Crítico
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-xs space-x-2">
                                                <span className={`px-2 py-1 rounded ${analisis.tono.tipo === 'agresivo' ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' :
                                                        analisis.tono.tipo === 'pasivo' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' :
                                                            'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                                                    }`}>
                                                    {analisis.tono.tipo}
                                                </span>
                                                <span className="px-2 py-1 rounded bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300">
                                                    {analisis.emocion.emocionPrincipal}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-gray-700 dark:text-gray-300">{msg.texto}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </Card>

                    {resultado.tension.frasesDetonantes.length > 0 && (
                        <Card title="⚠️ Frases Detonantes Detectadas">
                            <div className="space-y-2">
                                {resultado.tension.frasesDetonantes.slice(0, 5).map((f, i) => (
                                    <div key={i} className="flex space-x-2">
                                        <AlertTriangle className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">"{f.texto}"</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">{f.explicacion}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}

                    <Card>
                        <div className="flex space-x-3">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                                <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Respuesta Sugerida</h3>
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border-l-4 border-blue-500">
                                    <p className="italic text-gray-800 dark:text-gray-200">"{resultado.respuestaSugerida}"</p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex space-x-3">
                            <TrendingUp className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                            <div>
                                <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Análisis Completo</h3>
                                <p className="text-gray-700 dark:text-gray-300">{resultado.explicacion}</p>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
