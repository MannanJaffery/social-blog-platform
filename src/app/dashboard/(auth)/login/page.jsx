"use client"
import {React , useEffect} from 'react'
import styles from './page.module.css'
import Link from 'next/link'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'


const Login = () => {


  const session=useSession();
  const router=useRouter();



  useEffect(() => {
    if (session.status  === "authenticated") {
      router.replace("/dashboard");
    }
  }, [session, router]);

  const handlesubmit=(e)=>{
    e.preventDefault();
    const email=e.target[0].value;
    const password=e.target[1].value;

    signIn("credentials",{email,password});
  }


  return (
    <>
        <form className={styles.form} onSubmit={handlesubmit}>
          <input className={styles.input}type="email" placeholder='email' required/>
          <input className={styles.input}type="password" placeholder='password' required/>
          <button className={styles.btn}>Login</button>
        </form>
        <Link className={styles.link} href='/dashboard/register'>Don't, have an account , Register</Link>
    </>
  )
}

export default Login;