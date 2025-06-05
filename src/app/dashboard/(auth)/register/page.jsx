"use client"
import React, { useState } from 'react'
import styles from './page.module.css'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const Register = () => {
  const router=useRouter();
  const [err,setErr]=useState(false);


  const handlesubmit= async (e)=>{
    e.preventDefault()
    const name=e.target[0].value;
    const email=e.target[1].value;
    const password=e.target[2].value;

    try{

      const res=await fetch("/api/auth/register",{
        method: "POST",
        headers:{
          "Content-Type":"application/json",

        },
        body:JSON.stringify(({
          name,
          email,
          password,
        })
      )}
      )

      res.status===201 && router.push("/dashboard/login?success=Accound Created");


    }

    catch(err){
      setErr(true);

    }
  };
  return (
    <>
        <form className={styles.form} onSubmit={handlesubmit}>
          <input className={styles.input}type="text" placeholder='username' required/>
          <input className={styles.input}type="email" placeholder='email' required/>
          <input className={styles.input}type="password" placeholder='password' required/>


          <button className={styles.btn}>Register</button>
        </form>

        {err && "Something went wrong"}
        <Link className={styles.link} href='/dashboard/login'>Already have an account , Login</Link>

    </>
  )
}

export default Register;