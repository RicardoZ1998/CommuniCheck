/**
 * Header - Barra de navegación principal
 */

import { Menu, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

type Vista = 'analisis' | 'dashboard' | 'conversacion' | 'entrenamiento' | 'perfil';

interface HeaderProps {
    vistaActual: Vista;
    setVista: (vista: Vista) => void;
}

export default function Header({ vistaActual, setVista }: HeaderProps) {
    const [darkMode, setDarkMode] = useState(false);
    const [menuAbierto, setMenuAbierto] = useState(false);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
    };

    const navegacion: { id: Vista; label: string; icon: string }[] = [
        { id: 'analisis', label: 'Análisis', icon: '🎯' },
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'conversacion', label: 'Conversación', icon: '💬' },
        { id: 'entrenamiento', label: 'Entrenar', icon: '🎓' },
        { id: 'perfil', label: 'Perfil', icon: '👤' }
    ];

    return (
        <header className="glass-card sticky top-0 z-50 mb-8">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-xl">
                            CC
                        </div>
                        <span className="font-display font-bold text-xl hidden sm:block">
                            CommuniCheck
                        </span>
                    </div>

                    {/* Navegación Desktop */}
                    <nav className="hidden md:flex items-center gap-2">
                        {navegacion.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setVista(item.id)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${vistaActual === item.id
                                        ? 'bg-primary-500 text-white shadow-lg'
                                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                    }`}
                            >
                                <span className="mr-2">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Acciones */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <button
                            onClick={() => setMenuAbierto(!menuAbierto)}
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            aria-label="Toggle menu"
                        >
                            <Menu size={20} />
                        </button>
                    </div>
                </div>

                {/* Menú Mobile */}
                {menuAbierto && (
                    <div className="md:hidden pb-4 animate-slide-up">
                        {navegacion.map(item => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setVista(item.id);
                                    setMenuAbierto(false);
                                }}
                                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all mb-2 ${vistaActual === item.id
                                        ? 'bg-primary-500 text-white'
                                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                    }`}
                            >
                                <span className="mr-2">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </header>
    );
}
