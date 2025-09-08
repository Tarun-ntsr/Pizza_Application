import React, { useState } from 'react';
import styles from './Home.module.css';
import Image from 'next/image';

export default function Home() {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div className={styles.container}>
            <header className={styles.heroSection}>
                <h1>Welcome to Pizza Shop</h1>
                <p>Your favorite pizza delivered hot and fresh!</p>
                <div className={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Search for pizzas..."
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                    <button>Search</button>
                </div>
                <button className={styles.orderButton}>Order Now</button>
            </header>

            <section className={styles.categories}>
                <h2>Explore Our Pizza Categories</h2>
                <div className={styles.categoryList}>
                    <div className={styles.categoryItem}>
                        <h3>Classic</h3>
                        <p>Simple and delicious flavors you will love.</p>
                    </div>
                    <div className={styles.categoryItem}>
                        <h3>Veggie Delight</h3>
                        <p>Fresh ingredients, bold flavors, healthy options.</p>
                    </div>
                    <div className={styles.categoryItem}>
                        <h3>Meat Lovers</h3>
                        <p>Loaded with your favorite meats for maximum taste.</p>
                    </div>
                    <div className={styles.categoryItem}>
                        <h3>Gourmet</h3>
                        <p>Special toppings and exotic flavors for pizza connoisseurs.</p>
                    </div>
                </div>
            </section>

            <section className={styles.featured}>
                <h2>Featured Pizzas</h2>
                <div className={styles.featuredList}>
                    <div className={styles.featuredItem}>
                        <Image
                            src="/assets/images/pizza1.jpg"
                            alt="Classic Margherita"
                            width={250}
                            height={150}
                        />
                        <h4>Classic Margherita</h4>
                        <p>Tomato sauce, mozzarella, fresh basil leaves.</p>
                    </div>
                    <div className={styles.featuredItem}>
                        <Image
                            src="/assets/images/pizza2.jpg"
                            alt="Veggie Delight"
                            width={250}
                            height={150}
                        />
                        <h4>Veggie Delight</h4>
                        <p>Bell peppers, olives, onions, mushrooms.</p>
                    </div>
                    <div className={styles.featuredItem}>
                        <Image
                            src="/assets/images/pizza3.jpg"
                            alt="Meat Lovers"
                            width={250}
                            height={150}
                        />
                        <h4>Meat Lovers</h4>
                        <p>Pepperoni, ham, bacon, sausage toppings.</p>
                    </div>
                </div>
            </section>

            <section className={styles.testimonials}>
                <h2>What Our Customers Say</h2>
                <div className={styles.testimonialList}>
                    <div className={styles.testimonialItem}>
                        <p>&quot;Absolutely amazing! Fresh ingredients and speedy delivery.&quot;</p>
                        <span>- Alice M.</span>
                    </div>
                    <div className={styles.testimonialItem}>
                        <p>&quot;The variety of pizzas is impressive and always delicious.&quot;</p>
                        <span>- John D.</span>
                    </div>
                    <div className={styles.testimonialItem}>
                        <p>&quot;Best pizza experience ever! Highly recommend.&quot;</p>
                        <span>- Priya K.</span>
                    </div>
                </div>
            </section>

            <section className={styles.cta}>
                <h2>Ready to Dig In?</h2>
                <p>Place your order now and enjoy piping hot pizzas at your doorstep!</p>
                <button className={styles.orderButton}>Order Now</button>
            </section>
        </div>
    );
}
