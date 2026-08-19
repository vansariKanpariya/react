import React from 'react'
import Card from './components/card'
const App = () => {
  return (
    <div className="parent">
      
    <Card user='Siya' age={22} img='https://pressbooks.cuny.edu/app/uploads/sites/93/2022/08/thanuj-mathew-8CSTVoDMEXg-unsplash-scaled.jpg'/> 
    <Card user='Diya' age={22} img='https://plus.unsplash.com/premium_photo-1677329952685-aecee218884a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dW5zcGxhc2h8ZW58MHx8MHx8fDA%3D' /> 
    <Card user='Jiya' age={22} img='https://captainfi.com/wp-content/uploads/2022/08/Unsplash-images-4-1024x678.jpg' /> 
    </div>
  )
}

export default App
