import React from 'react';
import styles from './IconButton.module.scss';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: React.ElementType;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

export const IconButton: React.FC<IconButtonProps> = ({
    icon: Icon,
    variant = 'ghost',
    size = 'md',
    className = '',
    ...props
}) => {
    return (
        <button
            className={`${styles.iconButton} ${styles[variant]} ${styles[size]} ${className}`}
            {...props}
        >
            <Icon size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />
        </button>
    );
};
