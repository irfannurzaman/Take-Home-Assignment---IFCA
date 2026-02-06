import React, { useState } from 'react';
import { TextInput } from '../../../../shared/components/TextInput';
import { Button } from '../../../../shared/components/Button';
import { X } from 'lucide-react';
import { IconButton } from '../../../../shared/components/IconButton';
import styles from './FormStyles.module.scss';

interface ProductFormProps {
    onSubmit: (data: { name: string; category: string; price: number }) => Promise<void>;
    onCancel: () => void;
    isSubmitting: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, onCancel, isSubmitting }) => {
    const [form, setForm] = useState({ name: '', category: '', price: 0 });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(form);
    };

    return (
        <>
            <div className={styles.modalHeader}>
                <h2>Add New Asset</h2>
                <IconButton icon={X} onClick={onCancel} variant="ghost" />
            </div>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Asset Name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Bluetooth Speaker"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Classification"
                        value={form.category}
                        onChange={e => setForm({ ...form, category: e.target.value })}
                        placeholder="e.g. Electronics"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Unit Valuation"
                        type="number"
                        value={form.price.toString()}
                        onChange={e => setForm({ ...form, price: parseFloat(e.target.value) })}
                        placeholder="0.00"
                        required
                    />
                </div>
                <div className={styles.modalActions}>
                    <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
                    <Button variant="primary" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Processing...' : 'Complete Registration'}
                    </Button>
                </div>
            </form>
        </>
    );
};
