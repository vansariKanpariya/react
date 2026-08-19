import React from 'react'
import styles from './header.module.css'
const Header = () => {
  return (
    <div className={styles.header}>
      <h3 className={styles.logo}>Vansari</h3>
      <button className={styles.btn}>login</button>
    </div>
  )
}

export default Header
