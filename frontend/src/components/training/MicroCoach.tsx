/**
 * MicroCoach - Componente de entrenamiento y gamificación
 */

import { useState, useEffect } from 'react';
import { obtenerEjercicioAleatorio, enviarRespuestaEjercicio, obtenerGamificacion } from '../../services/api';
import { Ejercicio, DatosGamificacion } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';
import { Trophy, Star, Lightbulb, CheckCircle2, XCircle } from 'lucide-react';

interface Props {
    usuarioId: string;
}

export default function MicroCoach({ usuarioId }: Props) {
    const [ejercicioActual, setEjercicioActual] = useState<Ejercicio | null>(null);
    const [respuesta, setRespuesta] = useState('');
    const [gamificacion, setGamificacion] = useState<DatosGamificacion | null>(null);
    const [resultado, setResultado] = useState<any>(null);
    const [mostrarPistas, setMostrarPistas] = useState(false);
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, [usuarioId]);

    const cargarDatos = async () => {
        try {
            const [ejercicio, gamif] = await Promise.all([
                obtenerEjercicioAleatorio(),
                obtenerGamificacion(usuarioId)
            ]);
            setEjercicioActual(ejercicio);
            setGamificacion(gamif);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        }
    };

    const handleEnviar = async () => {
        if (!ejercicioActual || !respuesta.trim()) return;

        setCargando(true);
        try {
            const res = await enviarRespuestaEjercicio(ejercicioActual.id, usuarioId, respuesta);
            setResultado(res.resultado);
            setGamificacion(res.gamificacion);
        } catch (error) {
            console.error('Error al enviar respuesta:', error);
        } finally {
            setCargando(false);
        }
    };

    const handleSiguiente = async () => {
        setResultado(null);
        setRespuesta('');
        setMostrarPistas(false);
        setCargando(true);
        try {
            const ejercicio = await obtenerEjercicioAleatorio();
            setEjercicioActual(ejercicio);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setCargando(false);
        }
    };

    const getDificultadColor = (dificultad: string) => {
        if (dificultad === 'facil') return 'bg-green-100 text-green-700';
        if (dificultad === 'medio') return 'bg-yellow-100 text-yellow-700';
        return 'bg-red-100 text-red-700';
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Gamificación Header */}
            {gamificacion && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <div className="flex items-center gap-3">
                            <Star className="text-yellow-500" size={32} />
                            <div>
                                <p className="text-sm text-gray-600">Nivel</p>
                                <p className="text-2xl font-bold">{gamificacion.nivel}</p>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-3">
                            <Trophy className="text-purple-500" size={32} />
                            <div>
                                <p className="text-sm text-gray-600">Puntos</p>
                                <p className="text-2xl font-bold">{gamificacion.puntos}</p>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="text-green-500" size={32} />
                            <div>
                                <p className="text-sm text-gray-600">Ejercicios</p>
                                <p className="text-2xl font-bold">{gamificacion.ejerciciosCompletados}</p>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center gap-3">
                            <div className="text-2xl">🔥</div>
                            <div>
                                <p className="text-sm text-gray-600">Racha</p>
                                <p className="text-2xl font-bold">{gamificacion.racha} días</p>
                            </div>
                        </div>
                    </Card>
                </div>
            )}

            {/* Progreso al siguiente nivel */}
            {gamificacion && (
                <Card>
                    <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Progreso al Nivel {gamificacion.nivel + 1}</span>
                        <span className="text-sm text-gray-600">
                            {gamificacion.puntosParaSiguienteNivel} puntos restantes
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                            className="gradient-primary h-3 rounded-full transition-all"
                            style={{
                                width: `${((gamificacion.nivel * 100 - gamificacion.puntosParaSiguienteNivel) / (gamificacion.nivel * 100)) * 100}%`
                            }}
                        />
                    </div>
                </Card>
            )}

            {/* Ejercicio */}
            {ejercicioActual && !resultado && (
                <Card title="Ejercicio de Práctica">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className={`badge ${getDificultadColor(ejercicioActual.dificultad)} capitalize`}>
                                {ejercicioActual.dificultad}
                            </span>
                            <span className="text-primary-500 font-semibold">
                                +{ejercicioActual.puntos} puntos
                            </span>
                        </div>

                        <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                            <p className="font-semibold mb-2">{ejercicioActual.instruccion}</p>
                            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-primary-500">
                                <p className="font-mono">&quot;{ejercicioActual.textoOriginal}&quot;</p>
                            </div>
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">Tu respuesta:</label>
                            <textarea
                                value={respuesta}
                                onChange={(e) => setRespuesta(e.target.value)}
                                placeholder="Escribe tu versión mejorada aquí..."
                                className="textarea w-full min-h-[120px]"
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <Button
                                variant="ghost"
                                onClick={() => setMostrarPistas(!mostrarPistas)}
                            >
                                <Lightbulb size={18} className="mr-2" />
                                {mostrarPistas ? 'Ocultar' : 'Ver'} Pistas
                            </Button>

                            <Button
                                onClick={handleEnviar}
                                loading={cargando}
                                disabled={!respuesta.trim()}
                            >
                                Enviar Respuesta
                            </Button>
                        </div>

                        {mostrarPistas && (
                            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border-l-4 border-yellow-500">
                                <p className="font-semibold mb-2">💡 Pistas:</p>
                                <ul className="list-disc list-inside space-y-1">
                                    {ejercicioActual.pistas.map((pista, i) => (
                                        <li key={i} className="text-sm">{pista}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Card>
            )}

            {/* Resultado */}
            {resultado && (
                <Card title="Resultado">
                    <div className="space-y-4">
                        <div className={`p-4 rounded-lg flex items-center gap-3 ${resultado.correcto
                                ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                                : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
                            }`}>
                            {resultado.correcto ? (
                                <CheckCircle2 size={32} />
                            ) : (
                                <XCircle size={32} />
                            )}
                            <div>
                                <p className="font-bold text-lg">
                                    {resultado.correcto ? '¡Excelente!' : '¡Buen intento!'}
                                </p>
                                <p>{resultado.feedback}</p>
                                <p className="mt-2 font-semibold">+{resultado.puntosGanados} puntos</p>
                            </div>
                        </div>

                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <p className="font-semibold mb-2">Tu respuesta:</p>
                            <p className="font-mono">&quot;{resultado.respuestaUsuario}&quot;</p>
                        </div>

                        <Button onClick={handleSiguiente} className="w-full">
                            Siguiente Ejercicio
                        </Button>
                    </div>
                </Card>
            )}

            {/* Logros */}
            {gamificacion && gamificacion.logros.length > 0 && (
                <Card title="🏆 Logros">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {gamificacion.logros.map((logro) => (
                            <div
                                key={logro.id}
                                className={`p-4 rounded-lg border-2 transition-all ${logro.desbloqueado
                                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-500'
                                        : 'bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 opacity-60'
                                    }`}
                            >
                                <div className="text-3xl mb-2">{logro.icono}</div>
                                <p className="font-bold">{logro.nombre}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{logro.descripcion}</p>
                                <p className="text-xs text-gray-500 mt-2">{logro.requisito}</p>
                                {logro.desbloqueado && logro.fechaDesbloqueo && (
                                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                                        ✓ Desbloqueado
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
}
