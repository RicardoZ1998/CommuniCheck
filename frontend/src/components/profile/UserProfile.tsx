/**
 * UserProfile - Componente de perfil de usuario
 */

import { useEffect, useState } from 'react';
import { obtenerPerfil } from '../../services/api';
import { PerfilUsuario } from '../../types';
import Card from '../common/Card';
import { Loader2, TrendingUp, Award, Target } from 'lucide-react';

interface Props {
    usuarioId: string;
}

export default function UserProfile({ usuarioId }: Props) {
    const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
    const [insights, setInsights] = useState<string[]>([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarPerfil();
    }, [usuarioId]);

    const cargarPerfil = async () => {
        try {
            const data = await obtenerPerfil(usuarioId);
            setPerfil(data.perfil);
            setInsights(data.insights);
        } catch (error) {
            console.error('Error al cargar perfil:', error);
        } finally {
            setCargando(false);
        }
    };

    if (cargando) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="animate-spin" size={48} />
            </div>
        );
    }

    if (!perfil) {
        return (
            <Card title="Perfil no disponible">
                <p className="text-gray-600">No se pudo cargar el perfil. Analiza algunos textos primero.</p>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {/* Insights */}
            {insights.length > 0 && (
                <Card title="💡 Insights Personalizados">
                    <div className="space-y-2">
                        {insights.map((insight, i) => (
                            <div key={i} className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                                <p>{insight}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Tendencias de Tono */}
            <Card title="Tendencias de Tono">
                <div className="space-y-3">
                    {Object.entries(perfil.tendencias.tonosPredominantes).map(([tono, porcentaje]) => (
                        <div key={tono}>
                            <div className="flex items-center justify-between mb-1">
                                <span className="capitalize font-medium">{tono}</span>
                                <span className="text-sm text-gray-600">{porcentaje}%</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full transition-all ${tono === 'agresivo' ? 'bg-red-500' :
                                            tono === 'pasivo' ? 'bg-yellow-500' :
                                                'bg-green-500'
                                        }`}
                                    style={{ width: `${porcentaje}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Estadísticas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                            <Target className="text-primary-500" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total Análisis</p>
                            <p className="text-2xl font-bold">{perfil.totalAnalisis}</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                            <TrendingUp className="text-green-500" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Claridad Promedio</p>
                            <p className="text-2xl font-bold">{perfil.tendencias.claridadPromedio}/100</p>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                            <Award className="text-purple-500" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Mejor Claridad</p>
                            <p className="text-2xl font-bold">{perfil.estadisticas.mejorClaridad}/100</p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Estilos Predominantes */}
            <Card title="Estilos de Comunicación">
                <div className="flex flex-wrap gap-2">
                    {Object.entries(perfil.tendencias.estilosPredominantes)
                        .sort(([, a], [, b]) => b - a)
                        .map(([estilo, porcentaje]) => (
                            <div key={estilo} className="badge-primary px-4 py-2 text-base">
                                <span className="capitalize">{estilo}</span>
                                <span className="ml-2 opacity-75">{porcentaje}%</span>
                            </div>
                        ))}
                </div>
            </Card>
        </div>
    );
}
