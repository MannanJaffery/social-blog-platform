import React from 'react'
import styles from './page.module.css'
import Link from 'next/link'
import Image from 'next/image'

const Portfolio = () => {
  return (
    <>
      <div className={styles.container}>
          <h1 id={styles.idofheading}>Our Projects</h1>
        <div className={styles.title}>
          <h3>Choose a Gallery</h3>
        </div>
        <div className={styles.items}>
          <Link href="/portfolio/illustrations" className={styles.item}>
              <Image className={styles.img} src="/illustration.png" alt='something wrong' width={200} height={260} />
              <h2 className={styles.htitle}>Illustrations</h2>
          </Link>
          <Link href="/portfolio/websites" className={styles.item}>
             <Image className={styles.img} src="/websites.jpg" alt='something wrong' width={200} height={260} />
             <h2 className={styles.htitle}>Websites</h2>
          </Link>
          <Link href="/portfolio/apps" className={styles.item}>
            <Image className={styles.img} src="/apps.jpg" alt='something wrong' width={200} height={260} />
            <h2 className={styles.htitle}>Apps</h2>

          </Link>
        </div>
      </div>
    </>
  )
}

export default Portfolio;
