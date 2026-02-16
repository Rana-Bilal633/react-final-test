//Hooks are used to store the logic and functions and used where needed
//which means we makes the function and our for to complete a take and used it anywhere in the code as needed
// There are many hooks in the react 
// For example:
// useState hooks
// useEffect hooks 
// and many more

import React from 'react'
import { useState } from 'react'
function Hooks() {

    const [count, setCount] = useState(0)

  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={() => setCount(count + 1)}>click</button>
    </div>
  )
}

export default Hooks
 
// as we made the big code a small code by using hook