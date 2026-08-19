import React ,{useState} from 'react'

const App = () => {
 const [num, setNum] = useState({user:"vansari",age:22})
  const btnClick = () => {
   /* const newNum = {...num}
    newNum.user="Siya"
    setNum(newNum)*/
    setNum(prev=>({...prev,user:"Siya"}))
  }

  const [arr, setArr] = useState([10,20,30])
  const setArray = () => {
  const newArr = [...arr]
  newArr[0]=100
  newArr[1]=200
  newArr[2]=300
  setArr(newArr)
  }
   return (
    <div>
      <h1>My name is {num.user} and my age is {num.age}</h1>
      <button onClick={btnClick}>Click</button>
      <h1>Array is {arr}</h1>
      <h2>{arr[0]}</h2>
      <button onClick={setArray}>Set Array</button>
    </div>
  )
}

export default App
