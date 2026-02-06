import styles from './Input.module.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    LeftIcon?: React.ElementType;
    RightIcon?: React.ElementType;
    onRightIconClick?: () => void;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    LeftIcon,
    RightIcon,
    onRightIconClick,
    ...props
}) => {
    return (
        <div className={styles.container}>
            {label && <label className={styles.label}>{label}</label>}
            <div className={`${styles.inputWrapper} ${error ? styles.errorWrapper : ''}`}>
                {LeftIcon && <LeftIcon size={20} className={styles.leftIcon} />}
                <input
                    className={styles.input}
                    {...props}
                />
                {RightIcon && (
                    <div className={styles.rightIcon} onClick={onRightIconClick}>
                        <RightIcon size={20} />
                    </div>
                )}
            </div>
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
};
