import React from 'react'
import styles from './page.module.css'
import Image from 'next/image'
const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.imgcontainer}>

        <Image src="/about.jpg"
        alt='somethiing wrong'
        className={styles.img}
        width={1100}
        height={300}
        />

        <div className={styles.imgText}>

          <h1 className={styles.imgTitle}>Digital Story Tellers</h1>
          <h2 className={styles.imgDesc}>Lorem ipsum dolor sit amet. Lorem, ipsum dolor.</h2>

        </div>

      </div>


      <div className={styles.textcontianer}>
          <div className={styles.item}>
              <h1 className={styles.title}>Who are we?</h1>
              <p className={styles.desc}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, numquam 
                   error a esse saepe, perspiciatis nihil numquam illum 
                 consequuntur temporibus autem similique.
                 <br>
                  </br>
                  <br>
                  </br>
                   Error provident consectetur
                  voluptatem nisi modi voluptates, sed praesentium soluta fuga dolorem 
                  harum neque, corrupti.
                  dolorum officia quo numquam tempora suscipit
                   perspiciatis autem. Tempore, sit.
                   <br>
                  </br>
                  <br>
                  </br>
                   Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere est corporis 
                   earum officiis rerum, natus saepe beatae! Voluptates, vitae similique?</p>
          </div>

          <div className={styles.item}>
             <h1 className={styles.title}>What we do?</h1>
              <p className={styles.desc}>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque blanditiis nemo ullam consequuntur architecto rerum nesciunt totam dolor quis iure.</p>

                <ul className={styles.list}>
                  <li>Creative Interaction</li>
                  <br />
                  <li>Dynamic Websites</li>
                  <br />
                  <li>Fast and Handy Mobiles</li>
                  <br />
                </ul>  

                <button className={styles.btn}>
                  Contact
                </button>

              
          </div>


      </div>
    </div>
  )
}

export default About;
