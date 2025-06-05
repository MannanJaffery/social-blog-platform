import React from 'react'
import styles from './page.module.css';
import Image from 'next/image';

const Contact = () => {
  return (
    <>
    <div className={styles.container}>
        <h1 className={styles.title}>
          Lets keep in touch.
        </h1>
        <div className={styles.content}>
        <div className={styles.imgcontainer}>
          <Image src="/contact.png"
          alt="wrong"
          fill={true}
          className={styles.image} />

        </div>

        <form className={styles.form}>
          <input type="text" placeholder='name' className={styles.input} />
          <input type="email" placeholder='email' className={styles.input}/>
          <textarea className={styles.textarea} placeholder='message' cols="30" rows="10"></textarea>
          <button className={styles.btn}>Send</button>
        </form>
        </div>
        </div>
    </>
  )
}

export default Contact;
