import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { AuthService } from '../api/AuthService';
import { Input } from '../../../shared/components/Input';
import { Button } from '../../../shared/components/Button';
import { Message } from '../../../shared/components/Message';
import { AuthLayout } from '../components/AuthLayout';
import styles from '../styles/auth.module.scss';

export const RegisterPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await AuthService.register({ username, email, password });
            setSuccess('Registration successful! You can now login.');
            setUsername('');
            setEmail('');
            setPassword('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Start managing your office workflow today"
        >
            {error && <Message type="error" text={error} onClose={() => setError('')} />}
            {success && <Message type="success" text={success} onClose={() => setSuccess('')} />}

            <form className={styles.form} onSubmit={handleSubmit}>
                <Input
                    label="Username"
                    placeholder="Choose a username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    LeftIcon={User}
                />

                <Input
                    label="Email Address"
                    placeholder="name@company.com"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    LeftIcon={Mail}
                />

                <Input
                    label="Password"
                    placeholder="Min. 6 characters"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    LeftIcon={Lock}
                    onRightIconClick={() => setShowPassword(!showPassword)}
                    RightIcon={showPassword ? EyeOff : Eye}
                />

                <Button
                    type="submit"
                    variant="primary"
                    isLoading={isLoading}
                >
                    Create Account
                </Button>
            </form>

            <div className={styles.footer}>
                Already have an account? <Link to="/login">Login</Link>
            </div>
        </AuthLayout>
    );
};
