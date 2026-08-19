import React from 'react'

const App = () => {
  localStorage.setItem("user","Vansari")
  const user = localStorage.getItem("user")
  console.log(user)
  const user1 = {
    name:"Vansari",
    age:22
  }
  localStorage.setItem("user1",JSON.stringify(user1))
  const nm = localStorage.getItem("user1")
  console.log(JSON.parse(nm))

  localStorage.removeItem("user")
  return (
    <div>
      app
    </div>
  )
}

export default App
