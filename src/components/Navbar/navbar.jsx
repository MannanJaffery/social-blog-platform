"use client"

import React from 'react';
import Link from 'next/link';
import styles from './nav.module.css'
import Mode from '../Mode/mode';
import { signOut } from 'next-auth/react';
import { useSession } from 'next-auth/react';



const links = [
    { id: 1, title: 'Home', url: '/' },
    { id: 2, title: 'Portfolio', url: '/portfolio' },
    { id: 3, title: 'Blog', url: '/blog' },
    { id: 4, title: 'About', url: '/about' },
    { id: 5, title: 'Contact', url: '/contact' },
    { id: 6, title: 'Dashboard', url: '/dashboard' }
  ];


  
const Navbar = () => {

  const session =useSession();

  return (
    <>
    
    <div className={styles.navbar_container}>
        <Link href="/" className={styles.logo}>SocialApp</Link>
        <div className={styles.links}>
            {links.map(link=>(
                <Link className={styles.link} key={link.id} href={link.url}>{link.title}</Link>
            ))}
        {(session.status==="authenticated")&&
        (
        <button className={styles.logout} onClick={()=>signOut()}>
            Logout
        </button>
        )}

        <Mode />

        </div>
        </div>
    </>

  )
}

export default Navbar;
