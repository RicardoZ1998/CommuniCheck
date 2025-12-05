/**
 * Card - Componente de tarjeta reutilizable
 */

import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
}

export default function Card({ children, className = '', title, subtitle }: CardProps) {
    return (
        <div className={`card ${className}`}>
            {(title || subtitle) && (
                <div className="mb-4">
                    {title && <h3 className="text-xl font-bold mb-1">{title}</h3>}
                    {subtitle && <p className="text-gray-600 dark:text-gray-400 text-sm">{subtitle}</p>}
                </div>
            )}
            {children}
        </div>
    );
}
