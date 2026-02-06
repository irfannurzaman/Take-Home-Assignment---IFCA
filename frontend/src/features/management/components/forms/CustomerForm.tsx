import React, { useState } from 'react';
import { TextInput } from '../../../../shared/components/TextInput';
import { Button } from '../../../../shared/components/Button';
import { X } from 'lucide-react';
import { IconButton } from '../../../../shared/components/IconButton';
import styles from './FormStyles.module.scss';

interface CustomerFormProps {
    onSubmit: (data: { name: string; email: string; city: string }) => Promise<void>;
    onCancel: () => void;
    isSubmitting: boolean;
}

export const CustomerForm: React.FC<CustomerFormProps> = ({ onSubmit, onCancel, isSubmitting }) => {
    const [form, setForm] = useState({ name: '', email: '', city: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(form);
    };

    return (
        <>
            <div className={styles.modalHeader}>
                <h2>Add New Client</h2>
                <IconButton icon={X} onClick={onCancel} variant="ghost" />
            </div>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Client Name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Email Address"
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="john@example.com"
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <TextInput
                        label="Primary City"
                        value={form.city}
                        onChange={e => setForm({ ...form, city: e.target.value })}
                        placeholder="e.g. Kuala Lumpur"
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
