import React from 'react';
import styles from './TextInput.module.scss';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label?: string;
    error?: string;
    leftIcon?: React.ElementType;
    multiline?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
    label,
    error,
    leftIcon: Icon,
    multiline = false,
    className = '',
    ...props
}) => {
    const Component = multiline ? 'textarea' : 'input';

    return (
        <div className={`${styles.container} ${className}`}>
            {label && <label className={styles.label}>{label}</label>}
            <div className={`${styles.inputWrapper} ${error ? styles.errorWrapper : ''} ${multiline ? styles.multiline : ''}`}>
                {Icon && <Icon size={20} className={styles.leftIcon} />}
                <Component
                    className={styles.input}
                    {...(props as any)}
                />
            </div>
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
};
