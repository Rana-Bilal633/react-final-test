import React from "react";
function Input({ name }) {
return (
<div>
<input value={name} />
</div>
);
}
export default Input;

//the bug is it directly using the prop