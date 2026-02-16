//In react, when a code runs,  it created the virtual dom and put the code in it and checks which code has to runs first and then put that code in the dom and runs it 

import React, { useState } from 'react'

function Virtualdom() {
    const[count , setCount] = useState
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={()=>setCount(count+1)}>click</button>
    </div>
  )
}

export default Virtualdom
