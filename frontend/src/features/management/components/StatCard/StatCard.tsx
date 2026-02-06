import React from 'react';
import { LucideIcon } from 'lucide-react';
import styles from './StatCard.module.scss';
import classNames from 'classnames';

interface StatCardProps {
    icon: LucideIcon;
    label: string;
    value: string | number;
    onClick?: () => void;
    valueStyle?: React.CSSProperties;
}

export const StatCard: React.FC<StatCardProps> = ({ icon: Icon, label, value, onClick, valueStyle }) => {
    return (
        <div
            className={classNames(styles.card, { [styles.interactive]: !!onClick })}
            onClick={onClick}
        >
            <div className={styles.icon}><Icon size={24} /></div>
            <div className={styles.info}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value} style={valueStyle}>{value}</span>
            </div>
        </div>
    );
};
