import styles from './Button.module.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'social';
    isLoading?: boolean;
    LeftIcon?: React.ElementType;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    isLoading,
    className,
    LeftIcon,
    ...props
}) => {
    return (
        <button
            className={`${styles.button} ${styles[variant]} ${className || ''}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                'Loading...'
            ) : (
                <>
                    {LeftIcon && <LeftIcon size={20} className={styles.leftIcon} />}
                    {children}
                </>
            )}
        </button>
    );
};
