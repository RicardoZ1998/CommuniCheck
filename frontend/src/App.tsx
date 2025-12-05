/**
 * CommuniCheck - Aplicación Principal
 * 
 * Componente raíz que maneja el estado global y la navegación
 */

import { useState } from 'react';
import TextAnalyzer from './components/analysis/TextAnalyzer';
import UserProfile from './components/profile/UserProfile';
import MicroCoach from './components/training/MicroCoach';
import EmotionalDashboard from './components/dashboard/EmotionalDashboard';
import ConversationMode from './components/conversation/ConversationMode';
import Header from './components/layout/Header';

// ID de usuario demo (en producción vendría de autenticación)
const USUARIO_ID = 'demo-user-123';

type Vista = 'analisis' | 'dashboard' | 'conversacion' | 'entrenamiento' | 'perfil';

function App() {
    const [vistaActual, setVistaActual] = useState<Vista>('analisis');

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            <Header
                vistaActual={vistaActual}
                setVista={setVistaActual}
            />

            <main className="container mx-auto px-4 py-8">
                {vistaActual === 'analisis' && (
                    <div className="fade-in">
                        <div className="text-center mb-8">
                            <h1 className="text-5xl font-display font-bold gradient-text mb-4">
                                CommuniCheck
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-300">
                                Analiza y mejora tu comunicación
                            </p>
                        </div>

                        <TextAnalyzer usuarioId={USUARIO_ID} />
                    </div>
                )}

                {vistaActual === 'dashboard' && (
                    <div className="fade-in">
                        <h2 className="text-3xl font-bold mb-6">Dashboard Emocional</h2>
                        <EmotionalDashboard usuarioId={USUARIO_ID} />
                    </div>
                )}

                {vistaActual === 'perfil' && (
                    <div className="fade-in">
                        <h2 className="text-3xl font-bold mb-6">Tu Perfil Comunicacional</h2>
                        <UserProfile usuarioId={USUARIO_ID} />
                    </div>
                )}

                {vistaActual === 'conversacion' && (
                    <div className="fade-in">
                        <h2 className="text-3xl font-bold mb-6">Modo Conversación</h2>
                        <ConversationMode usuarioId={USUARIO_ID} />
                    </div>
                )}

                {vistaActual === 'entrenamiento' && (
                    <div className="fade-in">
                        <h2 className="text-3xl font-bold mb-6">🎓 Entrenamiento</h2>
                        <MicroCoach usuarioId={USUARIO_ID} />
                    </div>
                )}
            </main>

            <footer className="mt-auto py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                <p>CommuniCheck © 2024 - Mejora tu comunicación</p>
                <p className="mt-1 text-xs">
                    Backend funcionando en <code>http://localhost:5000</code> |
                    Frontend en <code>http://localhost:5173</code>
                </p>
            </footer>
        </div>
    );
}

export default App;
