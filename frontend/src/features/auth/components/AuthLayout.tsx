import React, { ReactNode } from 'react';
import styles from '../styles/auth.module.scss';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
    return (
        <div className={styles.pageWrapper}>
            <div className={styles.authContainer}>
                {/* Left Section: Form */}
                <div className={styles.formSection}>
                    <div className={styles.topLogo}>
                        <img
                            src="https://ifca.asia/wp-content/uploads/2025/01/IFCA-Black-.png?x81317"
                            alt="IFCA Logo"
                            className={styles.logoImg}
                        />
                    </div>

                    <div className={styles.formContent}>
                        <h1 className={styles.heroTitle}>{title}</h1>
                        <p className={styles.heroSubtitle}>{subtitle}</p>

                        {children}
                    </div>

                    <div className={styles.formFooter}>
                        <div className={styles.userAvatars}>
                            <div className={styles.avatarGroup}>
                                <img src="https://i.pravatar.cc/150?u=1" alt="user" />
                                <img src="https://i.pravatar.cc/150?u=2" alt="user" />
                                <img src="https://i.pravatar.cc/150?u=3" alt="user" />
                            </div>
                            <div className={styles.stats}>
                                <span className={styles.statLine}>Join with <strong>20k+ Users!</strong></span>
                                <span className={styles.statSub}>Empowering business with smart solutions</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section: Illustration */}
                <div className={styles.illustrationSection}>
                    <div className={styles.illustrationHeader}>
                        <h2 className={styles.illustrationTitle}>
                            Your Digitalisation Partner in Navigating The Future of Work
                        </h2>
                    </div>

                    <div className={styles.imageWrapper}>
                        <div className={styles.blobContainer}>
                            <img
                                src="https://ifca.asia/wp-content/uploads/2025/01/office-worker-manager-analyze-financial-report-paper-harmony-workplace.jpg"
                                alt="IFCA Workplace"
                                className={styles.mainImage}
                            />
                        </div>

                        <div className={styles.floatingTag}>
                            <div className={styles.dot}></div>
                            <span>Empowering</span>
                        </div>
                    </div>

                    <div className={styles.illustrationFooter}>
                        <p className={styles.illustrationText}>
                            Empowering the businesses of today with the tools of tomorrow
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
