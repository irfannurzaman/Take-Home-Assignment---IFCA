import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, TriangleAlert, X } from 'lucide-react';
import styles from './Message.module.scss';

export type MessageType = 'success' | 'error' | 'warning' | 'info';

interface MessageProps {
    type: MessageType;
    text: string;
    onClose: () => void;
    duration?: number;
}

const iconMap = {
    success: CheckCircle,
    error: AlertCircle,
    warning: TriangleAlert,
    info: Info,
};

export const Message: React.FC<MessageProps> = ({ type, text, onClose, duration = 5000 }) => {
    const Icon = iconMap[type];

    useEffect(() => {
        if (duration > 0) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    return (
        <div className={`${styles.messageWrapper} ${styles[type]}`}>
            <div className={styles.iconWrapper}>
                <Icon size={20} />
            </div>
            <div className={styles.content}>
                <p className={styles.text}>{text}</p>
            </div>
            <button type="button" className={styles.closeBtn} onClick={onClose}>
                <X size={18} />
            </button>
        </div>
    );
};
