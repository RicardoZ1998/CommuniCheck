/**
 * CommuniCheck - Dashboard Emocional
 * 
 * Visualiza las tendencias emocionales del usuario
 */

import { useState, useEffect } from 'react';
import { obtenerPerfil } from '../../services/api';
import { PerfilUsuario } from '../../types';
import Card from '../common/Card';
import { BarChart3, TrendingUp, Heart } from 'lucide-react';

interface Props {
    usuarioId: string;
}

export default function EmotionalDashboard({ usuarioId }: Props) {
    const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarDatos();
    }, [usuarioId]);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const response = await obtenerPerfil(usuarioId);
            setPerfil(response.perfil);
        } catch (error) {
            console.error('Error cargando perfil:', error);
        } finally {
            setCargando(false);
        }
    };

    if (cargando) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!perfil || perfil.totalAnalisis === 0) {
        return (
            <Card title="Dashboard Emocional">
                <div className="text-center py-12">
                    <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                        Aún no hay datos suficientes para mostrar
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                        Realiza algunos análisis de texto para ver tus tendencias
                    </p>
                </div>
            </Card>
        );
    }

    // Determinar emoción principal
    const emocionPrincipal = (Object.keys(perfil.tendencias.emocionesComunes) as Array<keyof typeof perfil.tendencias.emocionesComunes>)
        .reduce((a, b) => perfil.tendencias.emocionesComunes[a] > perfil.tendencias.emocionesComunes[b] ? a : b);

    // Determinar tono principal
    const tonoPrincipal = (Object.keys(perfil.tendencias.tonosPredominantes) as Array<keyof typeof perfil.tendencias.tonosPredominantes>)
        .reduce((a, b) => perfil.tendencias.tonosPredominantes[a] > perfil.tendencias.tonosPredominantes[b] ? a : b);

    return (
        <div className="space-y-6">
            {/* Estadísticas Rápidas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                            <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total Análisis</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                {perfil.totalAnalisis}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                            <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-300" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Claridad Promedio</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                {perfil.tendencias.claridadPromedio.toFixed(0)}%
                            </p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center space-x-3">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                            <Heart className="w-6 h-6 text-purple-600 dark:text-purple-300" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Emoción Principal</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 capitalize">
                                {emocionPrincipal}
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Tendencias */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Distribución de Tonos">
                    <div className="space-y-3">
                        {(Object.entries(perfil.tendencias.tonosPredominantes) as [string, number][]).map(([tono, valor]) => (
                            <div key={tono}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">{tono}</span>
                                    <span className="text-sm text-gray-600 dark:text-gray-400">{valor.toFixed(0)}%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full ${tono === 'agresivo' ? 'bg-red-500' :
                                                tono === 'pasivo' ? 'bg-blue-500' :
                                                    'bg-green-500'
                                            }`}
                                        style={{ width: `${valor}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card title="Emociones Frecuentes">
                    <div className="space-y-3">
                        {(Object.entries(perfil.tendencias.emocionesComunes) as [string, number][])
                            .sort((a, b) => b[1] - a[1])
                            .slice(0, 4)
                            .map(([emocion, valor]) => (
                                <div key={emocion}>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">{emocion}</span>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">{valor.toFixed(0)}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full ${emocion === 'alegria' ? 'bg-yellow-500' :
                                                    emocion === 'tristeza' ? 'bg-blue-500' :
                                                        emocion === 'enojo' ? 'bg-red-500' :
                                                            emocion === 'miedo' ? 'bg-purple-500' :
                                                                'bg-gray-500'
                                                }`}
                                            style={{ width: `${valor}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </Card>
            </div>

            {/* Resumen */}
            <Card title="Resumen de tu Comunicación">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Tono Predominante</h4>
                        <p className="text-gray-700 dark:text-gray-300 capitalize">
                            Tu comunicación es mayormente <strong>{tonoPrincipal}</strong> ({perfil.tendencias.tonosPredominantes[tonoPrincipal].toFixed(0)}% del tiempo)
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Claridad</h4>
                        <p className="text-gray-700 dark:text-gray-300">
                            Tu claridad promedio es de <strong>{perfil.tendencias.claridadPromedio.toFixed(0)}%</strong>,
                            con un rango entre {perfil.estadisticas.peorClaridad.toFixed(0)}% y {perfil.estadisticas.mejorClaridad.toFixed(0)}%
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Formalidad</h4>
                        <p className="text-gray-700 dark:text-gray-300">
                            Tu nivel de formalidad promedio es de <strong>{perfil.tendencias.formalidadPromedio.toFixed(0)}%</strong>
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
