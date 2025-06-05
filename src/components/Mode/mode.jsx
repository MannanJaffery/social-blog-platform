"use client"
import React from 'react';
import styles from './mode.module.css';
import { ThemeContext } from '../../Context/themecontext';
import { useContext } from 'react';

const Mode = () => {

  const {toggle ,mode}=useContext(ThemeContext);
  

  return (

    <div className={styles.container}>
        <button className={styles.changemode} onClick={()=>{
          toggle(mode);
        }}>ChangeTheme</button>
    </div>

  )
}

export default Mode;