import React from 'react';
import styles from './Table.module.scss';
import classNames from 'classnames';

export interface Column<T> {
    header: string;
    accessor?: keyof T;
    render?: (item: T) => React.ReactNode;
    className?: string;
}

interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    keyExtractor: (item: T) => string | number;
    emptyMessage?: string;
    variant?: 'default' | 'simple';
    className?: string;
}

export function Table<T>({
    data,
    columns,
    keyExtractor,
    emptyMessage = 'No data available',
    variant = 'default',
    className
}: TableProps<T>) {
    const isSimple = variant === 'simple';

    return (
        <div className={classNames(styles.tableContainer, { [styles.transparent]: isSimple }, className)}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        {columns.map((col, index) => (
                            <th key={index} className={classNames({ [styles.simple]: isSimple })}>
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 ? (
                        data.map((item) => (
                            <tr key={keyExtractor(item)}>
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex} className={classNames(col.className, { [styles.simple]: isSimple })}>
                                        {col.render
                                            ? col.render(item)
                                            : col.accessor
                                                ? (item[col.accessor] as React.ReactNode)
                                                : null
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className={classNames(styles.empty, { [styles.simple]: isSimple })}
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
