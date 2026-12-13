import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  /*to access the css for abhinav choudhary tumha classname ka use karna hoga and define karna hoga style.logo warna it did not work*/
  return (
    <div className={styles.header}>
        <h3 className={styles.logo}>Abhinav choudhary</h3> 
        <button className={styles.btn}>Click me</button>
    </div>
  )
}

export default Header
