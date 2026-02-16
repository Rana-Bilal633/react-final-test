//lifting stateup means when a child give some information to the common parent the other coponents also take the data 

// For exaole:

import { useState } from "react";

function Child({ count, onIncrease }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrease}>Increase</button>
    </div>
  );
}

function Parent() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => setCount(count + 1);

  return (
    <div>
      <h2>Parent Component</h2>
      <Child count={count} onIncrease={handleIncrease} />
      <Child count={count} onIncrease={handleIncrease} />
    </div>
  );
}

export default Parent;
