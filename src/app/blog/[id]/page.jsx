import { notFound } from 'next/navigation';
import styles from './page.module.css'
import React, { cache } from 'react'
import Image from 'next/image';
async function getData(id) {
  const res = await fetch(`http://localhost:3000/api/posts/${id}`, {
    cache: "no-store"
  });

  if(!res.ok){
    return notFound()
  }

  return res.json();

}
const BlogPost = async ({params}) => {
  const data= await getData(params.id);
  return (
    <>
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <Image src={data.img} width={600} height={300} alt='wrong'/>
      </div>
      <div className={styles.content}>
        <h1 className={styles.title}>{data.title}</h1>
        <p className={styles.description}>{data.description}</p>
        <div className={styles.body}>
          <p>{data.content}</p>
        </div>
      </div>
    </div>
        
    </>
  )
}
export default BlogPost;




