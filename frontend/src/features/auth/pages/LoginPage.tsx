import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { AuthService } from '../api/AuthService';
import { Input } from '../../../shared/components/Input';
import { Button } from '../../../shared/components/Button';
import { Message } from '../../../shared/components/Message';
import { AuthLayout } from '../components/AuthLayout';
import styles from '../styles/auth.module.scss';

export const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await AuthService.login(email, password);
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Enter your credentials to access your Business Center."
        >
            {error && <Message type="error" text={error} onClose={() => setError('')} />}

            <form className={styles.form} onSubmit={handleSubmit}>
                <Input
                    placeholder="hello@hatypo.studio"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    LeftIcon={Mail}
                    required
                />
                <Input
                    placeholder="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    LeftIcon={Lock}
                    RightIcon={showPassword ? EyeOff : Eye}
                    onRightIconClick={() => setShowPassword(!showPassword)}
                    required
                />

                <Button type="submit" isLoading={isLoading}>
                    Sign in
                </Button>
            </form>

            <div className={styles.footer}>
                Don't have an account? <Link to="/register">Sign up</Link>
            </div>
        </AuthLayout>
    );
};
