import React from 'react';
import { Check } from 'lucide-react';
import styles from './Checkbox.module.scss';

interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, className = '' }) => {
    return (
        <div
            className={`${styles.checkbox} ${checked ? styles.checked : ''} ${className}`}
            onClick={(e) => {
                e.stopPropagation();
                onChange(!checked);
            }}
        >
            {checked && <Check size={14} strokeWidth={3} />}
        </div>
    );
};
