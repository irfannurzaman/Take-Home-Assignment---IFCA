import React from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './SelectInput.module.scss';

interface Option {
    value: string;
    label: string;
}

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: Option[];
    leftIcon?: React.ElementType;
}

export const SelectInput: React.FC<SelectInputProps> = ({
    label,
    options,
    leftIcon: Icon,
    className = '',
    ...props
}) => {
    return (
        <div className={`${styles.container} ${className}`}>
            {label && <label className={styles.label}>{label}</label>}
            <div className={styles.selectWrapper}>
                {Icon && <Icon size={18} className={styles.leftIcon} />}
                <select className={styles.select} {...props}>
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <ChevronDown size={18} className={styles.arrowIcon} />
            </div>
        </div>
    );
};
