import React from 'react';
import styles from './Layout.module.css';
import Head from 'next/head';

export default function Layout({ children }) {
    return (
        <div className={styles.container}>
            <Head>
                <title>Pizza Shop</title>
            </Head>
            <main className={styles.main}>
                {children}
            </main>
            <footer className={styles.footer}>
                Made by Cocoa
            </footer>
        </div>
    );
}
