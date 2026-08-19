import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../Context/ThemeContext'


const Navbar = () => {
 
 const [theme] = useContext(ThemeDataContext)

  return (
    <div className={theme}>
        <h2>sheryians</h2>

        <Nav2 />
    </div>
  )
}

export default Navbar
