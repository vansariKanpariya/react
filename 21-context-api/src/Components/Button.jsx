import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Button = () => {

   const[theme,setTheme] = useContext(ThemeDataContext)

    const changeTheme = () => { 
        setTheme('dark')
       // setTheme(theme === 'Light' ? 'Dark' : 'Light')
    }
  return (
    <div>
      <Button onClick={changeTheme}>Change Theme</Button>
    </div>
  )
}

export default Button
