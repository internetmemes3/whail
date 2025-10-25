'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  const nftCount = 10;
  const [scrollPosition, setScrollPosition] = useState(0);
  const cardWidth = 280 + 32; // card width + gap

  useEffect(() => {
    const interval = setInterval(() => {
      setScrollPosition((prev) => {
        const newPosition = prev - 1;
        // Reset position for infinite loop when first set is fully scrolled
        if (Math.abs(newPosition) >= cardWidth * nftCount) {
          return 0;
        }
        return newPosition;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [cardWidth, nftCount]);

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            THE FIRST ON CHAIN WHAIL
          </h1>
          <p className={styles.heroDescription}>
            Meet Whail — 
            Dive into the ocean of opportunities with our exclusive NFT collection, 
            and ride the waves to the moon. Whether you&apos;re a crypto 
            whale or just getting your feet wet, Whail is your ticket to the ultimate 
            meme coin sea. Join the pod and make a splash!
          </p>
          <div className={styles.heroButtons}>
          <a href="https://x.com/whailsol" target="_blank" rel="noopener noreferrer">
            <button className={styles.secondaryButton}>Join Community</button>
            </a>
            <a href="https://launchmynft.io/sol/20757" target="_blank" rel="noopener noreferrer">
            <button className={styles.primaryButton}>View NFTs</button>
            </a>
          </div>
        </div>
        <div className={styles.heroMedia}>
          <Image src="/whail.jpg" alt="Whail" width={500} height={500} />
        </div>
      </section>

      {/* NFT Section */}
      <section className={styles.nftSection}>
        <div className={styles.nftHeader}>
          <h2 className={styles.nftTitle}>NFT&apos;S PREVIEW</h2>
          <a href="https://launchmynft.io/sol/20757" target="_blank" rel="noopener noreferrer">
            <button className={styles.marketplaceButton}>View NFTs</button>
            </a>
        </div>

        {/* NFT Preview Grid */}
        <div className={styles.nftPreview}>
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className={styles.nftCard}>
              <Image 
                src={`/nfts/${num}.jpg`} 
                alt={`Whail #${num}`}
                className={styles.nftImage}
                width={280}
                height={300}
              />
              <div className={styles.nftInfo}>
                <p className={styles.nftName}>Whail #{num}</p>
                <button className={styles.viewButton}>🔍</button>
              </div>
            </div>
          ))}
        </div>

        {/* NFT Slider - Continuous Scroll */}
        <div className={styles.sliderContainer}>
          <button className={styles.sliderButton} onClick={() => setScrollPosition(scrollPosition + 200)}>
            ‹
          </button>
          <div className={styles.slider}>
            <div 
              className={styles.sliderTrack}
              style={{ transform: `translateX(${scrollPosition}px)` }}
            >
              {/* First set of NFTs */}
              {Array.from({ length: nftCount }, (_, i) => i + 1).map((num) => (
                <div key={`first-${num}`} className={styles.slideItem}>
                  <Image 
                    src={`/nfts/${num}.jpg`} 
                    alt={`Whail #${num}`}
                    className={styles.slideImage}
                    width={280}
                    height={280}
                  />
                </div>
              ))}
              {/* Duplicate set for infinite scroll */}
              {Array.from({ length: nftCount }, (_, i) => i + 1).map((num) => (
                <div key={`second-${num}`} className={styles.slideItem}>
                  <Image 
                    src={`/nfts/${num}.jpg`} 
                    alt={`Whail #${num}`}
                    className={styles.slideImage}
                    width={280}
                    height={280}
                  />
                </div>
              ))}
              {/* Third set for seamless loop */}
              {Array.from({ length: nftCount }, (_, i) => i + 1).map((num) => (
                <div key={`third-${num}`} className={styles.slideItem}>
                  <Image 
                    src={`/nfts/${num}.jpg`} 
                    alt={`Whail #${num}`}
                    className={styles.slideImage}
                    width={280}
                    height={280}
                  />
                </div>
              ))}
            </div>
          </div>
          <button className={styles.sliderButton} onClick={() => setScrollPosition(scrollPosition - 200)}>
            ›
          </button>
        </div>
      </section>

      {/* Contract Section */}
      <section className={styles.contractSection}>
        <h2 className={styles.contractTitle}>CONTRACT ADDRESS</h2>
        <p className={styles.contractSubtitle}>
          This is the official <span className={styles.highlight}>Whail</span> contract on{' '}
          <span className={styles.highlight}>Solana</span>. Trade safely and always double-check the address.
        </p>
        <div className={styles.contractBox}>
          <code className={styles.contractAddress}>
          CccYiwvG5czhoUXyF6CuJSNmYaV22uF8N8u2Sgeepump
          </code>
          <button className={styles.copyButton}>Copy</button>
        </div>
      </section>
    </div>
  );
}
