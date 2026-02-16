import React from "react";
import store from "./store";
function Counter() {
return (
<div>
<h2>{store.count}</h2>
<button onClick={() => store.increment()}>
Increase
</button>
</div>
);
}
export default Counter;

// in this code there is s bug state.count 