
import React from 'react'
import styles from './category.module.css'
import Image from 'next/image'

import { items } from './data'
import { notFound } from 'next/navigation'

const getdata=(category)=>{
  const data=items[category];
  if(data) return data;
  return notFound();
}


const Category = ({params}) => {

  const data=getdata(params.category);
  return (
    <>  


        <div className={styles.container}>
  
        <h1 className={styles.catTitle}>{params.category}</h1>
          { data.map(item => (
            <div className={styles.item} key={item.id}>
              <div className={styles.content}>
                <h1 className={styles.title}>{item.title}</h1>
                <p className={styles.desc}>{item.desc}</p>
                <button className={styles.btn}>Click Here</button>
              </div>
              <div className={styles.imgcontainer}>
                <Image 
                  className={styles.img}
                  fill={true}
                  src={item.image}
                  alt="something wrong"
                />
              </div>
  </div>
))}
        
        </div>
    </>
  )
}

export default Category;
