import React, { useState } from 'react';
import { TextInput } from '../../../../shared/components/TextInput';
import { SelectInput } from '../../../../shared/components/SelectInput';
import { Button } from '../../../../shared/components/Button';
import { X } from 'lucide-react';
import { IconButton } from '../../../../shared/components/IconButton';
import styles from './FormStyles.module.scss';
import { Customer, Product } from '../../types/management.types';

interface OrderFormProps {
    customers: Customer[];
    products: Product[];
    onSubmit: (data: { customerId: string; productId: string; quantity: number }) => Promise<void>;
    onCancel: () => void;
    isSubmitting: boolean;
}

export const OrderForm: React.FC<OrderFormProps> = ({ customers, products, onSubmit, onCancel, isSubmitting }) => {
    const [form, setForm] = useState({ customerId: '', productId: '', quantity: 1 });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.customerId || !form.productId) {
            alert('Please select a customer and a product');
            return;
        }
        await onSubmit(form);
    };

    return (
        <>
            <div className={styles.modalHeader}>
                <h2>Add New Order</h2>
                <IconButton icon={X} onClick={onCancel} variant="ghost" />
            </div>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <SelectInput
                        label="Select Customer"
                        value={form.customerId}
                        onChange={e => setForm({ ...form, customerId: e.target.value })}
                        options={[
                            { value: '', label: '-- Choose a Client --' },
                            ...customers.map(c => ({ value: c.id, label: c.name }))
                        ]}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <SelectInput
                        label="Select Product"
                        value={form.productId}
                        onChange={e => setForm({ ...form, productId: e.target.value })}
                        options={[
                            { value: '', label: '-- Choose an Asset --' },
                            ...products.map(p => ({ value: p.id, label: p.name }))
                        ]}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Quantity"
                        type="number"
                        value={form.quantity.toString()}
                        onChange={e => {
                            const val = parseInt(e.target.value);
                            setForm({ ...form, quantity: isNaN(val) ? 0 : val });
                        }}
                        placeholder="1"
                        min="1"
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
