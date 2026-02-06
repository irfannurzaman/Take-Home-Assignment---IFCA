import React from 'react';
import { LucideIcon } from 'lucide-react';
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
    return (
        <nav className={styles.tabs}>
            {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                    <button
                        key={tab.id}
                        className={classNames({ [styles.active]: activeTab === tab.id })}
                        onClick={() => onTabChange(tab.id)}
                    >
                        <Icon size={18} /> {tab.label}
                    </button>
                );
            })}
        </nav>
    );
}
