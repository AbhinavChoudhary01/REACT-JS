import React, {useState} from 'react'

const App = () => {
  const [num, setNum] = useState(0)

  function incNum(){
    setNum(num+1)
  }
  function decNum(){
    setNum(num-1)
  }
  function jump5Num(){
    setNum(num+5)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={incNum}>Increase</button>
      <button onClick={decNum}>Decrease</button>
      <button onClick={jump5Num}>Increase by 5</button>
    </div>
  )
}

export default App
