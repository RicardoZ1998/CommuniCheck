/**
 * Button - Componente de botón reutilizable
 */

import { ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    loading?: boolean;
    children: React.ReactNode;
}

export default function Button({
    variant = 'primary',
    loading = false,
    children,
    disabled,
    className = '',
    ...props
}: ButtonProps) {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        outline: 'btn-outline',
        ghost: 'btn-ghost'
    };

    return (
        <button
            className={`${variants[variant]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <Loader2 className="animate-spin mr-2" size={18} />}
            {children}
        </button>
    );
}
