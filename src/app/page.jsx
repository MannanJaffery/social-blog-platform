import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.text}>
            <h1 className={styles.heading}>
                  Better design for your digital Products.
            </h1>

            <p className={styles.paragraphtext}>
                
                Design your products with creativity and precision. 
                Great design enhances usability, attracts customers, 
                and builds trust.
            </p>

            <button className={styles.btn}>
                 See our works
            </button>
        </div>

        
        <Image className={styles.img} width={500} height={500} src="/hero.png" alt="wrong" />

      </div>
    </>
  );
}
