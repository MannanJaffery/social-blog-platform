import React from 'react'
import styles from './footer.module.css'
import Image from 'next/image'

const Footer = () => {
  return (

    <>
        <div className={styles.footer_container}>
           <div> @2023 SocialApp. All rights reserved.</div>
           <div className={styles.logos}>

                <Image className={styles.img} src="/1.png" alt='alt' width={15} height={15} />
                <Image className={styles.img} src="/2.png" alt='alt' width={15} height={15} />
                <Image className={styles.img} src="/3.png" alt='alt' width={15} height={15} />
                <Image className={styles.img} src="/4.png" alt='alt' width={15} height={15} />

           </div>
        </div>


    </>
  )
}

export default Footer;
