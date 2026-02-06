import React from 'react';
import { LucideIcon, Menu, X } from 'lucide-react';
import styles from './TabNav.module.scss';
import classNames from 'classnames';

export interface TabItem<T extends string> {
    id: T;
    label: string;
    icon: LucideIcon;
}

interface TabNavProps<T extends string> {
    tabs: TabItem<T>[];
    activeTab: T;
    onTabChange: (tab: T) => void;
}

export function TabNav<T extends string>({ tabs, activeTab, onTabChange }: TabNavProps<T>) {
    const [isOpen, setIsOpen] = React.useState(false);

    const handleTabClick = (id: T) => {
        onTabChange(id);
        setIsOpen(false);
    };

    return (
        <div className={styles.container}>
            <button
                type="button"
                className={styles.mobileToggle}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
            >
                <div className={styles.activeLabel}>
                    {tabs.find(t => t.id === activeTab)?.icon && React.createElement(tabs.find(t => t.id === activeTab)!.icon, { size: 18 })}
                    <span>{tabs.find(t => t.id === activeTab)?.label}</span>
                </div>
                {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <nav className={classNames(styles.tabs, { [styles.open]: isOpen })}>
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            className={classNames({ [styles.active]: activeTab === tab.id })}
                            onClick={() => handleTabClick(tab.id)}
                        >
                            <Icon size={18} /> {tab.label}
                        </button>
                    );
                })}
            </nav>

            {/* Overlay to close menu when clicking outside */}
            {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}
        </div>
    );
}
