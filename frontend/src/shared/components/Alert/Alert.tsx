import React from 'react';
import { CheckCircle, AlertCircle, Info, TriangleAlert, X } from 'lucide-react';
import styles from './Alert.module.scss';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
    type: AlertType;
    message: string;
    onClose?: () => void;
    className?: string;
}

const iconMap = {
    success: CheckCircle,
    error: AlertCircle,
    warning: TriangleAlert,
    info: Info,
};

export const Alert: React.FC<AlertProps> = ({ type, message, onClose, className = '' }) => {
    const Icon = iconMap[type];

    return (
        <div className={`${styles.alert} ${styles[type]} ${className}`}>
            <div className={styles.iconWrapper}>
                <Icon size={20} />
            </div>
            <div className={styles.content}>
                <p className={styles.message}>{message}</p>
            </div>
            {onClose && (
                <button type="button" className={styles.closeBtn} onClick={onClose}>
                    <X size={18} />
                </button>
            )}
        </div>
    );
};
