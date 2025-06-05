import React, { cache } from 'react'
import styles from './page.module.css'
import Link from 'next/link';
import Image from 'next/image';

const getData =async()=>{

   const res=await fetch("http://localhost:3000/api/posts",{cache:"no-store"});
   if(!res.ok){
    throw new Error("Failed to fetch data");
   }

   return res.json();
   
}

const Blog = async () => {
  const data = await getData();
  console.log(data);

  return (
    <>
      <div className={styles.container}>
        {data.map((item,index) => (
          <Link href={`/blog/${item._id}`} className={styles.link} key={index}>
          <div className={styles.item}>
            <div className={styles.imgcontainer}>
              
                <Image
                  src={item.img}
                  alt="wrong"
                  width={400}
                  height={250}
                  className={styles.img}
                />
            </div>

            <div className={styles.content}>
              <h1 className={styles.title}>{item.title}</h1>
              <p className={styles.description}>{item.content}</p>
            </div>
          </div>
          </Link>
        ))}
      </div>
      
    </>
  );
};

export default Blog;
