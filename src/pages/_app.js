import '../styles/globals.css';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/MyApp.module.css';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <nav className={styles.navbar}>
        <ul className={styles.navbarContactBox}>
          <li className={styles.brandPizza}>
            
            <p>Pizza Shop</p>
          </li>
          <Link href="/">
            <li className={styles.navbarContact}>Home</li>
          </Link>
          <Link href="/about">
            <li className={styles.navbarContact}>About</li>
          </Link>
        </ul>
      </nav>
      <div className={styles.container}>
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
